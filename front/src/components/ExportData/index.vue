<template>
<el-button @click="exportExcel" size="small" class="iconfont bes-daochu" style="font-size: 14px;">{{$t("common.export")}}</el-button>
</template>

<script>
import * as XLSX from 'xlsx'
import { Message } from 'element-ui'
import i18n from '@/lang'

export default {
  name: 'ExportData',
  props: {
    opt: {
      type: Object,
      default: function () {
        return {
          objId: '',
          filename: 'export'
        }
      }
    }
  },
  data () {
    return {
      exportXlsxLoading: false
    }
  },
  mounted () {},
  beforeDestroy () {},
  computed: {
    showXlsx () {
      return (this.opt.showExcel || true) === true
    }
  },
  methods: {
    exportExcel () {
      if (this.exportXlsxLoading) {
        return
      }
      this.exportXlsxLoading = true
      let objId = this.opt.objId
      let filename =
        (this.opt.filename || 'export') + new Date().getTime() + '.xlsx'
      let json = this.parseDataFromDom(objId)
      let flag = true
      if (json.length === 0) {
        flag = false
      } else if (JSON.stringify(json[0]) === '{}') {
        flag = false
      }
      if (!flag) {
        let msg = i18n.t('action.nodata')
        Message({
          message: msg,
          type: 'error',
          duration: 3 * 1000
        })
        this.exportXlsxLoading = false
        return
      }
      this.downloadExl(json, filename)
      this.exportXlsxLoading = false
    },
    parseDataFromDom: function (objId) {
      let json = [{}]
      let domRoot = document.getElementById(objId)
      if (domRoot.tagName.toLowerCase() === 'table') {
        let { headers, datas } = this.parseStandTable(domRoot)
        for (let k of headers) {
          json[0][k] = k
        }
        json = json.concat(datas)
      } else {
        let { headers, datas } = this.parseElTable(domRoot)
        for (let k of headers) {
          json[0][k] = k
        }
        json = json.concat(datas)
      }
      return json
    },
    parseElTable: function (root) {
      let headers = []
      let datas = []
      let index = 0
      let tables = root.querySelectorAll('table')
      if (tables && tables.length > 1) {
        // fill headers
        let rows = tables[0].querySelectorAll('tr')
        if (rows && rows.length > 0) {
          let columns = rows[0].querySelectorAll('th')
          for (let C = 0; C < columns.length; ++C) {
            let cell = columns[C]
            let cellValue = cell.innerText
            if (cellValue !== '' && cellValue === +cellValue) {
              cellValue = +cellValue
            }
            if (C === 0 && cellValue === '') {
              // ignore
              index = 1
            } else {
              headers.push(cellValue)
            }
          }
        }
        // fil datas
        rows = tables[1].querySelectorAll('tr')
        if (rows && rows.length > 0) {
          for (let i = 0; i < rows.length; i++) {
            let columns = rows[i].querySelectorAll('td')
            let one = {}
            for (let C = index; C < columns.length; ++C) {
              let cell = columns[C]
              let cellValue = cell.innerText
              if (cellValue !== '' && cellValue === +cellValue) {
                cellValue = +cellValue
              }
              let btns = cell.querySelectorAll('.el-button')
              if (btns && btns.length > 0) {
                cellValue = ''
                btns.forEach(item => {
                  cellValue = cellValue + ' ' + item.innerText
                })
              }
              cellValue = cellValue.trim()
              if (cellValue.length === 0) {
                let imgs = cell.querySelectorAll('img')
                if (imgs && imgs.length > 0) {
                  cellValue = ''
                  imgs.forEach(item => {
                    cellValue = cellValue + ' ' + item.src
                  })
                  cellValue = cellValue.trim()
                }
              }
              one[headers[C - index]] = cellValue
            }
            datas.push(one)
          }
        }
      }
      return { datas: datas, headers: headers }
    },
    parseStandTable: function (table) {
      let headers = []
      let datas = []
      let index = 0
      let rows = table.querySelectorAll('tr')
      if (rows.length > 0) {
        for (let i = 0; i < rows.length; i++) {
          let columns = null
          if (i === 0) {
            columns = rows[i].querySelectorAll('th')
            for (let C = 0; C < columns.length; ++C) {
              let cell = columns[C]
              let cellValue = cell.innerText
              if (cellValue !== '' && cellValue === +cellValue) {
                cellValue = +cellValue
              }
              if (C === 0 && cellValue === '') {
                // ignore
                index = 1
              } else {
                headers.push(cellValue)
              }
            }
          } else {
            let one = {}
            columns = rows[i].querySelectorAll('td')
            for (let C = index; C < columns.length; ++C) {
              let cell = columns[C]
              let cellValue = cell.innerText
              if (cellValue !== '' && cellValue === +cellValue) {
                cellValue = +cellValue
              }
              let btns = cell.querySelectorAll('.el-button')
              if (btns && btns.length > 0) {
                cellValue = ''
                btns.forEach(item => {
                  cellValue = cellValue + ' ' + item.innerText
                })
              }
              cellValue = cellValue.trim()
              if (cellValue.length === 0) {
                let imgs = cell.querySelectorAll('img')
                if (imgs && imgs.length > 0) {
                  cellValue = ''
                  imgs.forEach(item => {
                    cellValue = cellValue + ' ' + item.src
                  })
                  cellValue = cellValue.trim()
                }
              }
              one[headers[C - index]] = cellValue
            }
            datas.push(one)
          }
        }
      }
      return { datas: datas, headers: headers }
    },
    downloadExl: function (json, filename) {
      let keyMap = []
      let type = 'xlsx'
      for (let row of json) {
        for (let k in row) {
          if (keyMap.indexOf(k) === -1) {
            keyMap.push(k)
          }
        }
      }
      let tmpdata = []
      json
        .map((v, i) =>
          keyMap.map((k, j) =>
            Object.assign(
              {},
              {
                v: (v[k] === null || v[k] === undefined) ? '' : v[k],
                position:
                  (j > 25 ? this.getCharCol(j) : String.fromCharCode(65 + j)) +
                  (i + 1)
              }
            )
          )
        )
        .reduce((prev, next) => prev.concat(next))
        .forEach(function (v) {
          tmpdata[v.position] = {
            v: v.v
          }
        })
      let outputPos = Object.keys(tmpdata) // 设置区域,比如表格从A1到D10

      let tmpWB = {
        SheetNames: ['mySheet'], // 保存的表标题
        Sheets: {
          mySheet: Object.assign(
            {},
            tmpdata, // 内容
            {
              '!ref': outputPos[0] + ':' + outputPos[outputPos.length - 1] // 设置填充区域
            }
          )
        }
      }
      let tmpDown = new Blob(
        [
          this.s2ab(
            XLSX.write(
              tmpWB,
              {
                bookType: type === undefined ? 'xlsx' : type,
                bookSST: false,
                type: 'binary'
              } // 这里的数据是用来定义导出的格式类型
            )
          )
        ],
        {
          type: ''
        }
      )
      var dataUrl = URL.createObjectURL(tmpDown)
      let saveLink = document.createElement('a')
      saveLink.setAttribute('class', 'hide')
      saveLink.setAttribute('download', filename)
      saveLink.href = dataUrl
      saveLink.download = filename
      let event = document.createEvent('MouseEvents')
      event.initMouseEvent(
        'click',
        true,
        false,
        window,
        0,
        0,
        0,
        0,
        0,
        false,
        false,
        false,
        false,
        0,
        null
      )
      saveLink.dispatchEvent(event)
      setTimeout(function () {
        URL.revokeObjectURL(dataUrl)
      }, 100)
    },
    s2ab: function (s) {
      // 字符串转字符流
      var buf = new ArrayBuffer(s.length)
      var view = new Uint8Array(buf)
      for (var i = 0; i !== s.length; ++i) {
        view[i] = s.charCodeAt(i) & 0xff
      }
      return buf
    },
    getCharCol: function (n) {
      // 将指定的自然数转换为26进制表示。映射关系：[0-25] -> [A-Z]。
      let s = ''
      let m = 0
      while (n > 0) {
        m = (n % 26) + 1
        s = String.fromCharCode(m + 64) + s
        n = (n - m) / 26
      }
      return s
    },
    fixdata: function (data) {
      // 文件流转BinaryString
      var o = ''
      var l = 0
      var w = 10240
      for (; l < data.byteLength / w; ++l) {
        o += String.fromCharCode.apply(
          null,
          new Uint8Array(data.slice(l * w, l * w + w))
        )
      }
      o += String.fromCharCode.apply(null, new Uint8Array(data.slice(l * w)))
      return o
    }
  }
}
</script>
