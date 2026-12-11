import chartSrv from '@/components/ChartList/charts.js'

export default function getFieldNames (dataJson) {
  let m = dataJson.ds.m
  if (dataJson.type === 'barLineCombine' && m.length >= 2) {
    let attrs = dataJson.attrs || []
    let obj = chartSrv.mergeAttrs(dataJson.type, attrs)
    let showstyle = obj.showStyle
    let newm = []
    if (showstyle === 'bar-line') {
      newm.push(m[0])
    } else {
      newm.push(m[1])
    }
    m = newm
  }
  return m
}
