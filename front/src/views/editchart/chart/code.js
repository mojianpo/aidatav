export default {
  converter: function (json, srcdata, param) {
    let result = {}
    result.srcdata = srcdata
    result.dataJson = json

    result.init = () => {}
    result.disposeDom = () => {}
    result.json = json
    return result
  }
}
