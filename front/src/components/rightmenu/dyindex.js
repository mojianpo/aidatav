import chartSrv from '@/components/ChartList/charts.js'
export default function rightmenu (context, instance, json) {
  let ins = instance.$refs['ec']
  if (!ins) {
    return
  }
  ins.oncontextmenu = function () {
    return false
  }
  let panel = chartSrv.paneByType(context.dataParam.type)
  if (panel) {
    let compName = panel.componentType
    if (compName === 'dycarouselChart') {
      setTimeout(() => {
        if (!ins || !ins.myChart) {
          return
        }
        ins.myChart.off('click')
        ins.myChart.on('click', function (params) {
          let name = params.name
          let value = params.value
          let data = params.data
          if (!data) { return }
          let pos = { x: params.event.offsetX + 10, y: params.event.offsetY }
          if (name === '' && value === '') {
            return
          }
          context.rightMenu(name, value, pos, data)
        })
      }, 10)
    } else {
      setTimeout(() => {
        if (!ins || !ins.myChart) {
          return
        }
        ins.myChart.off('click')
        let type = ''
        let title = ''
        let option = ins.myChart.getOption() || {}
        if (option && option.title) {
          title = option.title.text || ''
        }
        if (option && option.series && option.series.length > 0) {
          type = option.series[0].type || ''
        }
        ins.myChart.on('click', function (params) {
          let name = title
          let value = params.name
          let data = params.data
          if (!data) { return }
          for (let key in data) {
            if (value === data[key]) {
              name = key
              break
            }
          }

          if (type === 'sunburst') {
            name = params.data.key
          } else if (type === 'scatter') {
            name = params.data[params.data.length - 1][0]
            value = params.data[params.data.length - 2][0]
          } else if (type === 'duibitiao') {
            for (let key in data) {
              let v = data[key]
              if (typeof v === 'number') {
                data[key] = Math.abs(v)
              }
            }
          } else if (type === 'treemap') {
            if (params.data) {
              name = params.data['key']
            }
          }

          let pos = { x: params.event.offsetX + 10, y: params.event.offsetY }
          if (name === '' && value === '') {
            return
          }
          context.rightMenu(name, value, pos, data)
        })
      }, 10)
    }
  }
}
