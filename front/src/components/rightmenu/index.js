import chartSrv from '@/components/ChartList/charts.js'

export default function rightmenu (instance, json, only) {
  if (!instance || !instance.dataParam) {
    return
  }
  let panel = chartSrv.paneByType(instance.dataParam.type)
  if (panel) {
    let compName = panel.componentType
    if (compName === 'echartsChart' || compName === 'echartsTabChart') {
      let ins
      if (compName === 'echartsTabChart') {
        ins = instance.$refs['echart']
      } else {
        ins = instance.$refs[instance.ref]
      }

      if (!ins) {
        return
      }
      ins.oncontextmenu = function () {
        return false
      }
      setTimeout(() => {
        if (!ins || !ins.myChart) {
          return
        }
        if (instance.dataParam && instance.dataParam.obj) {
          // 开启了自动功能
          if (instance.dataParam.obj.autoClickEnable) {
            let opt = ins.myChart.getOption()
            let dataset = opt.dataset || []

            if (dataset.length > 0 && dataset[0].source && dataset[0].source.length > 0 && json && json.ds && json.ds.d && json.ds.d.length > 0) {
              const datas = dataset[0].source && dataset[0].source
              if (datas && datas.length > 0) {
                let data = datas[0]
                let pos = { x: 0, y: 0 }
                let name = json.ds.d[0].aliasName || json.ds.d[0].fieldName
                let value = data[name]
                if (!only) {
                  if (ins.myChart.dispatchAction) {
                    ins.myChart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: 0 })
                  }

                  instance.rightMenu(name, value, pos, data)

                  if (instance.dataParam.obj.autoLoop || !instance.dataParam.obj.firstok) {
                    if (instance.$timer) {
                      clearInterval(instance.$timer)
                      instance.$timer = null
                    }
                    instance.$dataIndex = 0
                    instance.$timer = setInterval(() => {
                      if (!ins || !ins.myChart) {
                        return
                      }
                      let nowindex = instance.$dataIndex + 1
                      if (nowindex >= datas.length) {
                        nowindex = 0

                        if (!instance.dataParam.obj.autoLoop) {
                          clearInterval(instance.$timer)
                          instance.$timer = null
                          return
                        }
                      }
                      let data = datas[nowindex]
                      let value = data[name]
                      instance.$dataIndex = nowindex
                      if (ins.myChart.dispatchAction) {
                        ins.myChart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: nowindex })
                      }
                      instance.rightMenu(name, value, pos, data)
                    }, instance.dataParam.obj.autointerval * 1000)
                  }
                }
              }
            } else {
              const datas = opt.srcdata || []
              if (datas && datas.length > 0) {
                let data = datas[0]
                let pos = { x: 0, y: 0 }
                let name = 'name'
                let value = data[name]
                if (!only) {
                  if (ins.myChart.dispatchAction) {
                    ins.myChart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: 0 })
                  }

                  instance.rightMenu(name, value, pos, data)

                  if (instance.dataParam.obj.autoLoop || !instance.dataParam.obj.firstok) {
                    if (instance.$timer) {
                      clearInterval(instance.$timer)
                      instance.$timer = null
                    }
                    instance.$dataIndex = 0
                    instance.$timer = setInterval(() => {
                      if (!ins || !ins.myChart) {
                        return
                      }
                      let nowindex = instance.$dataIndex + 1
                      if (nowindex >= datas.length) {
                        nowindex = 0

                        if (!instance.dataParam.obj.autoLoop) {
                          clearInterval(instance.$timer)
                          instance.$timer = null
                          return
                        }
                      }
                      let data = datas[nowindex]
                      let value = data[name]
                      instance.$dataIndex = nowindex
                      if (ins.myChart.dispatchAction) {
                        ins.myChart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: nowindex })
                      }
                      instance.rightMenu(name, value, pos, data)
                    }, instance.dataParam.obj.autointerval * 1000)
                  }
                }
              }
            }
          }
        }
        ins.myChart.off('click')
        if (instance.dataParam.type === 'line' || instance.dataParam.type === 'heapline' || instance.dataParam.type === 'fenquline') {
          ins.myChart.getZr().off('click')
          ins.myChart.getZr().on('click', function (params) {
            if (params.target && params.target.shape && !(params.target.type === 'ec-polygon' || params.target.type === 'path')) {
              return
            }
            const pointInPixel = [params.offsetX, params.offsetY]
            let pointInGrid = ins.myChart.convertFromPixel({ seriesIndex: 0 }, pointInPixel)
            let xIndex = pointInGrid[0]
            let op = ins.myChart.getOption()
            let data = op.dataset[0].source[xIndex]
            let pos = { x: params.event.offsetX, y: params.event.offsetY }
            let name = ''
            let value = ''
            for (let key in data) {
              let v = data[key]
              if (typeof v === 'string') {
                name = key
                value = v
              }
            }
            if (name === '' && value === '') {
              return
            }
            instance.rightMenu(name, value, pos, data)
          })
        } else {
          ins.myChart.on('click', function (params) {
            let name = ''
            let value = params.name
            let data = params.data
            if (!data) { return }
            for (let key in data) {
              if (value === data[key]) {
                name = key
                break
              }
            }
            if (panel.type === 'duohuan') {
              name = params.seriesName
            } else if (panel.type === 'huanduibi') {
              name = params.seriesName
            } else if (panel.type === 'sunburst') {
              name = params.data.key
            } else if (panel.type === 'scatter') {
              name = params.data[params.data.length - 1][0]
              value = params.data[params.data.length - 2][0]
            } else if (panel.type === 'duibitiao') {
              for (let key in data) {
                let v = data[key]
                if (typeof v === 'number') {
                  data[key] = Math.abs(v)
                }
              }
            } else if (panel.type === 'treemap') {
              if (params.data) {
                name = params.data['key']
              }
            } else if (panel.type === 'tiaoxingduijitu') {
              let dataIndex = params.dataIndex
              data = { data: data, srcitem: instance.dataParam.data[dataIndex].srcitem, seriesName: params.seriesName }
            } else if (panel.type === 'dyEchart' && params.name === '') {
              name = params.seriesName
            }
            if (json.ds.d) {
              json.ds.d.forEach(e => {
                if (e.aliasName === name) {
                  name = e.fieldName
                }
              })
            }
            let pos = { x: params.event.offsetX + 10, y: params.event.offsetY }
            if (name === '' && value === '') {
              return
            }
            instance.rightMenu(name, value, pos, data)
          })
        }
      }, 500)
    }
  }
}
