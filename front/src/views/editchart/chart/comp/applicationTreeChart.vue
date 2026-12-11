<template>
  <div class="applicationTree-chart"
       style="position: relative;width: 100%;height: 100%;"
       :ref="ref">
    <div class="chart"
         ref="chart"
         style="position: relative;width: 100%;height: calc(100% - 30px);"></div>
    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
      <div class="tipName">{{ service }}</div>
      <div style="height:42px;">
        <div class="tipbox"
             style="margin-right:10px">
          <div style="padding-top: 5px;height:16px;line-height:16px">实例数</div>
          <div style="height:20px;line-height:20px">{{ appInstanceCount }}</div>
        </div>
        <div class="tipbox"
             style="margin-right:10px">
          <div style="padding-top: 5px;height:16px;line-height:16px">健康度</div>
          <div style="height:20px;line-height:20px">{{ healthLevel === "health" ? "优" : healthLevel === "warn" ? "良" : "差" }}</div>
        </div>
        <div class="tipbox">
          <div style="padding-top: 5px;height:16px;line-height:16px">事件数</div>
          <div style="height:20px;line-height:20px">{{ alarmCount }}</div>
        </div>
      </div>
      <div style="margin-top: 12px;">
        <ul class="tipul">
          <li class="tipli">
            <span>所属系统： </span><span>{{ bizSystemName }}</span>
          </li>
          <li class="tipli">
            <span>应用类型： </span><span>{{ appType }}</span>
          </li>
          <li class="tipli"
              style="padding-top:20px">
            <span>收到请求量（qps）：</span><span>{{ recRequestCount }}</span>
          </li>
          <li class="tipli">
            <span>响应成功率（%）：</span><span>{{ respSuccRatio }}</span>
          </li>
          <li class="tipli">
            <span>平均响应时长（ms）：</span><span>{{ avgRespTime }}</span>
          </li>
          <li class="tipli"
              style="padding-top:20px">
            <span>发送请求量（qps）：</span><span>{{ sendRequestCount }}</span>
          </li>
          <li class="tipli">
            <span>请求成功率（%）：</span><span>{{ reqSuccRatio }}</span>
          </li>
          <li class="tipli">
            <span>平均处理时长（ms）：</span><span>{{ avgProcessTime }}</span>
          </li>
          <!-- <li class="tipli"><span>平均网络耗时（ms）：</span><span>aas</span></li> -->
        </ul>
      </div>
      <div class="tiphealth"
           v-if="containerApp"
           style="margin-top: 12px;">
        <span>Pod</span>
        <div class="circleOuter"
             style="background:#10406e">
          <div class="circleInter"
               style="background: #19BBFF;"></div>
        </div>
        <span>{{ podStatus.health }}</span>
        <div class="circleOuter"
             style="background:#383743">
          <div class="circleInter"
               style="background: #FACC29;"></div>
        </div>
        <span>{{ podStatus.warn }}</span>
        <div class="circleOuter"
             style="background:#362048">
          <div class="circleInter"
               style="background: #F15A42;"></div>
        </div>
        <span>{{ podStatus.serious }}</span>
      </div>
      <div class="tiphealth"
           v-if="containerApp">
        <span>Node</span>
        <div class="circleOuter"
             style="background:#10406e">
          <div class="circleInter"
               style="background: #19BBFF;"></div>
        </div>
        <span>{{ nodeStatus.health }}</span>
        <div class="circleOuter"
             style="background:#383743">
          <div class="circleInter"
               style="background: #FACC29;"></div>
        </div>
        <span>{{ nodeStatus.warn }}</span>
        <div class="circleOuter"
             style="background:#362048">
          <div class="circleInter"
               style="background: #F15A42;"></div>
        </div>
        <span>{{ nodeStatus.serious }}</span>
      </div>
      <div class="tiphealth"
           v-if="containerApp">
        <span>Container</span>
        <div class="circleOuter"
             style="background:#10406e">
          <div class="circleInter"
               style="background: #19BBFF;"></div>
        </div>
        <span>{{ containerStatus.health }}</span>
        <div class="circleOuter"
             style="background:#383743">
          <div class="circleInter"
               style="background: #FACC29;"></div>
        </div>
        <span>{{ containerStatus.warn }}</span>
        <div class="circleOuter"
             style="background:#362048">
          <div class="circleInter"
               style="background: #F15A42;"></div>
        </div>
        <span>{{ containerStatus.serious }}</span>
      </div>
    </div>
    <pager style="position: absolute;width: 100%;height: 50px;bottom: 0;"
           :config="pageConfig"
           :mergedColor="mergedColor"
           :curpage="curpage"
           :pagesize="9"
           :totalCount="totalCount"
           :has-next="hasNext"
           @changepage="changepage" />
  </div>
