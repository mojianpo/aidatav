<template>
  <div class="legendpanel">
    <div class="legendItemOut">
      <div class="name">
        <span class="title">正常<el-tooltip content="节点"><span class="node_st ate" :style="getNodeStateStyle(0)" /></el-tooltip></span><span class="count" :style="zhengchangState.style">{{ zhengchangState.value }}</span>
      </div>
    </div>
    <div class="legendItemOut">
      <div class="name">
        <span class="title">失联<el-tooltip content="节点"><span class="node_state" :style="getNodeStateStyle(-1)" /></el-tooltip></span><span class="count" :style="yichangeState.style">{{ yichangeState.value }}</span>
      </div>
    </div>
    <div class="legendItemOut">
      <div class="name">
        <span class="title">告警</span>
        <span class="count" :style="alarmState.style">{{ alarmState.value }}</span>
      </div>
      <div class="alarmStateList">
        <div v-for="(item,index) in alarmStateData" :key="index">
          <div class="item" :style="item.style">{{ item.label }}<el-tooltip content="节点"><span class="node_state" :style="getNodeStateStyle(item.key)" /></el-tooltip><span class="num">{{ item.value }}</span></div>
        </div>
      </div>
    </div>
    <div class="legendItemOut">
      <div class="name">
        <span class="title">链路<el-tooltip content="连线"><span class="line_state" /></el-tooltip></span><span class="count" :style="linkSize.style">{{ linkSize.value }}</span>
      </div>
      <div class="linkSizeList">
        <div v-for="(item,index) in linkSizeData" :key="index">
          <div class="item">
            <div class="title">
              {{ item.label }} <span class="num">{{ item.value }}</span>
            </div>
            <div class="line" :style="item.style" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getColorByStatus, getUndertintColorByStatus } from '../../util'
export default {
  data () {
    return {
      zhengchangState: {// 正常状态
        style: 'color:#38C082',
        value: 0
      },
      yichangeState: {// 异常状态
        style: 'color:#7E8698',
        value: 0
      },
      alarmState: {// 告警状态
        style: 'color:#FB5555',
        value: 0
      },
      linkSize: {// 链路大小
        style: 'color:#666666',
        value: 0
      },
      alarmStateData: [], // 告警状态集合
      linkSizeData: [] // 链路大小集合
    }
  },
  computed: {

  },
  watch: {
  },
  created () {
  },
  mounted () {

  },
  methods: {
    getNodeStateStyle (value) {
      let color = getColorByStatus(value)
      let style = `background:${color} ;`
      return style
    },
    refreshData (topoData) {
      if (!topoData.details || (topoData.details && !topoData.details.networkTopoNumberVO)) {
        return
      }
      this.runStateData = []
      this.alarmStateData = []
      this.linkSizeData = []
      if (topoData.details.networkTopoNumberVO.mppsData && topoData.details.networkTopoNumberVO.mppsData.data) {
        let mppsData = topoData.details.networkTopoNumberVO.mppsData.data
        let allCount = 0
        mppsData.forEach((item) => {
          let height = ''
          switch (item.key) {
            case 1:// 万兆以上
              height = '8px'
              break
            case 2:// 万兆
              height = '6px'
              break
            case 3:// 千兆
              height = '4px'
              break
            case 4:// 千兆以下
              height = '2px'
              break
          }
          let aa = {
            key: item.key,
            style: 'height:' + height,
            label: item.label,
            value: item.value
          }
          allCount = allCount + parseInt(item.value)
          this.linkSizeData.push(aa)
        })
        this.linkSize.value = allCount
      }
      if (topoData.details.networkTopoNumberVO.stateData && topoData.details.networkTopoNumberVO.stateData.data) {
        let stateData = topoData.details.networkTopoNumberVO.stateData.data
        let allCount = 0
        stateData.forEach((item) => {
          let color = getColorByStatus(item.key)
          let undertintColor = getUndertintColorByStatus(item.key)
          let aa = {
            key: item.key,
            style: `color: ${color};border: solid 1px ${color};background:${undertintColor}`,
            label: item.label,
            value: item.value

          }
          allCount = allCount + parseInt(item.value)
          this.alarmStateData.push(aa)
        })
        this.alarmState.value = allCount
      }
      if (topoData.details.networkTopoNumberVO.linkData && topoData.details.networkTopoNumberVO.linkData.data) {
        let linkData = topoData.details.networkTopoNumberVO.linkData.data
        linkData.forEach((item) => {
          // eslint-disable-next-line no-unused-vars
          let color = ''
          switch (item.key) {
            case -1:// 失效
              color = '#7E8698'
              this.yichangeState.value = item.value && item.value !== '' ? item.value : 0
              break
            case 0:// 正常
              color = '#38C082'
              this.zhengchangState.value = item.value && item.value !== '' ? item.value : 0
              break
          }
          // let aa = {
          //   style: 'color:' + color,
          //   label: item.label,
          //   value: item.value
          // }
        })
      }
    }

  }
}
</script>

<style lang="scss" scoped>
.legendpanel{
  width: 150px;
  padding: 15px;
  min-width: 150px;
  overflow-y:auto;
}
.legendpanel-scrollbar{

}
.legendItemOut{
  display: flex;
  justify-content: center;
  flex-direction: column;
  border-radius: 5px;
  border:solid 1px #e6e6e6;
  padding: 5px;
  margin-bottom: 15px;
  background: #ffffff;
  padding: 10px;
  .name{
    font-size: 14px;
    font-weight: 600;
    color:#666666;
    position: relative;
    .count{
      position: absolute;
      right: 0px;
    }
  }
  .node_state{
    width:16px;
    height:16px;
    border-radius: 8px;
    display: inline-block;
    margin-left: 5px;
    background: #4b6eef;
    vertical-align: bottom;
  }
  .line_state{
    width: 40px;
    height: 5px;
    display: inline-block;
    margin-left: 5px;
    background: #4b6eef;
    vertical-align: middle;
  }
}
.alarmStateList{
  display: flex;
  justify-content: center;
  flex-direction: column;
  .item{
    display: flex;
    align-items: center;
    flex: 1;
    border-radius: 2px;
    margin-top: 10px;
    position: relative;
    border: solid 1px #ccc;
    background: #ffffff;
    border-radius: 15px;
    line-height: 30px;
    padding: 0px 10px;
    .num{
      margin:0px 10px;
      position: absolute;
      right: 0;
      }
  }
}
.linkSizeList{
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding-bottom: 5px;
  .item{
    display: flex;
    flex: 1;
    margin-top: 15px;
    position: relative;
    flex-direction: column;
    color:#999999;
    .title{
      position: relative;
      margin-bottom: 8px;
      .num{
        position: absolute;
        right: 0;
        }
    }
    .line{
    width: 100%;
    background: #4b6eef;
    }

  }
}
</style>
