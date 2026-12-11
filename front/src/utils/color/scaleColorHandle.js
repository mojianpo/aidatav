import chartSrv from '@/components/ChartList/charts.js'

export default function scaleColorHandle (datajson, colorarr) {
  if (datajson) {
    let attrs = datajson.attrs || []
    let obj = chartSrv.mergeAttrs(datajson.type, attrs)
    if (datajson.type === 'number') {
      colorarr.fill(obj['color'])
    } else if (datajson.type === 'kpi') {
      colorarr.fill(obj['valuecolor'])
    } else if (datajson.type === 'reel') {
      colorarr.fill(obj['downText.color'])
    } else if (datajson.type === 'vpi') {
      colorarr.fill(obj['valuecolor'])
    } else if (datajson.type === 'table') {

    }
  }
}