</template>

<script>
/*eslint-disable */
import { deepMerge, deepClone, formatBg, urlImageToBase64 } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import * as d3 from 'd3'
import $ from 'jquery'
import red from '@/assets/images/apptreered.svg'
import yellow from '@/assets/images/apptreeyellow.svg'
import green from '@/assets/images/apptreegreen.svg'
import grey from '@/assets/images/apptreegrey.svg'
import redWhite from '@/assets/images/apptreered-white.svg'
import yellowWhite from '@/assets/images/apptreeyellow-white.svg'
import greenWhite from '@/assets/images/apptreegreen-white.svg'
// import subred from '@/assets/images/subcloudtreered.svg'
// import subyellow from '@/assets/images/subcloudtreeyellow.svg'
// import subgreen from '@/assets/images/subcloudtreegreen.svg'
import Pager from '@/components/Pager/index.vue'

export default {
  name: 'applicationTreeChart',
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
      service: '',
      signatureType: '',
      perfect: '',
      good: '',
      pool: '',
      containerApp: false,
      containerStatus: {},
      podStatus: {},
      nodeStatus: {},
      avgRespTime: '',
      respSuccRatio: '',
      reqSuccRatio: '',
      avgProcessTime: '',
      recRequestCount: '',
      sendRequestCount: '',
      healthLevel: '',
      alarmCount: '',
      appInstanceCount: '',
      bizSystemName: '',
      mergedColor: '#2CDBE2',
      pageConfig: null,
      hasNext: false,
      curpage: 1,
      x: 0,
      y: 0,
      parentarr: [],
      chartRect: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      ref: 'cloudtreeElement',
      dataParam: {},
      defaultConfig: {},
      mergedConfig: null,
      tooltip: null
    }
  },
  computed: {},
  beforeDestroy () {
    this.dataParam = {}
  },
  watch: {},
  components: { Pager },
  created () {},
  mounted () {
    this.tooltip = d3.select(this.$refs.tooltip)
  },
  methods: {
    changepage (page) {
      this.addVGFSData('pageNum', 'pageNum', page.curpage)
      this.addVGFSData('totalCount', 'totalCount', this.totalCount)
      this.getRunChart().refresh()
    },
    renderToooltip (el, data, ix) {
      let del = el._groups[0][0] // d3.select(el)
      del.innerHTML = ''
      let item = data[ix]
      // console.log(item)
      let html = ''
      let service = item.name
      let cardInfo = '' // item.cardInfo
      let items = ''

      // count: 0
      // id: "fa0dbd50-73fd-4c8f-a98f-2050b5d860c5"
      // name: "dev测试应用"
      // value: 100

      items = [
        { name: 'resourceId', value: data[ix].id || '' },
        { name: 'resourceName', value: data[ix].name || '' },
        { name: 'resourceType', value: 'application' },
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
        cardInfo = res.data.items[0] || {}
        if (cardInfo.resourceId) {
          this.parentarr[ix].tooltipresourceId = cardInfo.resourceId
        }

        if (!cardInfo.health) {
          cardInfo.health = 0
        }
        if (!cardInfo.alarmCount) {
          cardInfo.alarmCount = '无'
        }

        if (!cardInfo.instanceStatus) {
          cardInfo.instanceStatus = {}
          cardInfo.instanceStatus.healthCount = ' '

          cardInfo.instanceStatus.warnCount = ' '

          cardInfo.instanceStatus.seriousCount = ' '
        }
        if (!cardInfo.containerStatus) {
          cardInfo.containerStatus = {}
          cardInfo.containerStatus.healthCount = ' '

          cardInfo.containerStatus.warnCount = ' '

          cardInfo.containerStatus.seriousCount = ' '
        }
        if (!cardInfo.podStatus) {
          cardInfo.podStatus = {}
          cardInfo.podStatus.healthCount = ' '

          cardInfo.podStatus.warnCount = ' '

          cardInfo.podStatus.seriousCount = ' '
        }
        if (!cardInfo.nodeStatus) {
          cardInfo.nodeStatus = {}
          cardInfo.nodeStatus.healthCount = ' '

          cardInfo.nodeStatus.warnCount = ' '

          cardInfo.nodeStatus.seriousCount = ' '
        }

        let bizSystemName = cardInfo.bizSystemName || ''
        let alarmCount = cardInfo.alarmCount || ''
        // let appInstanceCount = cardInfo.appInstanceCount || ''
        // let appType = cardInfo.appType || ''
        let healthLevel = cardInfo.health || ''
        if (healthLevel < 70) {
          healthLevel = '差'
        } else if (healthLevel < 90) {
          healthLevel = '良'
        } else if (healthLevel >= 90) {
          healthLevel = '优'
        }
        let containerApp = cardInfo.containerization || ''
        let containerStatus = cardInfo.containerStatus || {}

        let instanceStatus = cardInfo.instanceStatus || {}
        let podStatus = cardInfo.podStatus || {}
        let nodeStatus = cardInfo.nodeStatus || {}
        let respSuccRatio = Math.round(cardInfo.respSuccRatio) || ''
        let reqSuccRatio = Math.round(cardInfo.reqSuccRatio) || ''
        let recRequestCount = cardInfo.recRequestCount || ''
        let sendRequestCount = cardInfo.sendRequestCount || ''
        let avgRespTime = cardInfo.avgRespTime || ''
        let avgProcessTime = cardInfo.avgProcessTime || ''
        let html2 = ''
        if (containerApp) {
          html2 = `        <div style="display: flex;justify-content: flex-start;flex-direction: column;padding: 0;">
                       <div style="color:#547781;height: 36px;border-top: 1px solid #EAEEEF;display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 24%;">Container</div>
                <div class="nodehealth" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodehealth" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodehealth" style="width: 8px;height: 8px;border-radius: 50%;background-color: #19BBFF;"></div>
                   </div>
                   <div class="nodehealth">${
  containerStatus.healthCount || 0
}</div>
                </div>
                <div class="nodewarn" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodewarn" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodewarn" style="width: 8px;height: 8px;border-radius: 50%;background-color: #facc29;"></div>
                   </div>
                   <div class="nodewarn">${containerStatus.warnCount || 0}</div>
                </div>
                <div class="nodeerror" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                    <div class="nodeerror" style="width: 16px;height: 16px;border-radius: 50%;background-color: #ff353522;display: flex;justify-content: center;align-items: center;">
                     <div class="nodeerror" style="width: 8px;height: 8px;border-radius: 50%;background-color: #FF7051;"></div>
                   </div>
                   <div class="nodeerror">${
  containerStatus.seriousCount || 0
}</div>
                </div>
                <div></div>
             </div>
             <div style="color:#547781;height: 36px;border-top: 1px solid #EAEEEF;display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 24%;">Pod</div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="podhealth" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="podhealth" style="width: 8px;height: 8px;border-radius: 50%;background-color: #19BBFF;"></div>
                   </div>
                   <div class="podhealth">${podStatus.healthCount || 0}</div>
                </div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="podwarn" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="podwarn" style="width: 8px;height: 8px;border-radius: 50%;background-color: #facc29;"></div>
                   </div>
                   <div class="podwarn">${podStatus.warnCount || 0}</div>
                </div>
                <div style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                    <div class="poderror" style="width: 16px;height: 16px;border-radius: 50%;background-color: #ff353522;display: flex;justify-content: center;align-items: center;">
                     <div class="poderror" style="width: 8px;height: 8px;border-radius: 50%;background-color: #FF7051;"></div>
                   </div>
                   <div class="poderror">${podStatus.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>
             <div style="color:#547781;height: 36px;border-top: 1px solid #EAEEEF;display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 24%;">Node</div>
                <div class="nodehealth" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodehealth" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodehealth" style="width: 8px;height: 8px;border-radius: 50%;background-color: #19BBFF;"></div>
                   </div>
                   <div class="nodehealth">${nodeStatus.healthCount || 0}</div>
                </div>
                <div class="nodewarn" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodewarn" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodewarn" style="width: 8px;height: 8px;border-radius: 50%;background-color: #facc29;"></div>
                   </div>
                   <div class="nodewarn">${nodeStatus.warnCount || 0}</div>
                </div>
                <div class="nodeerror" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                    <div class="nodeerror" style="width: 16px;height: 16px;border-radius: 50%;background-color: #ff353522;display: flex;justify-content: center;align-items: center;">
                     <div class="nodeerror" style="width: 8px;height: 8px;border-radius: 50%;background-color: #FF7051;"></div>
                   </div>
                   <div class="nodeerror">${nodeStatus.seriousCount || 0}</div>
                </div>
                <div></div>
             </div>

        </div>`
        }
        const { themeId } = this.dataParam
        html =
          themeId === 'white'
            ? `
       <div style="padding: 15px;width: 263px;min-height: 280px;max-height:630px;background-color: #fff; box-shadow: 0px 0px 16px 0px rgba(36,81,93,0.1);
border-radius: 4px;position: fixed;z-index: 999;border: 1px solid rgba(36,81,93,0.1);">
        <div class="sysname" title="${service || ''}"  style="font-size: 16px; color: #24515D;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">${
  service || ''
}</div>
        <div style="display: flex;justify-content:flex-start;text-align: center;margin-top: 17px;margin-bottom: 12px;">
          <div style="color:#547781;display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: #F4F6F7;border-radius: 4px; margin-right: 16px">
             <div style="padding-bottom: 5px;">健康度</div>
             <div class="health">${healthLevel || ''}</div>
          </div>
          <div style="color:#547781;display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: #F4F6F7;border-radius: 4px;">
             <div style="padding-bottom: 5px;">事件数</div>
             <div class="warn">${alarmCount || 0}</div>
          </div>
        </div>
         <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px; display: flex;
    justify-content: space-between;color: #547781">所属系统： <span class="ops">${
  bizSystemName || ''
}</span></div>
        </div>
         <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">收到请求量(ops)： <span class="ops">${
  recRequestCount || 0
}</span></div>
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">响应成功率(%)： <span class="healthradio">${
  respSuccRatio || ''
}</span></div>
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">平均响应时长(ms)： <span class="time">${
  avgRespTime || ''
}</span></div>
        </div>
        <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">发送请求量(ops)： <span class="ops">${
  sendRequestCount || ''
}</span></div>
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">请求成功率(%)： <span class="healthradio">${
  reqSuccRatio || ''
}</span></div>
            <div style="padding: 5px; display: flex;
    justify-content: space-between; color: #547781">平均处理时长(ms)： <span class="time">${
  avgProcessTime || ''
}</span></div>
        </div>
                     <div style="color:#547781;height: 36px;border-top: 1px solid #EAEEEF;display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 24%;">应用实例</div>
                <div class="nodehealth" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodehealth" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodehealth" style="width: 8px;height: 8px;border-radius: 50%;background-color: #19BBFF;"></div>
                   </div>
                   <div class="nodehealth">${
  instanceStatus.healthCount || 0
}</div>
                </div>
                <div class="nodewarn" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodewarn" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodewarn" style="width: 8px;height: 8px;border-radius: 50%;background-color: #facc29;"></div>
                   </div>
                   <div class="nodewarn">${instanceStatus.warnCount || 0}</div>
                </div>
                <div class="nodeerror" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                    <div class="nodeerror" style="width: 16px;height: 16px;border-radius: 50%;background-color: #ff353522;display: flex;justify-content: center;align-items: center;">
                     <div class="nodeerror" style="width: 8px;height: 8px;border-radius: 50%;background-color: #FF7051;"></div>
                   </div>
                   <div class="nodeerror">${
  instanceStatus.seriousCount || 0
}</div>
                </div>
                <div></div>
             </div>

        ${html2}
    </div>`
            : `
       <div style="padding: 15px;border: 1px solid #19BBFF;width: 263px;min-height: 280px;max-height:630px;background-color: #08124A;position: fixed;z-index: 999;">
        <div class="sysname" title="${service || ''}" style="font-size: 16px;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;">${service || ''}</div>
        <div style="display: flex;justify-content: center;text-align: center;margin-top: 17px;margin-bottom: 12px;">
          <div style="display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: #4dabf822;border-radius: 4px;margin-right: 16px;">
             <div style="padding-bottom: 5px;">健康度</div>
             <div class="health">${healthLevel || ''}</div>
          </div>
          <div style="display: flex;justify-content: center;flex-direction: column;width: 70px;height: 42px;background-color: #4dabf822;border-radius: 4px;">
             <div style="padding-bottom: 5px;">事件数</div>
             <div class="warn">${alarmCount || 0}</div>
          </div>
        </div>
         <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px;">所属系统： <span class="ops">${
  bizSystemName || ''
}</span></div>
        </div>
         <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px;">收到请求量(ops)： <span class="ops">${
  recRequestCount || 0
}</span></div>
            <div style="padding: 5px;">响应成功率(%)： <span class="healthradio">${
  respSuccRatio || ''
}</span></div>
            <div style="padding: 5px;">平均响应时长(ms)： <span class="time">${
  avgRespTime || ''
}</span></div>
        </div>
        <div style="display: flex;justify-content: flex-start;flex-direction: column;">
            <div style="padding: 5px;">发送请求量(ops)： <span class="ops">${
  sendRequestCount || ''
}</span></div>
            <div style="padding: 5px;">请求成功率(%)： <span class="healthradio">${
  reqSuccRatio || ''
}</span></div>
            <div style="padding: 5px;">平均处理时长(ms)： <span class="time">${
  avgProcessTime || ''
}</span></div>
        </div>
                     <div style="color:#fff;height: 36px;border-top: 1px solid  #EAEEEF;display: flex;justify-content: space-between;flex-direction: row;align-items: center;">
                <div style="width: 24%;">应用实例</div>
                <div class="nodehealth" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodehealth" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodehealth" style="width: 8px;height: 8px;border-radius: 50%;background-color: #19BBFF;"></div>
                   </div>
                   <div class="nodehealth">${
  instanceStatus.healthCount || 0
}</div>
                </div>
                <div class="nodewarn" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                   <div class="nodewarn" style="width: 16px;height: 16px;border-radius: 50%;background-color: #19BBFF22;display: flex;justify-content: center;align-items: center;">
                     <div class="nodewarn" style="width: 8px;height: 8px;border-radius: 50%;background-color: #facc29;"></div>
                   </div>
                   <div class="nodewarn">${instanceStatus.warnCount || 0}</div>
                </div>
                <div class="nodeerror" style="display: flex;justify-content: space-between;flex-direction: row;width: 15%;">
                    <div class="nodeerror" style="width: 16px;height: 16px;border-radius: 50%;background-color: #ff353522;display: flex;justify-content: center;align-items: center;">
                     <div class="nodeerror" style="width: 8px;height: 8px;border-radius: 50%;background-color: #FF7051;"></div>
                   </div>
                   <div class="nodeerror">${
  instanceStatus.seriousCount || 0
}</div>
                </div>
                <div></div>
             </div>

        ${html2}
    </div>`

        if (this.mergedConfig && this.mergedConfig.tooltipHtml) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('d3', '$', 'service', 'data', 'cardInfo', 'healthLevel', this.mergedConfig.tooltipHtml)
            html = func(d3, $, service, data[ix], cardInfo, healthLevel)
          } catch (e) { }
        }
        del.html(function (d, index) {
          return (
            '<div xmlns="http://www.w3.org/1999/xhtml" class="statusindex">' +
              html +
              '</div>' ||
            '<foreignObject width="263px" ><div xmlns="http://www.w3.org/1999/xhtml" class="statusindex"></div></foreignObject>'
          )
        })
      })
    },
    renderChart () {
      let self = this
      let tooltip = null
      d3.select(this.$refs['chart']).select('svg').remove()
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
      let nodeImage = ''
      if (self.mergedConfig.nodeImagejson) {
        nodeImage = JSON.parse(self.mergedConfig.nodeImagejson)
      }

      let w = this.chartRect.width
      let blocksize = (w / 10) * 1.2 || 80
      let h = this.chartRect.height
      let x = 0 // this.chartRect.x
      let y = 0 // this.chartRect.y
      let one = [x + (w / 5) * 2, y + (29 * h) / 56]
      let two = [x + (5 * w) / 8, y + h / 3]
      let three = [x + w / 8, y + h / 3]
      let four = [x + (w / 16) * 13, y + h / 2]
      let five = [x + w / 6, y + (2 * h) / 3]
      let six = [x + w / 3, y + (5 * h) / 6]
      let seven = [x + (5 * w) / 14, y + h / 6]
      let eight = [x + (2 * w) / 3, y + (19 * h) / 24]
      let nine = [x + (13 * w) / 16, y + h / 8]
      let pointarr = [one, two, three, four, five, six, seven, eight, nine]
      let len = self.parentarr.length || 0
      const { themeId } = this.dataParam
      if (len > 0) {
        pointarr.splice(len)
        let iii = 0
        svg
          .selectAll('.point')
          .data(pointarr)
          .enter()
          .append('image')
          .attr('xlink:href', function (d, i) {
            let tem = self.parentarr[i].value || 0
            if (tem < 70 && tem >= 0) {
              if (nodeImage && nodeImage.redImage) {
                let bg = formatBg(nodeImage.redImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return themeId === 'white' ? redWhite : red
              }
            } else if (tem >= 70 && tem < 90) {
              if (nodeImage && nodeImage.yellowImage) {
                let bg = formatBg(nodeImage.yellowImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return themeId === 'white' ? yellowWhite : yellow
              }
            } else if (tem >= 90) {
              if (nodeImage && nodeImage.greenImage) {
                let bg = formatBg(nodeImage.greenImage)
                if (bg.indexOf('http:') === 0) {
                  bg = urlImageToBase64(bg)
                }
                return bg
              } else {
                return themeId === 'white' ? greenWhite : green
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
          .attr('cursor', 'pointer')
          .attr('x', function (d, i) {
            return d[0]
          })
          .attr('y', function (d, i) {
            return d[1]
          })
          .attr('width', blocksize + 'px')
          .attr('height', blocksize + 'px')
          .on('click', function (d, i) {
            self.interaction(self.parentarr[i], i, d3.event, 'point')
          })
          .on('mouseover', function (d, i, e) {
            iii = i
            let newX = parseFloat(d3.select(this).attr('x')) + blocksize / 2
            let newY = parseFloat(d3.select(this).attr('y')) + blocksize / 2
            let currentX = 0
            let currentY = 0
            let tooltipWidth = 300
            let tooltipHeight = 325
            let chartWidth = self.width
            let chartHeight = self.height
            // if (this.mode === 'preview') {
            //   currentX = newX
            //   currentY = newY
            //   if (newX + tooltipWidth > chartWidth) {
            //     currentX = newX - tooltipWidth
            //   }
            //   if (newY + tooltipHeight > chartHeight) {
            //     currentY = newY - tooltipHeight - 30
            //   }
            // } else {
            //   currentX = newX
            //   if (newX + tooltipWidth > chartWidth) {
            //     currentX = newX - tooltipWidth - 40
            //     if (currentX < 0) {
            //       currentX = 0
            //     }
            //   } else {
            //     currentX = currentX + 30
            //   }
            //   currentY = newY
            //   if (newY + tooltipHeight > chartHeight - 150) {
            //     currentY = newY - tooltipHeight - 50
            //     if (currentY < 0) {
            //       currentY = 0
            //     }
            //   } else {
            //     currentY = currentY - 30
            //   }
            // }

            if (self.mode === 'preview') {
              currentX = newX
              currentY = newY

              if (newX + parseInt(tooltipWidth) > chartWidth) {
                currentX = newX - parseInt(tooltipWidth)
              }

              if (newY + parseInt(tooltipHeight) > chartHeight - 110) {
                currentY = newY - parseInt(tooltipHeight) - 55
              }
              currentY = currentY - 180
              if (currentY < 0) {
                currentY = 0
              }
            } else {
              currentX = newX
              if (newX + parseInt(tooltipWidth) + 80 > chartWidth) {
                currentX = newX - parseInt(tooltipWidth) - 80
                if (currentX < 0) {
                  currentX = 0
                }
              } else {
                currentX = currentX + 30
              }
              currentY = newY
              if (newY + parseInt(tooltipHeight) + 30 > chartHeight) {
                currentY = newY - parseInt(tooltipHeight) - 30
                if (currentY < 0) {
                  currentY = 0
                }
              } else {
                currentY = currentY + 30
              }
            }
            tooltip
              .attr('x', currentX)
              .attr('y', currentY)
              .attr('width', '263px')
              .attr('height', '280px')
              .attr('stroke', 'red')
              .transition(200)
              .style('display', '')
              .style('overflow', 'initial')
            self.renderToooltip(d3.select(tooltip), self.parentarr, i)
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
            return blocksize / 2
          })
        let fontColor = ''
        if (self.mergedConfig.labelcolor) {
          fontColor = self.mergedConfig.labelcolor || '#fff'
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
            return self.parentarr[i].name
          })
          .attr('style', 'width: 100%;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;')
          .html(function (d, i) {
            return self.parentarr[i].name
          })
        tooltip = svg
          .append('foreignObject')
          .style('display', 'none')
          .style('font-family', 'sans-serif')
          .style('font-size', '13px')
          .on('mouseover', function () {
            d3.select(this).transition(200).style('display', '')
          })
          .on('mouseout', function () {
            d3.select(this).transition(200).style('display', 'none')
          })
          .on('click', function (d, i) {
            self.interaction(self.parentarr[i], iii, d3.event, 'tooltip')
          })
      }
    },
    // renderChart1 () {
    //   let self = this
    //
    //   d3.select(this.$refs['chart']).select('svg').remove()
    //   let svg = d3.select(this.$refs['chart'])
    //     .append('svg')
    //     .attr('width', '100%')
    //     .attr('height', '100%')
    //   this.chartRect = svg._groups[0][0].getBoundingClientRect()
    //
    //   let w = this.chartRect.width
    //   let blocksize = w / 10 * 1.6 || 80
    //   let h = this.chartRect.height
    //   let x = 0// this.chartRect.x
    //   let y = 0// this.chartRect.y
    //   let one = [x + w / 5 * 2, y + 29 * h / 56]
    //   let two = [x + 5 * w / 8, y + h / 3]
    //   let three = [x + w / 8, y + h / 3]
    //   let four = [x + w / 16 * 13, y + h / 2]
    //   let five = [x + w / 6, y + 2 * h / 3]
    //   let six = [x + w / 3, y + 5 * h / 6]
    //   let seven = [x + 5 * w / 14, y + h / 6]
    //   let eight = [x + 2 * w / 3, y + 19 * h / 24]
    //   let nine = [x + 13 * w / 16, y + h / 8]
    //   let pointarr = [one, two, three, four, five, six, seven, eight, nine]
    //   let len = self.parentarr.length || 0
    //   if (len > 0) {
    //     pointarr.splice(len)
    //     svg.selectAll('.point')
    //       .data(pointarr)
    //       .enter()
    //       .append('image')
    //       .attr('xlink:href', function (d, i) {
    //         let tem = self.parentarr[i].cardInfo.health || 0
    //         if (tem < 30) {
    //           return red
    //         } else if (tem >= 30 && tem < 70) {
    //           return yellow
    //         } else if (tem >= 70) {
    //           return green
    //         } else {
    //           return ''
    //         }
    //       })
    //       .attr('x', function (d, i) { return d[0] })
    //       .attr('y', function (d, i) { return d[1] })
    //       .attr('width', blocksize + 'px')
    //       .attr('height', blocksize + 'px')
    //       .on('click', function (d, i) {
    //         self.interaction(self.parentarr[i], i, d3.event)
    //       })
    //       .on('mousemove', function (d, i) {
    //         self.mousemove(self.parentarr[i], i, d3.event)
    //       })
    //       .on('mouseleave', function (d, i) {
    //         self.mouseleave(self.parentarr[i], i, d3.event)
    //       })
    //   }
    // },
    // mousemove (item, i, e) {
    //   console.log(item)
    //   this.service = item.name
    //   let cardInfo = item.cardInfo
    //   this.bizSystemName = cardInfo.bizSystemName
    //   this.alarmCount = cardInfo.alarmCount
    //   this.appInstanceCount = cardInfo.appInstanceCount
    //   this.appType = cardInfo.appType
    //   this.healthLevel = cardInfo.healthLevel
    //   this.containerApp = cardInfo.containerApp
    //   this.containerStatus = cardInfo.containerStatus || {}
    //   this.podStatus = cardInfo.podStatus || {}
    //   this.nodeStatus = cardInfo.nodeStatus || {}
    //   this.respSuccRatio = Math.round(cardInfo.respSuccRatio * 100)
    //   this.reqSuccRatio = Math.round(cardInfo.reqSuccRatio * 100)
    //   this.recRequestCount = cardInfo.recRequestCount
    //   this.sendRequestCount = cardInfo.sendRequestCount
    //   this.avgRespTime = cardInfo.avgRespTime
    //   this.avgProcessTime = cardInfo.avgProcessTime
    //   var x = e.target.getBoundingClientRect().left - this.x + e.offsetX
    //   var y = e.target.getBoundingClientRect().top - this.y + e.offsetY
    //   var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
    //   var currentX = 0
    //   var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
    //   var currentY = 0
    //   if (this.mode === 'preview') {
    //     currentX = x
    //     currentY = y
    //     if (x + tooltipWidth > document.body.clientWidth) {
    //       currentX = x - tooltipWidth - 700
    //     }
    //     if (y + tooltipHeight > document.body.clientHeight) {
    //       currentY = y - tooltipHeight - 30
    //     }
    //     this.tooltip
    //       .style('left', e.offsetX + 30 + 'px')
    //       .style('top', e.offsetY - 100 + 'px')
    //       .style('opacity', 1)
    //       .style('color', '#e6e6e6')
    //   } else {
    //     currentX = e.pageX
    //     if (e.pageX + tooltipWidth > document.body.clientWidth) {
    //       currentX = e.pageX - tooltipWidth
    //     }
    //     currentY = e.pageY
    //     if (e.pageY + tooltipHeight > document.body.clientHeight) {
    //       currentY = e.pageY - tooltipHeight - 30
    //     }
    //     this.tooltip
    //       .style('left', currentX + 30 + 'px')
    //       .style('top', currentY + 80 + 'px')
    //       .style('opacity', 1)
    //       .style('color', '#e6e6e6')
    //   }
    // },
    // mouseleave (item, i, e) {
    //   this.tooltip.style('opacity', 0)
    // },
    interaction (item, i, event, clickType) {
      let label = 'systemName'
      let value = this.parentarr[i].name
      let temp = this.parentarr[i]
      let data = { label, value, temp, clickType }
      let pos = {
        event
      }
      this.rightMenu(label, value, pos, data)
    },
    rightMenu (label, value, pos, data) {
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
      if (this.dataParam.themeId === 'white') {
        this.mergedColor = 'rgba(36,81,93,0)'
        this.pageConfig = {
          bordercolor: '#D7E2E5',
          activebgcolor: '#fff',
          activeColor: '#19BBFF',
          bgcolor: '#fff',
          textColor: '#24515D',
          fontSize: '12'
        }
      }
      this.parentarr = this.dataParam.parentarr || []
      // this.hasNext = this.dataParam.hasNext || false
      this.totalCount = this.dataParam.totalCount || 0
      this.addVGFSData('totalCount', 'totalCount', -1)
      if (this.parentarr) {
        this.renderChart()
      }
    },
    disposeDom () {},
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

<style lang="scss" scoped>
.applicationTree-chart {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 10;
  .container {
    position: relative;
    height: 100%;
    display: inline-block;
  }
  .outer {
    height: 100%;
    white-space: nowrap;
    overflow: hidden;
    position: relative;
  }
  .line {
    position: absolute;
    width: 100%;
    height: 94%;
    text-align: center;
    top: 0;
    left: 0;
    z-index: 2;
  }
  .line-text-c {
    position: absolute;
    display: inline-block;
    white-space: nowrap;
    text-align: left;
    cursor: pointer;
  }
  .flex {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
    padding-top: 20px;
    overflow: hidden;
    span {
      padding: 5px;
    }
  }
}
.mytitle {
  position: absolute;
  top: 94%;
  width: 100%;
  height: 50px;
  line-height: 50px;
  font-size: 16px;
  font-weight: 400;
  text-align: center;
}
.tooltip {
  width: 263px;
  max-height: 450px;
  min-height: 290px;
  background: #08124a;
  border: 1px solid #19bbff;
  font-size: 12px;
  line-height: 25px;
  text-align: left;
  border-radius: 5px;
  padding-top: 15px;
  padding-left: 18px;
  color: #fff;
  pointer-events: none;
  transition: 0.5s;
  z-index: 10;
  opacity: 1;
}
.tipName {
  line-height: 22px;
  font-size: 16px;
  color: #ffffff;
  letter-spacing: 0;
  font-weight: 400;
  margin-bottom: 12px;
}
.tipbox {
  width: 69px;
  height: 42px;
  display: inline-block;
  background: #15306c;
  border-radius: 4px;
  font-size: 12px;
  text-align: center;
  color: #ffffff;
}
.tiphealth {
  width: 230px;
  height: 32px;
  line-height: 32px;
  border-bottom: #212a5c 1px solid;
  border-top: #212a5c 1px solid;
  border-radius: 4px;
}
.circleOuter {
  width: 16px;
  display: inline-block;
  height: 16px;
  text-align: center;
  line-height: 16px;
  border-radius: 16px;
  margin-left: 23px;
  margin-right: 4px;
}
.circleInter {
  width: 8px;
  display: inline-block;
  height: 8px;
  border-radius: 8px;
}
.tipli {
  list-style: none;
}
::v-deep .active {
  color: #19bbff;
}
div.dashboard.theme[theme='white'] {
  .ops {
    color: #24515d;
    font-weight: 700;
  }
  .tooltip {
    background: #ffffff;
    box-shadow: 0px 0px 16px 0px rgba(36, 81, 93, 0.1);
    border-radius: 4px;
    border: none;
  }
  .tipName {
    color: #24515d;
  }
  .tiphealth {
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: #24515d;
    border-bottom: #eaeeef 1px solid;
    border-top: #eaeeef 1px solid;
  }
  .tipbox {
    background-color: #f4f6f7;
    color: #24515d;
  }
  .tiphealthnum {
    margin-right: 10px;
  }
  .tipli {
    display: flex;
    justify-content: space-between;
    span:first-child {
      color: #547781;
    }
    span:last-child {
      color: #24515d;
    }
  }
}
</style>
