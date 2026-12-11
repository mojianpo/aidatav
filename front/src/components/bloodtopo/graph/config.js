import G6 from '@antv/g6'
import './fieldNode'
import './edge'
import './tableCombo'
import {
  comboPadding,
  directionEnums,
  tableNodeSize
} from './const'
import initGraphEvent from './event'
import { uniqBy } from 'lodash'
import './layout'
import {
  createCombos,
  createTableNodes,
  createFieldNodes,
  createTableEdges,
  createFieldEdges,
  findAllRelationItem,
  recordNodePosition,
} from './utils'
import './style/style.scss'

export const mixin = {
  data () {
    return {
      drawerVisible: true,
      drawerShow: false,
      isScreenful: false,
      detailType: 'table',
      detailModel: {
        name: '',
        dataSourceName: '',
        databaseSchema: '',
        database: '',
        sourceTableName: '',
        sourceColumnName: '',
        targetTableName: '',
        targetColumnName: '',
        sql: ''
      }
    }
  },
  created () {
    // 非响应式数据，防止数据量对于性能的影响
    this.resetData()
  },
  beforeDestroy () {
    // 重置数据为初始状态
    this.resetData()
  },
  methods: {
    // 初始化实例
    initGraphInstance () {
      const graphDomEle = this.$el.querySelector('#wrapper')
      window.B = new G6.Graph({
        plugins: [new G6.Minimap({ size: [230, 150] })],
        container: graphDomEle,
        width: this.currentWidth,
        height: this.graphHeight,
        groupByTypes: false,
        pixelRatio: 1,
        fitCenter: true,
        minZoom: 0.2,
        zoom: 0.6,
        layout: {
          type: 'inject-dagre',
          comboPadding
        },
        fitViewPadding: 20,
        // 将defaultCombo配置加入，nodeGraph数据中无combo存在，则不渲染combo相关
        // comboGraph数据存在combos，nodes为字段field，并已关联tableId作为comboId，则会渲染
        defaultCombo: {
          type: 'tableCombo',
          size: [tableNodeSize.width, 0],
          padding: comboPadding,
          animate: false,
          mainTableId: this.tableId,
          direction: this.direction, // 标识关系类型类确定node的展示方式 upstream，downstream，all
          hiddenDetail: this.hiddenDetail, // 标识是否可以查看详情，拓扑图不展示cursor:pointer，科技版为true
        },
        defaultEdge: {
          hiddenDetail: this.hiddenDetail, // 标识是否可以查看详情，拓扑图不展示cursor:pointer，科技版为true
          style: {
            lineAppendWidth: 30
          }
        },
        modes: {
          default: [
            'scroll-canvas',
            'drag-canvas',
            'drag-edge',
            {
              type: 'drag-combo',
              onlyChangeComboSize: true // 只允许改变大小，不允许相互嵌套
            }
          ]
        }
      })
      this.G = window.B
      initGraphEvent.call(this)
      this.G.on('afterrender',() => {
        this.G.fitView(0,{onlyOutOfViewPort:true})
      })
    },
    // 使用布局算法获取位置信息
    getLayout () {
      this.nodeGraphData = this.responseData
        .reduce((next, { lineages, tables }, index) => {
            const { nodes, edges } = next
            return {
              nodes: uniqBy(nodes.concat(createTableNodes(tables, index)), 'id'),
              edges: uniqBy(edges.concat(createTableEdges(tables, lineages, index)), 'id')
            }
          },
          this.nodeGraphData
        )
      const baseLayout = new G6.Layout.dagre({
        type: 'dagre',
        rankdir: 'LR',
        nodesep: 80,
        ranksep: 120,
        workEnabled: true
      })
      baseLayout.init(this.nodeGraphData)
      baseLayout.execute()
      recordNodePosition(baseLayout.nodes)
    },
    // 渲染真实拓扑展示
    renderGraph () {
      this.getLayout()
      this.comboGraphData = this.responseData
        .reduce((next, { lineages, tables }, index) => {
            const { nodes, combos, edges } = next
            return {
              nodes: uniqBy(nodes.concat(createFieldNodes(tables, lineages, index)), 'id'),
              combos: uniqBy(combos.concat(createCombos(tables, lineages, index)), 'id'),
              edges: uniqBy(edges.concat(createTableEdges(tables, lineages, index).concat(createFieldEdges(tables, lineages, index))), 'id')
            }
          },
          this.comboGraphData
        )
      const { nodes, combos, edges } = this.comboGraphData
      // 根据每个combo和node，获取其对应的所有关联source和target
      nodes.forEach(node => {
        node.allSourceNode = findAllRelationItem(node.id, directionEnums.UPSTREAM, edges)
        node.allTargetNode = findAllRelationItem(node.id, directionEnums.DOWNSTREAM, edges)
      })
      combos.forEach(combo => {
        combo.allSourceId = findAllRelationItem(combo.id, directionEnums.UPSTREAM, edges)
        combo.allTargetId = findAllRelationItem(combo.id, directionEnums.DOWNSTREAM, edges)
      })
      this.G.data({ nodes, combos, edges })
      this.G.edge(edge => edge.isComboEdge ? edge : {
        style: {
          stroke: 'transparent'
        }
      })
      this.G.render()
    },
    afterRender () {
      if (this.optimizePosition) {
        this.optimizePosition()
      }
      this.renderTimeout = setTimeout(() => {
        // this.$loading.hide()
        clearTimeout(this.renderTimeout)
      }, 500)
    },
    resetData () {
      this.selectedNodeId = null
      this.responseData = []
      this.nodeGraphData = {
        nodes: [],
        edges: []
      }
      this.comboGraphData = {
        nodes: [],
        edges: [],
        combos: []
      }
      window.nodePosition = {}
      clearTimeout(this.renderTimeout)
      this.renderTimeout = null
    }
  }
}
