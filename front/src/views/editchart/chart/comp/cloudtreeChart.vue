<template>
  <div class="cloudtree-chart"
       style="position: relative;width: 100%;height: 100%;"
       :ref="ref">
    <div class="chart"
         ref="chart"
         style="position: relative;width: 100%;height: 85%;"></div>
    <pager style="position: absolute;width: 100%;height: 50px;bottom: 0;"
           :mergedColor="mergedColor"
           :totalCount="totalCount"
           :config="pageConfig"
           :curpage="curpage"
           :pagesize="9"
           @changepage="changepage" />
  </div>
</template>

<script>
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import $ from 'jquery'
import red from '@/assets/images/cloudtreered.svg'
import yellow from '@/assets/images/cloudtreeyellow.svg'
import green from '@/assets/images/cloudtreegreen.svg'
import grey from '@/assets/images/cloudtreegrey.svg'
import subred from '@/assets/images/subcloudtreered.svg'
import subyellow from '@/assets/images/subcloudtreeyellow.svg'
import subgreen from '@/assets/images/subcloudtreegreen.svg'
import Pager from '@/components/Pager/index.vue'

export default {
  name: 'cloudtreeChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      totalCount: 0,
      mergedColor: '#2CDBE2',
      curpage: 1,
      parentarr: [],
      chartRect: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      pageConfig: null,
      ref: 'cloudtreeElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null
    }
  },
  computed: {},
  beforeDestroy () {
    this.dataParam = {}
  },
  watch: {},
  components: { Pager },
  created () { },
  mounted () { },
  methods: {
    changepage (page) {
      this.addVGFSData('pageNum', 'pageNum', page.curpage)
      this.addVGFSData('totalCount', 'totalCount', this.totalCount)
      this.getRunChart().refresh()
    },
    renderToooltip (el, data, ix, currentY, tooltip) {
      let del = el._groups[0][0] // d3.select(el)
      del.innerHTML = ''
      let html = ''
      let systemName = data[ix].systemName || ''
      let items = ''
      let cardinfo = ''
      let self = this
      let styleJson = ''
      if (this.mergedConfig.tooltipStylejson) {
        styleJson = JSON.parse(this.mergedConfig.tooltipStylejson)
      }
      function subsystemclick (name) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let systemIds = data[ix].systemId || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          systemIds,
          tenant,
          healthLevel,
          routeName: 'container-system-list'
        }
        window.parent.postMessage(dataVar, '*')
      }

      function applicationclick (name, type) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let applicationIds = data[ix].systemId || ''
        let resourceType = type
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          applicationIds,
          tenant,
          healthLevel,
          resourceType,
          routeName: 'container-application-list'
        }
        window.parent.postMessage(dataVar, '*')
      }
      // let startTime = self.getVGFSData('startTime', 'startTime')
      // let endTime = self.getVGFSData('endTime', 'endTime')
      // let tenant = self.getVGFSData('tenant', 'tenant')
      // let systemIds = data[ix].systemId
      function resourceclick (name, type) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let bizSystemId = data[ix].systemId || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          bizSystemId,
          tenant,
          healthLevel,
          resourceType: type,
          routeName: 'container-source-list'
        }
        window.parent.postMessage(dataVar, '*')
      }
      function alarmclick () {
        let bizSystemId = data[ix].systemId || ''
        let bizSystemName = data[ix].systemName || ''
        let startTime = self.getVGFSData('startTime', 'startTime') || 0
        let endTime = self.getVGFSData('endTime', 'endTime') || 0
        let tenant = self.getVGFSData('tenant', 'tenant') || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          tenant,
          startTime,
          endTime,
          bizSystemId,
          bizSystemName,
          routeName: 'alarmEvent-alarm-query'
        }
        window.parent.postMessage(dataVar, '*')
      }
      // subSysHealth: 100
      // subSysId: ""
      // subSysName: ""
      // systemHealth: 100
      // systemId: "275ae238-15cf-480c-b015-932dfaaccda6"
      // systemName: "test-system"
      items = [
        { name: 'resourceId', value: data[ix].systemId || '' },
        { name: 'resourceName', value: data[ix].systemName || '' },
        { name: 'resourceType', value: 'system' },
        // { name: 'clusterName', value: this.node.clusterName || '' },
        {
          name: 'startTime',
          value: this.getVGFSData('startTime', 'startTime')
        },
        { name: 'endTime', value: this.getVGFSData('endTime', 'endTime') }
      ]
      let option = {
        dataid: '15c2ce01c0c54bfd9ada95d57bff0aaa',
        params: [{ varname: '_', items: items }]
      }
      // alarmCount: 0
      // avgProcessTime: 0
      // avgRespTime: 0
      // containerStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // containerization: false
      // health: 0
      // instanceStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // nodeStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // onlineUser: 0
      // podStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // recRequestCount: 0
      // reqSuccRatio: 0
      // respSuccRatio: 0
      // sendRequestCount: 0
      // type: ""
      this.dataFilter(option).then((res, rej) => {
        cardinfo = res.data.items[0] || {}
        if (!cardinfo.health && cardinfo.health !== 0) {
          cardinfo.health = '无'
        }
        if (!cardinfo.alarmCount && cardinfo.alarmCount !== 0) {
          cardinfo.alarmCount = '无'
        }

        if (!cardinfo.instanceStatus) {
          cardinfo.instanceStatus = {}
          cardinfo.instanceStatus.healthCount = ' '

          cardinfo.instanceStatus.warnCount = ' '

          cardinfo.instanceStatus.seriousCount = ' '
        }
        if (!cardinfo.containerStatus) {
          cardinfo.containerStatus = {}
          cardinfo.containerStatus.healthCount = ' '

          cardinfo.containerStatus.warnCount = ' '

          cardinfo.containerStatus.seriousCount = ' '
        }
        if (!cardinfo.podStatus) {
          cardinfo.podStatus = {}
          cardinfo.podStatus.healthCount = ' '

          cardinfo.podStatus.warnCount = ' '

          cardinfo.podStatus.seriousCount = ' '
        }
        if (!cardinfo.nodeStatus) {
          cardinfo.nodeStatus = {}
          cardinfo.nodeStatus.healthCount = ' '

          cardinfo.nodeStatus.warnCount = ' '

          cardinfo.nodeStatus.seriousCount = ' '
        }
        let onLineUsers = cardinfo.onlineUser || 0
        let health = cardinfo.health || 0
        if (health < 70) {
          health = '差'
        } else if (health < 90) {
          health = '良'
        } else if (health >= 90) {
          health = '优'
        }
        let alarmCount = cardinfo.alarmCount || 0
        let recRequestCount = cardinfo.recRequestCount || 0
        let respSuccRatio = cardinfo.respSuccRatio || 0
        let avgRespTime = cardinfo.avgRespTime || 0
        let containerSys = cardinfo.containerization || false

        let containerStatus = cardinfo.containerStatus || {}
        let podStatus = cardinfo.podStatus || {}
        let nodeStatus = cardinfo.nodeStatus || {}
        let subSysState = cardinfo.subSysState || {}
        let appState = cardinfo.appState || {}
        let instanceState = cardinfo.instanceStatus || {}
        let html2 = ''
        let html3 = ''

        let sunsyshtml = `<div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
          '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;">子系统</div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class=${subSysState.healthCount === 0 ? '' : 'subsystemclick-health'
} >
                <div style="cursor: pointer;width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.healthColor +
          '22' ||
          '#34fcff22'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.healthColor ||
          '#34fcff'};"></div>
                   </div>
                   <div class="podhealth">${subSysState.healthCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class=${subSysState.warnCount === 0 ? '' : 'subsystemclick-warn'
}>
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.warnColor +
          '22' ||
          '#facc2922'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.warnColor ||
          '#facc29'};"></div>
                   </div>
                   <div class="podwarn">${subSysState.warnCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class=${subSysState.seriousCount === 0 ? '' : 'subsystemclick-serious'
}>
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.badColor +
          '22' ||
          '#ff353522'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
          '#ff3535'};"></div>
                   </div>
                   <div  class="poderror">${subSysState.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>`
        if (
          subSysState.healthCount === 0 &&
          subSysState.warnCount === 0 &&
          subSysState.seriousCount === 0
        ) {
          sunsyshtml = ''
        }

        html2 = `
        <div style="display: flex;justify-content: flex-start;flex-direction: column;padding: 5px;">
             ${sunsyshtml}
             <div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
          '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;">应用</div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="applicationclick-health-application">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.healthColor ||
          '#34fcff'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.healthColor ||
          '#34fcff'};"></div>
                   </div>
                   <div class="podhealth">${appState.healthCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="applicationclick-warn-application">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color:${styleJson.warnColor ||
          '#facc29'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color:${styleJson.warnColor ||
          '#facc29'};"></div>
                   </div>
                   <div class="podwarn">${appState.warnCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="applicationclick-serious-application">
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color:${styleJson.badColor ||
          '#ff3535'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
          '#ff3535'};"></div>
                   </div>
                   <div  class="poderror">${appState.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>
             <div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
          '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;white-space: nowrap;">应用实例</div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;"  class="applicationclick-health-instance">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.healthColor ||
          '#34fcff'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.healthColor ||
          '#34fcff'};"></div>
                   </div>
                   <div class="podhealth">${instanceState.healthCount ||
          0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="applicationclick-warn-instance">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.warnColor ||
          '#facc29'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.warnColor ||
          '#facc29'};"></div>
                   </div>
                   <div class="podwarn">${instanceState.warnCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="applicationclick-serious-instance">
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.badColor ||
          '#ff3535'}22;display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
          '#ff3535'};"></div>
                    </div>
                   <div  class="poderror">${instanceState.seriousCount ||
          0}</div>
                </div>
                <div></div>
             </div>
             `
        if (containerSys) {
          html3 = `
                     <div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
            '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;">Container</div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-health1" >
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.healthColor +
            '22' ||
            '#34fcff22'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.healthColor ||
            '#34fcff'};"></div>
                   </div>
                   <div class="containerhealth">${containerStatus.healthCount ||
            0}</div>
                </div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-warn1">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.warnColor +
            '22' ||
            '#facc2922'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.warnColor ||
            '#facc29'};"></div>
                   </div>
                   <div class="containerwarn">${containerStatus.warnCount ||
            0}</div>
                </div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-serious1" >
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color:${styleJson.badColor +
            '22' ||
            '#ff353522'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
            '#ff3535'};"></div>
                   </div>
                   <div  class="containererror">${containerStatus.seriousCount ||
            0}</div>
                </div>
                <div></div>
             </div>
             <div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
            '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;">Pod</div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-health2">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.healthColor +
            '22' ||
            '#34fcff22'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color:${styleJson.healthColor ||
            '#34fcff'};"></div>
                   </div>
                   <div class="podhealth">${podStatus.healthCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-warn2">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color:${styleJson.warnColor +
            '22' ||
            '#facc2922'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.warnColor ||
            '#facc29'};"></div>
                   </div>
                   <div class="podwarn">${podStatus.warnCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-serious2">
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.badColor +
            '22' ||
            '#ff353522'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
            '#ff3535'};"></div>
                   </div>
                   <div  class="poderror">${podStatus.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>
             <div style="height: 48px;border-top: 1px solid ${styleJson.borderTopColor ||
            '#fff'};display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 22%;">Node</div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-health3">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color:${styleJson.healthColor +
            '22' ||
            '#34fcff22'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.healthColor ||
            '#34fcff'};"></div>
                   </div>
                   <div class="nodehealth">${nodeStatus.healthCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-warn3">
                   <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.warnColor +
            '22' ||
            '#facc2922'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.warnColor ||
            '#facc29'};"></div>
                   </div>
                   <div class="nodewarn">${nodeStatus.warnCount || 0}</div>
                </div>
                <div style="cursor: pointer;display: flex;justify-content: space-between;flex-direction: row;width: 15%;" class="resourceclick-serious3">
                    <div style="width: 16px;height: 16px;border-radius: 50%;background-color: ${styleJson.badColor +
            '22' ||
            '#ff353522'};display: flex;justify-content: center;align-items: center;">
                     <div style="width: 8px;height: 8px;border-radius: 50%;background-color: ${styleJson.badColor ||
            '#ff3535'};"></div>
                   </div>
                   <div  class="nodeerror">${nodeStatus.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>
        </div>`
        }

        html = ` <div class="tooltiponclick" style="padding: 15px;border: 1px solid ${styleJson.borderColor ||
          '#34fcff'};width: 263px; min-height: 290px;background-color: ${styleJson.backgroundColor ||
          '#08124A'};position: fixed;color:  ${styleJson.fontColor || '#fff'};

          ${styleJson.otherGroupStyle}
        ">
        <div class="sysname"  title="${systemName || ''}" style="font-size: 16px;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">${systemName}</div>
        <div style="display: flex;justify-content: center;text-align: center;margin-top: 17px;margin-bottom: 12px;">
          <div style="display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: ${styleJson.countBg ||
          '#4dabf822'};border-radius: 4px;">
            <div style="padding-bottom: 5px;">在线数</div>
            <div class="online">${onLineUsers}</div>
          </div>
          <div style="margin:0 16px;display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: ${styleJson.countBg ||
          '#4dabf822'};border-radius: 4px;">
             <div style="padding-bottom: 5px;">健康度</div>
             <div class="health">${health}</div>
          </div>
          <div style="cursor: pointer;display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: ${styleJson.countBg ||
          '#4dabf822'};border-radius: 4px;" class="alarm-click">
             <div style="padding-bottom: 5px;">事件数</div>
             <div class="warn">${alarmCount}</div>
          </div>
        </div>
        <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px;display: flex;justify-content: space-between">收到请求量(ops)： <span class="ops">${recRequestCount}</span></div>
            <div style="padding: 5px;display: flex;justify-content: space-between">响应成功率(%)： <span class="healthradio">${respSuccRatio}</span></div>
            <div style="padding: 5px;display: flex;justify-content: space-between">平均响应时长(ms)： <span class="time">${avgRespTime}</span></div>
        </div>
        ${html2}
        ${html3}
      </div>`
        if (html2 !== '') {
          currentY -= 48 * 2
        }
        if (html3 !== '') {
          currentY -= 48 * 3
        }
        if (currentY < 0) {
          currentY = 0
        }
        tooltip.attr('y', currentY)
        tooltip.transition(200).style('display', '')
        del.html(function (d, index) {
          return (
            '<div xmlns="http://www.w3.org/1999/xhtml" class="statusindex">' +
            html +
            '</div>' ||
            '<foreignObject width="263px" height="467px"><div xmlns="http://www.w3.org/1999/xhtml" class="statusindex"></div></foreignObject>'
          )
        })
        setTimeout(() => {
          $('.alarm-click').click(e => {
            alarmclick()
            e.stopPropagation()
          })
          $('.subsystemclick-health').click(e => {
            subsystemclick('health')
            e.stopPropagation()
          })
          $('.subsystemclick-warn').click(e => {
            subsystemclick('warn')
            e.stopPropagation()
          })
          $('.subsystemclick-serious').click(e => {
            subsystemclick('serious')
            e.stopPropagation()
          })
          $('.applicationclick-health-application').click(e => {
            applicationclick('health', 'application')
            e.stopPropagation()
          })
          $('.applicationclick-warn-application').click(e => {
            applicationclick('warn', 'application')
            e.stopPropagation()
          })
          $('.applicationclick-serious-application').click(e => {
            applicationclick('serious', 'application')
            e.stopPropagation()
          })

          $('.applicationclick-health-instance').click(e => {
            applicationclick('health', 'instance')
            e.stopPropagation()
          })
          $('.applicationclick-warn-instance').click(e => {
            applicationclick('warn', 'instance')
            e.stopPropagation()
          })
          $('.applicationclick-serious-instance').click(e => {
            applicationclick('serious', 'instance')
            e.stopPropagation()
          })

          $('.resourceclick-health1').click(e => {
            resourceclick('health', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-warn1').click(e => {
            resourceclick('warn', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-serious1').click(e => {
            resourceclick('serious', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-health2').click(e => {
            resourceclick('health', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-warn2').click(e => {
            resourceclick('warn', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-serious2').click(e => {
            resourceclick('serious', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-health3').click(e => {
            resourceclick('health', 'K8s_Node')
            e.stopPropagation()
          })
          $('.resourceclick-warn3').click(e => {
            resourceclick('warn', 'K8s_Node')
            e.stopPropagation()
          })
          $('.resourceclick-serious3').click(e => {
            resourceclick('serious', 'K8s_Node')
            e.stopPropagation()
          })
        }, 1000)
      })
      // console.log(el)
    },
    renderToooltip1 (el, data, ix, currentY, tooltip, newY) {
      let del = el._groups[0][0] // d3.select(el)
      del.innerHTML = ''
      let html = ''
      let systemName = data[ix].systemName || ''
      let items = ''
      let cardinfo = ''
      let self = this
      let styleJson = ''
      if (this.mergedConfig.tooltipStylejson) {
        styleJson = JSON.parse(this.mergedConfig.tooltipStylejson)
      }
      function subsystemclick (name) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let systemIds = data[ix].systemId || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          systemIds,
          tenant,
          healthLevel,
          routeName: 'container-system-list'
        }
        window.parent.postMessage(dataVar, '*')
      }

      function applicationclick (name, type) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let applicationIds = data[ix].systemId || ''
        let resourceType = type
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          applicationIds,
          tenant,
          healthLevel,
          resourceType,
          routeName: 'container-application-list'
        }
        window.parent.postMessage(dataVar, '*')
      }
      // let startTime = self.getVGFSData('startTime', 'startTime')
      // let endTime = self.getVGFSData('endTime', 'endTime')
      // let tenant = self.getVGFSData('tenant', 'tenant')
      // let systemIds = data[ix].systemId
      function resourceclick (name, type) {
        let startTime = self.getVGFSData('startTime', 'startTime')
        let endTime = self.getVGFSData('endTime', 'endTime')
        let tenant = self.getVGFSData('tenant', 'tenant')
        let healthLevel = name
        let bizSystemId = data[ix].systemId || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          startTime,
          endTime,
          bizSystemId,
          tenant,
          healthLevel,
          resourceType: type,
          routeName: 'container-source-list'
        }
        window.parent.postMessage(dataVar, '*')
      }
      function alarmclick () {
        let bizSystemId = data[ix].systemId || ''
        let bizSystemName = data[ix].systemName || ''
        let startTime = self.getVGFSData('startTime', 'startTime') || 0
        let endTime = self.getVGFSData('endTime', 'endTime') || 0
        let tenant = self.getVGFSData('tenant', 'tenant') || ''
        let dataVar = {
          iframeType: 'businessSystemBI',
          tenant,
          startTime,
          endTime,
          bizSystemId,
          bizSystemName,
          routeName: 'alarmEvent-alarm-query'
        }
        window.parent.postMessage(dataVar, '*')
      }
      // subSysHealth: 100
      // subSysId: ""
      // subSysName: ""
      // systemHealth: 100
      // systemId: "275ae238-15cf-480c-b015-932dfaaccda6"
      // systemName: "test-system"
      items = [
        { name: 'systemId', value: data[ix].systemId || '' },
        { name: 'systemName', value: data[ix].systemName || '' },
        // { name: 'clusterName', value: this.node.clusterName || '' },
        { name: 'startTime', value: this.getVGFSData('startTime', 'startTime') },
        { name: 'endTime', value: this.getVGFSData('endTime', 'endTime') },
        { name: 'resourceId', value: data[ix].systemId || '' },
        { name: 'resourceName', value: data[ix].systemName || '' },
        { name: 'resourceType', value: 'system' }
      ]
      let option = {
        dataid: this.mergedConfig.tooltipDataId,
        params: [{ varname: '_', items: items }]
      }
      // alarmCount: 0
      // avgProcessTime: 0
      // avgRespTime: 0
      // containerStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // containerization: false
      // health: 0
      // instanceStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // nodeStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // onlineUser: 0
      // podStatus: {seriousCount: 0, warnCount: 0, avgHealth: 0, totalCount: 0, healthCount: 0}
      // recRequestCount: 0
      // reqSuccRatio: 0
      // respSuccRatio: 0
      // sendRequestCount: 0
      // type: ""
      this.dataFilter(option).then((res, rej) => {
        cardinfo = res.data.items[0] || {}
        if (!cardinfo.health && cardinfo.health !== 0) {
          cardinfo.health = '无'
        }
        if (!cardinfo.alarmCount && cardinfo.alarmCount !== 0) {
          cardinfo.alarmCount = '无'
        }

        if (!cardinfo.instanceStatus) {
          cardinfo.instanceStatus = {}
          cardinfo.instanceStatus.healthCount = ' '

          cardinfo.instanceStatus.warnCount = ' '

          cardinfo.instanceStatus.seriousCount = ' '
        }
        if (!cardinfo.containerStatus) {
          cardinfo.containerStatus = {}
          cardinfo.containerStatus.healthCount = ' '

          cardinfo.containerStatus.warnCount = ' '

          cardinfo.containerStatus.seriousCount = ' '
        }
        if (!cardinfo.podStatus) {
          cardinfo.podStatus = {}
          cardinfo.podStatus.healthCount = ' '

          cardinfo.podStatus.warnCount = ' '

          cardinfo.podStatus.seriousCount = ' '
        }
        if (!cardinfo.nodeStatus) {
          cardinfo.nodeStatus = {}
          cardinfo.nodeStatus.healthCount = ' '

          cardinfo.nodeStatus.warnCount = ' '

          cardinfo.nodeStatus.seriousCount = ' '
        }
        let health = cardinfo.health || 0
        if (health < 70) {
          health = '差'
        } else if (health < 90) {
          health = '良'
        } else if (health >= 90) {
          health = '优'
        }
        let containerSys = cardinfo.containerization || false
        // html = this.mergedConfig.tooltipHtml
        if (self.mergedConfig.tooltipHtml) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('d3', '$', 'styleJson', 'systemName', 'systemId', 'cardinfo', 'health', 'self', self.mergedConfig.tooltipHtml)
            html = func(d3, $, styleJson, systemName, data[ix].systemId, cardinfo, health, self)
          } catch (e) { }
        }
        tooltip.transition(200).style('display', '')
        let delhtml = del.html(function (d, index) {
          return (
            '<div xmlns="http://www.w3.org/1999/xhtml" class="statusindex">' +
            html +
            '</div>' ||
            '<foreignObject width="263px" height="467px"><div xmlns="http://www.w3.org/1999/xhtml" class="statusindex"></div></foreignObject>'
          )
        })
        setTimeout(() => {
          let tooltipHeight = delhtml._groups[0][0].children[0].clientHeight
          let chartHeight = self.height * 0.8
          currentY = newY
          if (newY + tooltipHeight > chartHeight) {
            currentY = newY - tooltipHeight + 20
            if (currentY < 0) {
              currentY = 0
            }
          }
          currentY -= 48 * 3
          if (containerSys) {
            currentY -= 48 * 3
          }
          if (currentY < 0) {
            currentY = 0
          }
          tooltip.attr('y', currentY)
        }, 100)
        setTimeout(() => {
          $('.alarm-click').click(e => {
            alarmclick()
            e.stopPropagation()
          })
          $('.subsystemclick-health').click(e => {
            subsystemclick('health')
            e.stopPropagation()
          })
          $('.subsystemclick-warn').click(e => {
            subsystemclick('warn')
            e.stopPropagation()
          })
          $('.subsystemclick-serious').click(e => {
            subsystemclick('serious')
            e.stopPropagation()
          })
          $('.applicationclick-health-application').click(e => {
            applicationclick('health', 'application')
            e.stopPropagation()
          })
          $('.applicationclick-warn-application').click(e => {
            applicationclick('warn', 'application')
            e.stopPropagation()
          })
          $('.applicationclick-serious-application').click(e => {
            applicationclick('serious', 'application')
            e.stopPropagation()
          })

          $('.applicationclick-health-instance').click(e => {
            applicationclick('health', 'instance')
            e.stopPropagation()
          })
          $('.applicationclick-warn-instance').click(e => {
            applicationclick('warn', 'instance')
            e.stopPropagation()
          })
          $('.applicationclick-serious-instance').click(e => {
            applicationclick('serious', 'instance')
            e.stopPropagation()
          })

          $('.resourceclick-health1').click(e => {
            resourceclick('health', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-warn1').click(e => {
            resourceclick('warn', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-serious1').click(e => {
            resourceclick('serious', 'Container')
            e.stopPropagation()
          })
          $('.resourceclick-health2').click(e => {
            resourceclick('health', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-warn2').click(e => {
            resourceclick('warn', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-serious2').click(e => {
            resourceclick('serious', 'Pod')
            e.stopPropagation()
          })
          $('.resourceclick-health3').click(e => {
            resourceclick('health', 'K8s_Node')
            e.stopPropagation()
          })
          $('.resourceclick-warn3').click(e => {
            resourceclick('warn', 'K8s_Node')
            e.stopPropagation()
          })
          $('.resourceclick-serious3').click(e => {
            resourceclick('serious', 'K8s_Node')
            e.stopPropagation()
          })
        }, 1000)
      })
      // console.log(el)
    },
    renderChart () {
      let self = this
      let tooltip = null
      d3.select(this.$refs['chart'])
        .select('svg')
        .remove()
      let svg = d3
        .select(this.$refs['chart'])
        .append('svg')
        .attr('width', '100%')
        .attr('height', '100%')
        .on('click', function (d, i) {
          if (tooltip) {
            tooltip.transition(200).style('display', 'none')
          }
        })
      this.chartRect = svg._groups[0][0].getBoundingClientRect()

      let w = this.chartRect.width
      let blocksize = (w / 10) * 1.2 || 80
      let h = this.chartRect.height
      let x = 0 // this.chartRect.x
      let y = -35 // this.chartRect.y
      let two = [x + (5 * w) / 8, y + h / 3]
      let one = [x + (w / 5) * 2, y + (29 * h) / 56]
      let three = [x + w / 8, y + h / 3]
      let four = [x + (w / 16) * 13, y + h / 2]
      let five = [x + w / 6, y + (2 * h) / 3]
      let six = [x + w / 3, y + (5 * h) / 6 - 20]
      let seven = [x + (5 * w) / 14, y + h / 6]
      let eight = [x + (2 * w) / 3, y + (19 * h) / 24]
      let nine = [x + (13 * w) / 16, y + h / 8]
      let pointarr = [one, two, three, four, five, six, seven, eight, nine]
      let len = self.parentarr.length || 0
      let nodeImage = ''
      if (self.mergedConfig.nodeImagejson) {
        nodeImage = JSON.parse(self.mergedConfig.nodeImagejson)
      }
      if (len > 0) {
        pointarr.splice(len)
        svg
          .selectAll('.point')
          .data(pointarr)
          .enter()
          .append('image')
          .attr('xlink:href', function (d, i) {
            let tem = self.parentarr[i].systemHealth || 0
            if (tem < 70 && tem >= 0) {
              if (nodeImage && nodeImage.redImage) {
                let bg = formatBg(nodeImage.redImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return red
              }
            } else if (tem >= 70 && tem < 90) {
              if (nodeImage && nodeImage.yellowImage) {
                let bg = formatBg(nodeImage.yellowImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return yellow
              }
            } else if (tem >= 90) {
              if (nodeImage && nodeImage.greenImage) {
                let bg = formatBg(nodeImage.greenImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return green
              }
            } else {
              if (nodeImage && nodeImage.greyImage) {
                let bg = formatBg(nodeImage.greyImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return grey
              }
            }
          })
          .attr('x', function (d, i) {
            return d[0]
          })
          .attr('y', function (d, i) {
            return d[1]
          })
          .attr('cursor', 'pointer')
          .attr('width', blocksize + 'px')
          .attr('height', blocksize + 'px')
          .on('click', function (d, i) {
            self.interaction(self.parentarr[i], i, d3.event)
          })
          .on('mouseover', function (d, i) {
            let newX = parseFloat(d3.select(this).attr('x')) + 20
            let newY = parseFloat(d3.select(this).attr('y')) + blocksize
            let currentX = 0
            let currentY = 0
            let tooltipWidth = 350
            let tooltipHeight = 227
            let chartWidth = self.width
            let chartHeight = self.height * 0.8
            if (this.mode === 'preview') {
              currentX = newX
              currentY = newY
              if (newX + tooltipWidth > chartWidth) {
                currentX = newX - tooltipWidth
              }
              if (newY + tooltipHeight > chartHeight) {
                currentY = newY - tooltipHeight - 40
                if (currentY < 0) {
                  currentY = 0
                }
              }
            } else {
              currentX = newX
              if (newX + tooltipWidth > chartWidth) {
                currentX = newX - tooltipWidth - 80
                if (currentX < 0) {
                  currentX = 0
                }
              } else {
                currentX = currentX + 30
              }
              currentY = newY
              if (newY + tooltipHeight > chartHeight) {
                currentY = newY - tooltipHeight
                if (currentY < 0) {
                  currentY = 0
                }
              } else {
                currentY = currentY + 30
              }
            }
            tooltip
              .attr('x', currentX)
              .attr('width', '263px')
              .attr('height', '467px')
              .attr('stroke', 'red')
              .attr('index', i)
              .style('overflow', 'initial')
              .transition(200)
            if (self.mergedConfig.tooltipDataId === '') {
              self.renderToooltip(
                d3.select(tooltip),
                self.parentarr,
                i,
                currentY,
                tooltip
              )
            } else {
              self.renderToooltip1(
                d3.select(tooltip),
                self.parentarr,
                i,
                currentY,
                tooltip,
                newY
              )
            }
          })
        // .on('mouseout', function () {
        //   tooltip.transition(200).style('display', 'none')
        // })

        svg
          .selectAll('.zuan')
          .data(pointarr)
          .enter()
          .append('image')
          .attr('xlink:href', function (d, i) {
            let tem = self.parentarr[i].subSysId
              ? self.parentarr[i].subSysHealth
              : 'kong'
            if (tem < 60) {
              if (nodeImage && nodeImage.subredImage) {
                let bg = formatBg(nodeImage.subredImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subred
              }
            } else if (tem >= 60 && tem < 80) {
              if (nodeImage && nodeImage.subyellowImage) {
                let bg = formatBg(nodeImage.subyellowImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subyellow
              }
            } else if (tem >= 80) {
              if (nodeImage && nodeImage.subgreenImage) {
                let bg = formatBg(nodeImage.subgreenImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return subgreen
              }
            } else {
              return ''
            }
          })
          .attr('display', function (d, i) {
            let tem = self.parentarr[i].subSysId
            if(!tem) return 'none'
            return 'inline'
          })
          .attr('x', function (d, i) {
            return d[0] + (blocksize / 8) * 3
          })
          .attr('y', function (d, i) {
            return d[1] + (blocksize / 8) * 2
          })
          .attr('width', blocksize / 4 + 'px')
          .attr('height', blocksize / 4 + 'px')
          .on('click', function (d, i) {
            self.addVGFSData('pageNum', 'pageNum', 1)
            self.interaction(self.parentarr[i], i, d3.event)
          })
          .on('mouseover', function (d, i) {
            let newX = parseFloat(d3.select(this).attr('x')) + 20
            let newY = parseFloat(d3.select(this).attr('y')) + blocksize
            let currentX = 0
            let currentY = 0
            let tooltipWidth = 350
            let tooltipHeight = 227
            let chartWidth = self.width
            let chartHeight = self.height * 0.8
            if (this.mode === 'preview') {
              currentX = newX
              currentY = newY
              if (newX + tooltipWidth > chartWidth) {
                currentX = newX - tooltipWidth
              }
              if (newY + tooltipHeight > chartHeight) {
                currentY = newY - tooltipHeight - 40
                if (currentY < 0) {
                  currentY = 0
                }
              }
            } else {
              currentX = newX
              if (newX + tooltipWidth > chartWidth) {
                currentX = newX - tooltipWidth - 80
                if (currentX < 0) {
                  currentX = 0
                }
              } else {
                currentX = currentX + 30
              }
              currentY = newY
              if (newY + tooltipHeight > chartHeight) {
                currentY = newY - tooltipHeight - 100
                if (currentY < 0) {
                  currentY = 0
                }
              } else {
                currentY = currentY + 30
              }
            }
            tooltip
              .attr('x', currentX)
              .attr('width', '263px')
              .attr('height', '467px')
              .attr('stroke', 'red')
              .attr('index', i)
              .transition(200)
              .style('overflow', 'initial')
            // .style('display', '')
            if (self.mergedConfig.tooltipDataId === '') {
              self.renderToooltip(
                d3.select(tooltip),
                self.parentarr,
                i,
                currentY,
                tooltip
              )
            } else {
              self.renderToooltip1(
                d3.select(tooltip),
                self.parentarr,
                i,
                currentY,
                tooltip,
                newY
              )
            }
          })
        // .on('mouseout', function () {
        //   tooltip.transition(200).style('display', 'none')
        // })

        let foreignObject = svg
          .selectAll('.name')
          .data(pointarr)
          .enter()
          .append('foreignObject')
          .attr('x', function (d, i) {
            return d[0]
          })
          .attr('y', function (d, i) {
            return d[1] + blocksize * 0.8
          })
          .attr('width', function (d, i) {
            return blocksize
          })
          .attr('height', function (d, i) {
            return blocksize / 4 + 10
          })
        let fontColor = ''
        if (self.mergedConfig.tooltipStylejson) {
          fontColor =
            JSON.parse(self.mergedConfig.tooltipStylejson).nodeFontColor ||
            '#fff'
        }
        let fontLength = 10
        if (self.mergedConfig.fontLength) {
          fontLength = self.mergedConfig.fontLength || 10
        }
        foreignObject
          .append('xhtml:div')
          .append('div')
          .attr('xmlns', 'http://www.w3.org/1999/xhtml')
          .attr(
            'style',
            `text-align: center;font-size: 12px;line-height: 12px;color:${fontColor || '#fff'};`
          )
          .append('p')
          .attr('title', function (d, i) {
            return self.parentarr[i].systemName
          })
          .html(function (d, i) {
            return self.parentarr[i].systemName.length > fontLength ? `${self.parentarr[i].systemName.slice(0, fontLength)}...` : self.parentarr[i].systemName
          })
        tooltip = svg
          .append('foreignObject')
          .style('display', 'none')
          .style('font-size', '13px')
          .on('mouseover', function () {
            d3.select(this)
              .transition(200)
              .style('display', '')
          })
          .on('mouseout', function () {
            d3.select(this)
              .transition(200)
              .style('display', 'none')
          })
          .on('click', function (d, i) {
            let num = d3.select(this).attr('index')
            self.interaction(self.parentarr[num], num, d3.event, 'tooltip')
          })
      }
    },
    interaction (item, i, event, type) {
      let label = 'systemName'
      let value = this.parentarr[i].systemName
      let data = { label, value, item }
      let pos = {
        type
      }
      this.rightMenu(label, value, pos, data)
    },
    rightMenu (label, value, pos, data, type) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },

    onResize () {
      this.resetImage = false
      this.loadChart(this.dataParam)
    },
    calcData () {
      this.initMergeConfig()
    },
    initMergeConfig () {
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      this.parentarr = this.dataParam.parentarr || []
      this.totalCount = this.dataParam.totalCount || 0
      this.addVGFSData('totalCount', 'totalCount', -1)
      if (this.mergedConfig.tooltipStylejson) {
        let config = JSON.parse(this.mergedConfig.tooltipStylejson)
        this.mergedColor = config.mergedColor || '#2CDBE2'
        this.pageConfig = config.pageStyle || null
      }
      if (this.parentarr) {
        this.renderChart()
      }
    },
    disposeDom () { },
    loadChart (dataParam) {
      this.dataParam = dataParam
      let tem = this.getVGFSData('pageNum', 'pageNum')
      if (!tem) {
        this.curpage = 1
      } else {
        this.curpage = parseInt(tem)
      }
      this.calcData()
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  }
}
</script>

<style scoped>
::v-deep .active {
  color: #34fcff;
}
</style>
<style lang="scss" scoped>
div.dashboard.theme[theme="white"] {
  .healthradio,
  .ops,
  .time {
    color: #24515d;
    font-weight: 700;
  }
  div:empty {
    display: none;
  }
}
</style>
