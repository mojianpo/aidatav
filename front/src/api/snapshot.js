// 打印 / 快照：纯前端直接打印截图，无服务端存档。
import printJS from 'print-js'

export function _printSnapshot(param) {
  if (param && param.content) {
    printJS({
      printable: param.content,
      type: 'image',
      imageStyle: 'width:100%',
    })
  }
  return Promise.resolve({})
}

export function _saveSnapshot() {
  return Promise.resolve({})
}
