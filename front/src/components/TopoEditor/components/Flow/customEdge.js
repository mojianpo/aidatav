/* eslint-disable camelcase */
/* eslint-disable no-unused-vars */
import G6 from '@antv/g6'
import { uniqueId } from 'lodash'
import { getQuadraticPath } from '../../util'

const MIN_ARROW_SIZE = 3

const customEdge = {
  init () {
    const dashArray = [
      [0, 1],
      [0, 2],
      [1, 2],
      [0, 1, 1, 2],
      [0, 2, 1, 2],
      [1, 2, 1, 2],
      [2, 2, 1, 2],
      [3, 2, 1, 2],
      [4, 2, 1, 2]
    ]

    const lineDash = [4, 2, 1, 2]
    const interval = 9
    let selectedColor = '#ffff00'
    const lineAppendWidth = 20
    const customEdgeOption = {
      draw (cfg, group) {
        let isWhite = cfg.extraData.themeId === 'white'
        let sourceNode, targetNode, start, end
        if (typeof (cfg.source) === 'string') {
          cfg.source = cfg.sourceNode
        }
        if (typeof (cfg.target) === 'string') {
          cfg.target = cfg.targetNode
        }
        if (!cfg.start) {
          // 根据节点的size进行调整
          cfg.start = {
            x: 0,
            y: 0
          }
        }
        if (!cfg.end) {
          cfg.end = {
            x: 0,
            y: 0
          }
        }
        if (!cfg.source.x) {
          sourceNode = cfg.source.getModel()
          start = { x: sourceNode.x + cfg.start.x, y: sourceNode.y + cfg.start.y }
        } else {
          start = cfg.source
        }

        if (!cfg.target.x) {
          targetNode = cfg.target.getModel()
          end = { x: targetNode.x + cfg.end.x, y: targetNode.y + cfg.end.y }
        } else {
          end = cfg.target
        }
        // startPoint是边两端与起始节点的交点
        const startPoint = cfg.startPoint
        // endPoint是边两端与结束节点的交点
        const endPoint = cfg.endPoint
        // 获取弧度路径，多条连线对称显示
        let tmpCfg = Object.assign({}, cfg)
        tmpCfg.start = start
        tmpCfg.end = end
        let realPath
        if (tmpCfg.maxEdgeSize > 1) {
          realPath = getQuadraticPath(tmpCfg)
        } else {
          realPath = [
            ['M', startPoint.x, startPoint.y + 20],
            ['L', endPoint.x, endPoint.y + 20]
          ]
        }
        // 边的颜色
        let cfg_color = isWhite ? '#4b6eef' : '#00ffff'
        let componentLineColor = cfg_color + '44'
        if (targetNode && targetNode.comboId === 'A') {
          realPath = [
            ['M', startPoint.x, startPoint.y],
            ['L', endPoint.x, endPoint.y]
          ]
          cfg_color = tmpCfg.topoType === 'instance' ? '#4B6EEF' : componentLineColor
        } else {
          realPath = getQuadraticPath(tmpCfg)
        }
        // 边的宽度
        let cfg_lineWidth = cfg.lineWidth

        // 是否显示虚线样式
        let cfg_lineDash = []
        if (cfg.showLineDash) {
          cfg_lineDash = [5, 1, 5, 1]
        }
        // 自定义箭头
        let endArrow = {
          path: 'M 0,0 L 10,5 L 7,0  L 10,-5 Z',
          d: 0,
          fill: cfg_color,
          stroke: cfg_color,
          opacity: 0.5
        }
        // 线的相关属性，最底部的线，用于背景显示
        const keyShape = group.addShape('path', {
          attrs: {
            id: 'edge-' + uniqueId(),
            path: realPath,
            stroke: cfg_color,
            lineAppendWidth: lineAppendWidth,
            lineWidth: cfg_lineWidth,
            opacity: 0.3
            // lineDash: cfg_lineDash
            // endArrow: endArrow
          }
        })
        // 最上面的线，用于动画显示
        let tmp_opacity = 1
        if (cfg.lowLight) {
          tmp_opacity = 0
        }
        group.addShape('path', {
          attrs: {
            id: 'edge2-' + uniqueId(),
            path: realPath,
            stroke: cfg_color,
            lineAppendWidth: lineAppendWidth,
            lineWidth: cfg_lineWidth,
            opacity: tmp_opacity
            // lineDash: cfg_lineDash
          }
        })
        // 是否默认高亮显示
        // let highlight = cfg.highlight
        // if (highlight) {
        //   keyShape.attr({
        //     shadowColor: '#ff9800',
        //     shadowBlur: 10
        //   })
        // }

        return keyShape
      },
      afterDraw (cfg, group) {
        const keyshape = group.get('children')[0]
        const topshape = group.get('children')[1]
        if (cfg.source && cfg.source.getModel().isDoingStart && cfg.target.getModel().isDoingEnd) {
          const length = keyshape.getTotalLength() // G 增加了 totalLength 的接口
          let totalArray = []
          for (var i = 0; i < length; i += interval) {
            totalArray = totalArray.concat(lineDash)
          }
          let index = 0
          keyshape.attr('lineType', 'linkEdge')
          keyshape.animate({
            onFrame () {
              const cfg = {
                lineDash: dashArray[index].concat(totalArray)
              }
              index = (index + 1) % interval
              return cfg
            },
            repeat: true
          }, 3000)
        } else {
          // 拓扑图默认显示效果
          // 设置动画效果
          let index = 0
          let cfg_lineSpeed = cfg.lineSpeed// lineSpeed值越大，表示线的流速越快，默认10个档位
          let shixianWidth = 10// 实线宽度
          let xuxianWidth = 5// 虚线宽度
          let tmp_lineDash = [shixianWidth, xuxianWidth * (10 - cfg_lineSpeed)]
          topshape.animate(
            // ratio:这一帧的比例值范围0-1
            (ratio) => {
              // 每一帧改变线的属性值来显示动画效果
              index++
              if (index > 10000) {
                index = 0
              }
              const attrs = {
                lineDash: tmp_lineDash,
                lineAppendWidth: lineAppendWidth,
                lineDashOffset: -index
                // stroke: 'l(0) 0:#4b6eef 0.2:#00f933 0.5:#ffffff 1:#1890ff '// 渐变效果
              }
              // 返回需要修改的参数集
              return attrs
            },
            {
              repeat: true, // 动画重复
              duration: 1000 * 60 // 一次动画的时长
              // easing: 'easeCubic'
            }
          )
        }
      },
      setState (name, value, item) {
        const group = item.getContainer()
        const childrens = group.get('children')
        let cfg = item.getModel()
        let isWhite = cfg.extraData.themeId === 'white'
        let cfg_color = isWhite ? '#4b6eef' : '#00ffff'
        selectedColor = isWhite ? '#FA8C16' : selectedColor
        // const topshape = childrens[1]
        let targetNode = cfg.targetNode
        if (targetNode && targetNode.comboId === 'A') {
          cfg_color = cfg.topoType === 'instance' ? cfg_color : (cfg_color + '44')
        }
        const keyShape = item.get('keyShape')
        const selectStyles = (isEdit) => {
          keyShape.attr(
            'stroke', selectedColor
          )
        }
        const unSelectStyles = (isEdit) => {
          keyShape.attr('stroke', cfg_color)
        }

        if (name === 'running') {
          let lineType = keyShape.attrs.lineType
          // 根据自定义类型的不同，处理交互效果
          if (lineType === 'linkEdge') {
            if (value) {
              keyShape.attr({
                lineAppendWidth: lineAppendWidth,
                stroke: '#F6BD16'
                // lineWidth: 5
              })
            } else {
              keyShape.attr({
                lineAppendWidth: lineAppendWidth,
                stroke: '#ccc'
                // lineWidth: 1
              })
            }
          } else {
            if (value) {
              selectStyles()
            } else {
              unSelectStyles()
            }
          }
        }

        switch (name) {
          case 'selected':
          case 'hover':
            if (value) {
              selectStyles(true)
            } else {
              unSelectStyles(true)
            }
            break
          case 'hover-view':
            if (value) {
              selectStyles(false)
            } else {
              unSelectStyles(false)
            }
            break
        }
      }
    }

    const linkEdgeOption = {
      draw (cfg, group) {
        if (typeof (cfg.source) === 'string') {
          cfg.source = cfg.sourceNode
        }
        if (typeof (cfg.target) === 'string') {
          cfg.target = cfg.targetNode
        }
        let sourceNode, targetNode, start, end
        if (!cfg.source.x) {
          sourceNode = cfg.source.getModel()
          start = { x: sourceNode.x + cfg.start.x, y: sourceNode.y + cfg.start.y }
        } else {
          start = cfg.source
        }
        if (!cfg.target.x) {
          targetNode = cfg.target.getModel()
          end = { x: targetNode.x + cfg.end.x, y: targetNode.y + cfg.end.y }
        } else {
          end = cfg.target
        }

        let path = []
        path = [
          ['M', start.x, start.y],
          ['L', end.x, end.y]
        ]
        const keyShape = group.addShape('path', {
          attrs: {
            id: 'edge' + uniqueId(),
            path: path,
            lineAppendWidth: lineAppendWidth,
            stroke: '#1890FF',
            strokeOpacity: 0.9,
            lineDash: [5, 5]
          }
        })
        return keyShape
      }
    }

    // G6.registerEdge('customEdge', customEdgeOption, 'quadratic') // 基于默认的线进行扩展，如果不需要，删除这个扩展名称即可
    G6.registerEdge('customEdge', customEdgeOption) // 基于默认的线进行扩展，如果不需要，删除这个扩展名称即可
    G6.registerEdge('linkEdge', linkEdgeOption, 'quadratic')// 基于默认的线进行扩展，如果不需要，删除这个扩展名称即可
  }
}

export default customEdge
