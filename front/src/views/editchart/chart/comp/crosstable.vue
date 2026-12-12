<template>
  <div style="width: 100%; height: 100%">
    <div class="crosstable-chart" :ref="ref"></div>
  </div>
</template>

<script>
import { numberGolbalFormat } from '@/utils/index.js'
import i18n from '@/lang'
import autoResize from '@/mixin/autoResize'

let vtablePromise = null

// vtable 的 es 包 webpack4 解析不了（子路径导出 + 新语法），构建时已拷贝到 public/，这里按需加载
function loadVTable () {
  if (window.VTable) {
    return Promise.resolve(window.VTable)
  }
  if (!vtablePromise) {
    vtablePromise = new Promise((resolve, reject) => {
      let script = document.createElement('script')
      script.src = './vtable.min.js'
      script.onload = () => {
        if (window.VTable) {
          resolve(window.VTable)
        } else {
          vtablePromise = null
          reject(new Error('vtable.min.js 未暴露 window.VTable'))
        }
      }
      script.onerror = (e) => {
        vtablePromise = null
        reject(e)
      }
      document.head.appendChild(script)
    })
  }
  return vtablePromise
}

// 自定义JSON覆盖：对象递归合并，数组和基本类型直接替换
function mergeCustom (option, custom) {
  Object.keys(custom || {}).forEach((key) => {
    let sv = custom[key]
    if (
      sv &&
      typeof sv === 'object' &&
      !Array.isArray(sv) &&
      option[key] &&
      typeof option[key] === 'object' &&
      !Array.isArray(option[key])
    ) {
      mergeCustom(option[key], sv)
    } else {
      option[key] = sv
    }
  })
}

export default {
  name: 'crosstableChart',
  mixins: [autoResize],
  methods: {
    buildOption (VTable, dataParam) {
      let config = dataParam.config || {}
      let formatterNum = config.formatterNum
      let rows = (dataParam.rows || []).map((f) => ({
        dimensionKey: f.fieldName,
        title: f.aliasName || f.fieldName
      }))
      let columns = (dataParam.cols || []).map((f) => ({
        dimensionKey: f.fieldName,
        title: f.aliasName || f.fieldName
      }))
      let indicators = (dataParam.vals || []).map((f) => {
        let indicator = {
          indicatorKey: f.fieldName,
          title: f.aliasName || f.fieldName
        }
        if (formatterNum) {
          indicator.format = (value) => numberGolbalFormat(formatterNum, value)
        }
        return indicator
      })
      let option = {
        rows: rows,
        columns: columns,
        indicators: indicators,
        records: dataParam.srcdata || [],
        widthMode: config.widthMode || 'adaptive'
      }
      if (config.rowHeight > 0) {
        option.defaultRowHeight = config.rowHeight
      }
      let theme = dataParam.themeId === 'blue' ? VTable.themes.DARK : VTable.themes.BRIGHT
      if (config.headerBGC) {
        theme = theme.extends({ headerStyle: { bgColor: config.headerBGC } })
      }
      option.theme = theme
      let totals = {}
      if (config.statisticalC) {
        totals.row = {
          showGrandTotals: true,
          showSubTotals: false,
          grandTotalLabel: i18n.t('charts.attrs.sumcalc')
        }
      }
      if (config.statisticalL) {
        totals.column = {
          showGrandTotals: true,
          showSubTotals: false,
          grandTotalLabel: i18n.t('charts.attrs.sumcalc')
        }
      }
      if (totals.row || totals.column) {
        option.dataConfig = { totals: totals }
      }
      if (config.customJson) {
        try {
          mergeCustom(option, JSON.parse(config.customJson))
        } catch (e) {
          console.error('crosstable customJson', e)
        }
      }
      return option
    },
    renderTable (VTable, dataParam) {
      if (this._isDestroyed) {
        return
      }
      let option = this.buildOption(VTable, dataParam)
      try {
        if (this.tableInstance) {
          this.tableInstance.updateOption(option)
          return
        }
        let dom = this.$refs[this.ref]
        if (!dom) {
          return
        }
        this.tableInstance = new VTable.PivotTable(dom, option)
      } catch (e) {
        console.error('crosstable render', e)
      }
    },
    loadChart (dataParam) {
      if (!dataParam) {
        return
      }
      this.dataParam = dataParam
      loadVTable()
        .then((VTable) => {
          this.renderTable(VTable, dataParam)
        })
        .catch((e) => {
          console.error('crosstable vtable load', e)
        })
    },
    onResize () {
      this.resizeWin()
    },
    resizeWin () {
      if (this.tableInstance) {
        this.tableInstance.resize()
      }
    }
  },
  beforeDestroy () {
    if (this.tableInstance) {
      this.tableInstance.release()
      this.tableInstance = null
    }
  },
  data: function () {
    return {
      ref: 'crosstable',
      dataParam: null,
      tableInstance: null
    }
  }
}
</script>

<style lang="scss" scoped>
.crosstable-chart {
  width: 100%;
  height: 100%;
}
</style>
