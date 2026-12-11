<template>
  <div style="height: 100%;display: flex;vertical-align: middle;justify-content: flex-end;">
    <span style="flex: 50%;display: flex;vertical-align: middle;font-size: 16px;
color: #333435;align-items: center">
      {{$t('common.dataanalysis')}} <span style="font-size: 14px;margin-left: 20px;">{{chartInfo}}</span>
    </span>
    <span style="margin: 10px 0px 0px 0px;">
<!--      <chart-list :type="dataJson.type"-->
<!--                  :srctype="srctype"-->
<!--                  :d="dataJson.ds.d"-->
<!--                  :c="dataJson.ds.c"-->
<!--                  :m="dataJson.ds.m"-->
<!--                  :colors="dataJson.colors"-->
<!--                  title="charts.chart"-->
<!--                  :btnAble="true" />-->
    </span>
     <span style="margin: 10px 20px 0px 0px;">
     <sharemore :title="$t('common.dataanalysis')"
                         ref="sharemore"
                         selector=".run-chart"
                         ignoreclass=""
                         themeId="white"
                         ></sharemore>
     </span>
  </div>
</template>

<script>
import ChartList from '@/components/ChartList/index.vue'
import bus from '@/utils/bus.js'
import chartSrv from '@/components/ChartList/charts.js'
import sharemore from '../components/sharemore/simple.vue'

export default {
  name: 'Header',
  components: {
    ChartList,
    sharemore
  },
  props: {
    srctype: String,
    dataJson: {
      type: Object,
      default: () => {}
    },
    newChart: Boolean
  },
  data () {
    return {
      currentRunChartIntance: null,
      chartInfo: ''
    }
  },
  watch: {
    dataJson: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () {
    bus.$on('currentRunChartIntance', obj => {
      this.currentRunChartIntance = obj
    })
  },
  mounted () {

  },
  methods: {
    init () {
      let srcitem = chartSrv.paneByType(this.dataJson.type)
      if (srcitem) {
        this.chartInfo = srcitem.title + ' (' + srcitem.desc + ')'
      }
    },
    setIntance (instance) {
      if (this.$refs.sharemore && this.$refs.sharemore.setIntance) {
        this.$refs.sharemore.setIntance(instance)
      }
    }
  },
  beforeDestroy () {
    bus.$off('currentRunChartIntance')
  },
  computed: {}
}
</script>
