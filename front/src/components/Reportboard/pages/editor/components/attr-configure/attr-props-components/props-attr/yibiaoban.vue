<template>
  <chartlist icon="bes-tianjiatubiao"></chartlist>
</template>

<script>
import chartlist from './panellist'
import bus from '@/utils/bus.js'
export default {
  name: 'attr-qk-yibiaoban',
  props: {
    yibiaoban: Object
  },
  components: {
    chartlist
  },
  data () {
    return {
      tempValue: ''
    }
  },
  created () {
    bus.$on('reportpageaddwidget', (data) => {
      // 仪表板
      // compId: "c9d4fae320d54ab78f2e5e77c1e515aa"
      // compType: 1
      // content: "[{\"content\":{\"autorr\":false,\"titleshadow\":\
      // jsfragment: "{\"config\":{\"ceilHeight\":30,\"videoUrl\":\"\",\"iframeUrl\":\"\",\"bgColor\":\"\",\"bgVideoUrl\":\"\",\"authAble\":false,\"dyGray\":false},\"bg\":\"bg1.png\"}"
      // projectId: "8fb243c6742a4a1a8af696fc299e679c"
      // themeId: "blue"

      // 组件
      // compId: "905f83513c4a41ddaccaa965b950b42f"
      // compType: 0
      // content: "{\"autorr\":false,\"titleshadow\":\"\",\"titlebg\":\"\",\"themeId\":\"white\",\"title\":\"\",\"type\":\"pie\",\"colors\":[],\"ds\":{\"dd\":[],\"fieldMap\":\"{}\",\"beforeRequestJs\":\"\",\"c\":[],\"d\":[{\"fieldName\":\"编辑时间\",\"dataid\":\"0b2061a1fa5a4dab802424f6716d493c\",\"sortTime\":0,\"format\":\"YMDHM\",\"sort\":0,\"type\":\"date\"}],\"addFields\":[],\"forbidDateDisable\":false,\"filters\":[],\"requestParam\":\"{}\",\"m\":[{\"polyModel\":\"总和\",\"fieldName\":\"值\",\"dataid\":\"0b2061a1fa5a4dab802424f6716d493c\",\"sortTime\":0,\"sort\":0,\"type\":\"string\"}],\"autoPolyModel\":\"\",\"dsdata\":\"\",\"autom\":false,\"dataid\":\"0b2061a1fa5a4dab802424f6716d493c\",\"autoc\":false,\"srcdata\":[],\"sortFields\":\"[]\"},\"titleLeft\":0,\"titleFontColor\":\"\",\"transform\":\"\",\"borderName\":\"borderBoxNone\",\"bgColor\":\"\",\"titleTop\":0,\"titleFontSize\":0,\"extra\":{\"cf\":[{\"color\":\"#409fff\",\"disableAdd\":false,\"conf\":[{\"op\":\"等于\",\"fieldName\":{},\"disableAdd\":false,\"value\":0,\"disableDelete\":true}],\"disableDelete\":true}]},\"intervalResfreshTime\":\"\",\"id\":\"905f83513c4a41ddaccaa965b950b42f\",\"titlefontweight\":0,\"padding\":\"\",\"borderImage\":\"\",\"titleBorderEndColor\":\"\",\"borderShadow\":\"\",\"version\":1,\"attrs\":[{\"value\":false,\"key\":\"showLegend\"},{\"value\":\"right\",\"key\":\"xlegend\"},{\"value\":true,\"key\":\"showTooltip\"},{\"value\":false,\"key\":\"showLabel\"},{\"value\":\"heng\",\"key\":\"labeldirection\"},{\"value\":\"return {}\",\"key\":\"customOption\"},{\"value\":false,\"key\":\"formatterNum\"},{\"value\":\"\",\"key\":\"initJs\"},{\"value\":false,\"key\":\"nodataAble\"},{\"value\":10,\"key\":\"innerRadius\"},{\"value\":50,\"key\":\"outerRadius\"},{\"value\":false,\"key\":\"drillable\"},{\"value\":[],\"key\":\"drillfields\"},{\"value\":false,\"key\":\"jumpable\"},{\"value\":[],\"key\":\"jumpConfigs\"},{\"value\":false,\"key\":\"linkageable\"},{\"value\":[],\"key\":\"linkageConfigs\"},{\"value\":\"\",\"key\":\"emitKey\"},{\"value\":\"\",\"key\":\"interactionClickJs\"}],\"titleName\":\"titleBoxNone\",\"borderRadius\":0,\"titleRight\":0,\"autorrinterval\":5,\"dashboardId\":\"5c166b7c8c064be6bbdc2f681b9ad6b7\",\"titleBorderStartColor\":\"\",\"bgVideoUrl\":\"\",\"animateOption\":{\"functionJs\":\"\",\"entryTime\":2,\"animateName\":\"animateName\",\"delayTime\":0,\"isLoop\":false,\"inAnimate\":\"\",\"repetition\":0}}"
      // jsfragment: ""
      // projectId: ""
      // themeId: "white"
      this.$emit('update:yibiaoban', data)
    })
  },
  mounted () {
    this.tempValue = this.url
  },
  watch: {
    // url (val) {
    //   this.tempValue = val
    // },
  },
  methods: {}
}
</script>
