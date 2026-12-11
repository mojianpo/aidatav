<template>
  <div v-show="visible" class="graphTooltip" :style="wrapperStyle">
    <div v-if="type === 'node'" class="custom-tooltip nodeTooltip" :style="getCustomTooltipStyle(80)">
      <div class="tooltip_name_wrap">
        <img class="tooltip_name_icon" :src="node2data.icon" alt="">
        <span class="tooltip_name">{{node2data.name}}</span>
      </div>
      <div class="tooltip_line"></div>
      <div class="tooltip_value">{{node2data.value}}</div>
      <!--<template v-if="curNodeExtraData.deviceType === 'subtopo' || curNodeExtraData.deviceType === 'subnet'">-->
        <!--<div class="item">名称：{{ curNodeExtraData.name }}</div>-->
        <!--<div class="item">类型：{{ curNodeExtraData.deviceType === 'subtopo' ? '子拓扑' : '子网' }}</div>-->
        <!--<div class="splitLine" />-->
        <!--<div class="item">运行状态：{{ curNodeExtraData.statusLabel }}</div>-->
      <!--</template>-->
      <!--<template v-else>-->
        <!--<div class="item">系统服务名称：{{ curNodeExtraData.appName }}</div>-->
        <!--<div class="splitLine" />-->
        <!--<div class="item"><span >实例数：{{ curNodeExtraData.appInstanceCounts }}</span><span  style="margin-left: 20px">-->
          <!--健康度:<span v-if="curNodeExtraData.healthRatio > 90">优</span>-->
                  <!--<span v-else-if="curNodeExtraData.healthRatio < 70">差</span>-->
                  <!--<span v-else >良</span></span>-->
          <!--<span  style="margin-left: 20px">事件数：{{ curNodeExtraData.alarmCounts }}</span></div>-->
        <!--<div class="splitLine" />-->
        <!--<div class="item">收到请求量(ops)：{{curNodeExtraData.recRequestCounts }}</div>-->
        <!--<div class="item">响应成功率(%)：{{curNodeExtraData.respSuccRatio}}</div>-->
        <!--<div class="item">平均响应时长(ms)：{{curNodeExtraData.avgRespTime}}</div>-->
