import * as XLSX from 'xlsx'
/* eslint-disable */

function s2ab(s) {
  // 字符串转字符流
  var buf = new ArrayBuffer(s.length)
  var view = new Uint8Array(buf)
  for (var i = 0; i !== s.length; ++i) {
    view[i] = s.charCodeAt(i) & 0xff
  }
  return buf
}
function getCharCol(n) {
  // 将指定的自然数转换为26进制表示。映射关系：[0-25] -> [A-Z]。
  let s = ''
  let m = 0
  while (n > 0) {
    m = (n % 26) + 1
    s = String.fromCharCode(m + 64) + s
    n = (n - m) / 26
  }
  return s
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') {
    return ''
  }
  if (v && typeof v === 'object') {
    v = JSON.stringify(v)
  }
  return v
}

export function exportXls(jsons, filename) {
  let type = 'xlsx'
  let SheetNames = []
  let Sheets = {}
  let index = 0
  for (let one of jsons) {
    index++
    let title = one.title || ''
    if (!title) {
      title = 'data_' + index
    } else {
      title = title + ''
      title = title.replace(/\\/g, '')
      title = title.replace(/\?/g, '')
      title = title.replace(/\*/g, '')
      title = title.replace(/\[/g, '')
      title = title.replace(/\]/g, '')
      title = title.replace(/\//g, '')
      title = title.replace(/\(/g, '')
      title = title.replace(/\)/g, '')
      title = 'data_' + title
    }
    let json = JSON.parse(JSON.stringify(one.rows || []))
    let keyMap = []
    let keyrow = {}
    for (let row of json) {
      for (let cc in row) {
        if (keyMap.indexOf(cc) === -1) {
          keyMap.push(cc)
          keyrow[cc] = cc
        }
      }
    }

    json.splice(0, 0, keyrow)

    let tmpdata = []
    json
      .map((v, i) =>
        keyMap.map((k, j) =>
          Object.assign(
            {},
            {
              v: v[k] === null || v[k] === undefined ? '' : v[k],
              position:
                (j > 25 ? getCharCol(j) : String.fromCharCode(65 + j)) +
                (i + 1),
            }
          )
        )
      )
      .reduce((prev, next) => prev.concat(next))
      .forEach(function (v) {
        tmpdata[v.position] = {
          v: v.v,
        }
      })
    let outputPos = Object.keys(tmpdata) // 设置区域,比如表格从A1到D10
    SheetNames.push(title)
    Sheets[title] = Object.assign(
      {},
      tmpdata, // 内容
      {
        '!ref': outputPos[0] + ':' + outputPos[outputPos.length - 1], // 设置填充区域
      }
    )
  }
  // console.log('SheetNames', SheetNames)
  // console.log('Sheets', Sheets)
  let tmpWB = {
    SheetNames: SheetNames,
    Sheets: Sheets,
  }

  let tmpDown = new Blob(
    [
      s2ab(
        XLSX.write(
          tmpWB,
          {
            bookType: type === undefined ? 'xlsx' : type,
            bookSST: false,
            type: 'binary',
          } // 这里的数据是用来定义导出的格式类型
        )
      ),
    ],
    {
      type: '',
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
}
