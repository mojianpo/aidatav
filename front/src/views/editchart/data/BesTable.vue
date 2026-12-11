<template>
  <div class="bestablewrap"
       :style="style">
    <table class="bestable"
           style="table-layout: fixed;"
           :id="tableId">
      <thead :style="theadStyle">
        <tr>
          <th v-for="column in colConfigs"
              :title="column.label"
              width="120"
              :key="column.name"
              :style="thtdStyle">
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in data"
            :key="index"
            :style="tbodyStyle(colConfigs, item, index)">
          <td v-for="field in colConfigs"
              width="120"
              :key="field.name"
              :style="thtdStyle">
            <span :title="getObjectValue(item, field, '')">{{ getObjectValue(item, field, "") }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  props: ['colConfigs', 'data', 'height', 'maxHeight', 'borderColor', 'width', 'tableId', 'theadStyle', 'tablerow'],
  computed: {
    tbodyStyle () {
      return function (colConfigs, item, index) {
        let style = {}
        if (this.tablerow) {
          let kaoherowset = this.tablerow
          let dd = []
          try {
            if (kaoherowset) {
              dd = JSON.parse(kaoherowset)
            }
          } catch (e) { }
          if (dd) {
            for (let d of dd) {
              let dv = d.value || ''
              let field = ''
              if (dv.indexOf('>') > 0) {
                field = dv.substring(0, dv.indexOf('>'))
              } else if (dv.indexOf('<') > 0) {
                field = dv.substring(0, dv.indexOf('<'))
              } else if (dv.indexOf('=') > 0) {
                field = dv.substring(0, dv.indexOf('='))
              }
              let color = d.color
              if (dv.indexOf('return ') === -1) {
                dv = 'return ' + dv
              }
              let func = null
              try {
                // eslint-disable-next-line no-new-func
                func = new Function(field, dv)
                let v = func(parseFloat(item[field]) || 0)
                if (v) {
                  style['background-color'] = color
                }
              } catch (e) { 
                // console.log(e)
               }
            }
          }
        }
        return style
      }
    },
    style: function () {
      let style = {}
      let width = this.width
      if (!width) {
        width = '100%'
      }
      style['width'] = width
      if (this.height) {
        style['height'] = this.height + 'px'
      }
      if (this.maxHeight) {
        style['max-height'] = this.maxHeight + 'px'
      }
      let borderColor = this.borderColor
      if (!borderColor) {
        borderColor = '#ddd'
      }
      style['border'] = '1px solid ' + borderColor
      return style
    },
    thtdStyle: function () {
      let style = {}
      let borderColor = this.borderColor
      if (!borderColor) {
        borderColor = '#ddd'
      }

      style['border-bottom'] = '1px solid ' + borderColor
      style['border-right'] = '1px solid ' + borderColor
      return style
    }
  },
  methods: {
    getObjectValue: function (object, field, defaultValue) {
      let path = field.prop
      defaultValue = typeof defaultValue === 'undefined' ? '' : defaultValue
      let v = object[path]
      if (v === null || v === undefined) {
        v = defaultValue
      }
      if (v && typeof v === 'object') {
        v = JSON.stringify(v)
      }
      return v
    }
  }
}
</script>
<style lang="scss" scoped>
.bestablewrap {
  overflow: auto;
  user-select: none;
  .bestable {
    width: 100%;
    border-spacing: 0;
    margin: 0;
    padding: 0;
    tbody {
      margin: 0;
      padding: 0;
    }
    thead {
      margin: 0;
      padding: 0;
      background: #f1f3f5;
      th {
        font-weight: 600;
      }
    }
    th,
    td {
      padding: 5px 10px;
      font-size: 12px;
      white-space: nowrap;
      height: 33px;
      line-height: 33px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      &:hover {
        background-color: #eaf7eb !important;
        color: #333 !important;
      }
    }
  }
}
</style>