<!--&lt;!&ndash;        <div class="item">可用率(%)：{{ curNodeExtraData.availability }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;        <div class="item">运行状态：<span class="status" :style="getStatusStyle(curNodeExtraData.status)" />{{ curNodeExtraData.statusLabel }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;        <div class="item">&ndash;&gt;-->
<!--&lt;!&ndash;          告警(条)：<span v-for="(item,index) in curNodeExtraData.alarmData" :key="index">&ndash;&gt;-->
<!--&lt;!&ndash;            <el-tooltip :content="item.label"><span :style="getAlarmStyle(item.key)">{{ item.value }}</span></el-tooltip><span v-if="index < curNodeExtraData.alarmData.length-1">/</span>&ndash;&gt;-->
<!--&lt;!&ndash;          </span>&ndash;&gt;-->
<!--&lt;!&ndash;        </div>&ndash;&gt;-->
        <!--<div class="splitLine" />-->
        <!--<div class="item" style="margin-top: 5px">发送请求量(ops)：{{curNodeExtraData.sendRequestCounts }}</div>-->
        <!--<div class="item">请求成功率(%)：{{curNodeExtraData.reqSuccRatio }}</div>-->
        <!--<div class="item">平均处理时长(ms)：{{curNodeExtraData.avgProcessTime }}</div>-->
        <!--<div style="background:#EDEDED;text-align: center;margin-top: 5px">-->
          <!--<div class="itemBc" style="margin: 5px 5px 5px 5px">Pod：<span class="status" style="background:#38C082" /> 优：{{ podStatus.Good }} <span class="status" style="background:#e6a23c" />  良：{{ podStatus.Excellent }}  <span class="status" style="background:#C03639" />  差：{{ podStatus.Error }}</div>-->
<!--&lt;!&ndash;          <div class="itemBc" style="margin: 5px 5px 5px 5px">控制器：<span class="status" style="background:#38C082" /> 优：  <span class="status" style="background:#e6a23c" />  良：  <span class="status" style="background:#C03639" />  差：</div>&ndash;&gt;-->
        <!--</div>-->
        <!--<div style="background:#EDEDED;text-align: center;margin-top: 5px">-->
          <!--<div class="itemBc" style="margin: 5px 5px 5px 5px">node：<span class="status" style="background:#38C082" /> 优：{{ nodeStatus.Good }}  <span class="status" style="background:#e6a23c" />  良：{{ nodeStatus.Excellent }}  <span class="status" style="background:#C03639" />  差：{{ nodeStatus.Error }}</div>-->
        <!--</div>-->
<!--&lt;!&ndash;        <div style="background:#EDEDED;text-align: center;margin-top: 5px">&ndash;&gt;-->
<!--&lt;!&ndash;          <div class="itemBc" style="margin: 5px 5px 5px 5px">host：<span class="status" style="background:#38C082" /> 优：{{ hostStatus.Good }}  <span class="status" style="background:#e6a23c" />  良：{{ hostStatus.Excellent }}  <span class="status" style="background:#C03639" />  差：{{ hostStatus.Error }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;        </div>&ndash;&gt;-->
      <!--</template>-->
    </div>
<!--    <div v-else-if="type === 'edge'" class="custom-tooltip edgeTooltip" :style="getCustomTooltipStyle(curNodeExtraData.status)">-->
<!--      <div class="item">系统服务名称：{{ curEdgeExtraData.appName }}</div>-->
<!--&lt;!&ndash;      <div class="item">端口1：{{ curEdgeExtraData.port1 }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="item">设备2：{{ curEdgeExtraData.deviceName2 }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="item">端口2：{{ curEdgeExtraData.port2 }}</div>&ndash;&gt;-->
<!--      <div class="splitLine" />-->
<!--&lt;!&ndash;      <div class="item">额定速率(G)：{{ curEdgeExtraData.ratedSpeed }}</div>&ndash;&gt;-->
<!--      <div class="item">链路状态：<span class="status" :style="getStatusStyle(curEdgeExtraData.status)" />{{ curEdgeExtraData.statusLabel }}</div>-->
<!--&lt;!&ndash;      <div class="item">带宽占比(%)：{{ curEdgeExtraData.widthRate }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="item">可用率(%)：{{ curEdgeExtraData.availability }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="item">网络延时(ms)：{{ curEdgeExtraData.netdelay }}</div>&ndash;&gt;-->
<!--&lt;!&ndash;      <div class="item">&ndash;&gt;-->
<!--&lt;!&ndash;        告警(条)：<span v-for="(item,index) in curEdgeExtraData.alarmData" :key="index">&ndash;&gt;-->
<!--&lt;!&ndash;          <el-tooltip :content="item.label"><span :style="getAlarmStyle(item.key)">{{ item.value }}</span></el-tooltip><span v-if="index < curEdgeExtraData.alarmData.length-1">/</span>&ndash;&gt;-->
<!--&lt;!&ndash;        </span>&ndash;&gt;-->
<!--&lt;!&ndash;      </div>&ndash;&gt;-->
<!--    </div>-->
  </div>
</template>
<script>
import { getColorByStatus } from '../../util'
import service from '@/api/data.js'
import axios from 'axios'
export default {
  props: {
    graph: {
      type: Object,
      default: () => {}
    },
    type: {
      type: String,
      default: ''
    },
    graphItem: {
      type: Object,
      default: null
    }
  },
  data () {
    return {
      visible: false,
      wrapperStyle: {
        left: 0,
        top: 0
      },
      curNodeModel: {},
      curNodeExtraData: {},
      curEdgeModel: {},
      curEdgeExtraData: {},
      podStatus: {},
      nodeStatus: {},
      node2data: {},
      hostStatus: {}
    }
  },
  created () {
    if (this.type === 'node') {
      // this.curNodeModel = {}
      // this.curNodeExtraData = {}
      // console.log(this.graphItem, 'graphItem')
      // this.curNodeModel = this.graphItem.get('model')
      // if (this.curNodeModel && this.curNodeModel.extraData) {
      //   this.curNodeExtraData = this.curNodeModel.extraData
      //   this.podStatus = this.curNodeExtraData.podStatus
      //   this.nodeStatus = this.curNodeExtraData.nodeStatus
      //   this.hostStatus = this.curNodeExtraData.hostStatus
      // }
      this.node = this.graphItem._cfg.model
      this.node2data = {
        name: this.node.label,
        value: this.node.srcdata.tooltipValue,
        icon: this.node.image
      }
    } else if (this.type === 'edge') {
      // this.curEdgeModel = {}
      // this.curEdgeExtraData = {}
      // this.curEdgeModel = this.graphItem.get('model')
      // if (this.curEdgeModel && this.curEdgeModel.extraData) {
      //   this.curEdgeExtraData = this.curEdgeModel.extraData
      // }
    }
  },
  methods: {
    dataFilter (data) {
      service.source = axios.CancelToken.source()
      return service._getFilter(data)
    },
    updatePosition (x, y) {
      this.wrapperStyle.left = x + 'px'
      this.wrapperStyle.top = y + 'px'
    },
    show (x, y) {
      if (!document.body.contains(this.$el)) {
        document.querySelector('.graph-page').appendChild(this.$el)
      }
      this.visible = true
      this.updatePosition(x, y)
    },
    hide () {
      this.visible = false
    },
    // 获取tooltip的样式
    getCustomTooltipStyle (value) {
      // let color = getColorByHealthRatio(value)
      let style = ''
      return style
    },
    getAlarmStyle (value) {
      let color = getColorByStatus(value)
      let style = `color:${color} ;`
      return style
    },
    getStatusStyle (value) {
      let color = getColorByStatus(value)
      let style = `background:${color} ;`
      return style
    }

  }
}
</script>
<style lang="scss" scoped>
  $baseColor:rgba(0,225,228,0.4);
  .graphTooltip{
    z-index: 99;
    position: absolute;
    background: rgba(7,34,83,1);
    min-width: 240px;
    height: 119px;
    transform: translateY(-50%);
    border: 1px solid rgba(0,225,228,0.4);
    box-shadow: 0px 4px 12px 0px rgba(0,225,228,0.2);
    border-radius: 4px;
    &-item{
      height:30px;
      // text-align:center;
      display:flex;
      align-items:center;
      color:$baseColor;
      cursor:pointer;
      & + .graphTooltip-item{
        // border-top:1px solid  $baseColor;
      }
      &:hover{
        background:$baseColor;
        color:#fff;
      }
      .barName{
        margin-right: 10px;
      }
    }
    .topoContextMenuSvg{
      font-size: 1.3rem;
      margin:0px 6px;
    }
  }
.custom-tooltip {
    display: flex;
    flex-direction: column;
    padding: 0px 15px 10px 15px;
    user-select: text;
    color: #333333;
  .tooltip_name_wrap{
    padding: 15px 0;
    .tooltip_name_icon{
      width: 20px;
      height: 20px;
      vertical-align: middle;
      margin-right: 5px;
    }
    .tooltip_name{
      font-size: 16px;
      color: #BFD9FF;
      letter-spacing: 0;
      font-weight: 500;
    }
  }
  .tooltip_line{
    opacity: 0.2;
    border: 1px solid rgba(0,225,228,1);
  }
  .tooltip_value{
    font-family: lcd;
    font-size: 22px;
    font-weight: 600;
    background-image: linear-gradient(180deg, #FFFFFF 0%, #70FCFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    padding: 15px 0;
  }
    .splitLine{
      height: 1px;
      width:100%;
      display: block;
      background: #e5e5e5;
      margin: 10px 0px 0px 0px;
    }
    .item {
      margin-top: 10px;
      display: flex;
      align-items: center;
      word-break: break-word;
      white-space: nowrap;
    }
  .itemBc {
    margin-top: 10px;
    display: flex;
    align-items: center;
    word-break: break-word;
    white-space: nowrap;
  }
    .status{
      width:12px;
      height:12px;
      border-radius: 6px;
      display: inline-block;
      margin-right: 5px;
    }
}

</style>
