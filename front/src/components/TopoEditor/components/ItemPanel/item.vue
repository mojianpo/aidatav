<template>
  <ul :style="openAble?'width:195px':'width:85px'">
    <li
      v-for="(item,index) in list"
      :key="index"
      class="getItem"
      :data-shape="item.shape"
      :data-type="item.type"
      :data-size="item.size"
      draggable
      @dragstart="handleDragstart"
      @dragend="handleDragEnd($event,item)"
    >
      <div class="node">
        <img :src="item.image">
        <span>{{ item.name }}</span>
      </div>
    </li>
  </ul>
</template>

<script>
import eventBus from '@/utils/bus'

export default {
  props: {
    openAble: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      page: null,
      command: null,
      offsetX: 0,
      offsetY: 0,
      list: [
        // {
        //   name: '配置服务器',
        //   label: '配置服务器',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: configServerSvg,
        //   // stateImage: defaultSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        // },

        // {
        //   name: '数据库服务器',
        //   label: '数据库服务器',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: databaseSvg,
        //   // stateImage: defaultSvg,
        //   // backImage: cpuSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        // },
        // {
        //   name: '交换机',
        //   label: '交换机',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: switchSvg,
        //   // stateImage: defaultSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        // },
        // {
        //   name: '路由器',
        //   label: '路由器',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: routerSvg,
        //   // stateImage: defaultSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        // },
        // {
        //   name: '服务器',
        //   label: '服务器',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: serverSvg,
        //   // stateImage: defaultSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        //   // isDoingStart: true
        // },
        // {
        //   name: '子拓扑',
        //   label: '子拓扑',
        //   size: '80*80',
        //   type: 'node',
        //   x: 0,
        //   y: 0,
        //   shape: 'customNode',
        //   color: '#fff',
        //   image: subnetSvg,
        //   // stateImage: defaultSvg,
        //   inPoints: [[0.5, 0.5]],
        //   outPoints: [[0, 0.5], [0.5, 0], [1, 0.5], [0.5, 1]]
        //   // isDoingEnd: true
        // }
      ]
    }
  },
  created () {
    this.bindEvent()
  },
  mounted () {
    this.initPelList()
  },
  methods: {
    // 初始化图元信息
    // async initPelList () {
    //   getPelList().then(data => {
    //     console.log('getPelList data:', data)
    //     this.list = []
    //     if (data) {
    //       data.forEach((item, index) => {
    //         let pelItem = {
    //           name: item.devType,
    //           label: item.devType,
    //           size: '80*80',
    //           type: 'node',
    //           x: 0,
    //           y: 0,
    //           shape: 'customNode',
    //           color: '#fff',
    //           image: item.imageBase64,
    //           modelId: item.modelId
    //         }
    //         this.list.push(pelItem)
    //       })
    //     }
    //   })
    // },
    handleDragstart (e) {
      this.offsetX = e.offsetX
      this.offsetY = e.offsetY
    },
    handleDragEnd (e, item) {
      // 图元拖拽松开鼠标之后创建新的node
      const data = {}
      Object.assign(data, item)
      data.offsetX = this.offsetX
      data.offsetY = this.offsetY
      if (this.page) {
        const graph = this.page.graph
        const xy = graph.getPointByClient(e.x, e.y)
        data.x = xy.x
        data.y = xy.y
        data.size = item.size.split('*')
        data.type = 'node'
        data.deviceModelId = item.modelId
        // 新建之前需要绑定设备，没有绑定就不能新建图元节点
        eventBus.$emit('showNodeAddDialog', data)
        // this.command.executeCommand('add', [data])
      }
    },
    bindEvent () {
      eventBus.$on('afterAddPage', page => {
        this.page = page
        this.command = page.command
      })
    }
  }
}
</script>

<style scoped>
.itempannel {
  height: 100%;
  position: absolute;
  left: 0px;
  z-index: 2;
  background: #f7f9fb;
  width: 200px;
  padding-top: 8px;
  border-right: 1px solid #e6e9ed;
}
.itempannel ul {
  padding: 0px;
  display: flex;
  flex-direction: column;
  flex-flow: wrap;
  padding-left: 10px;
}
.itempannel li {
    color:#666666;
    border-radius: 8px;
    list-style-type: none;
    width: 84px;
    height: 84px;
    display: flex;
    justify-content: center;
    align-items: center;
    background:#ffffff;
    margin: 0px 10px 10px 0px;
    border: 1px solid #ffffff;
}
.itempannel li:hover {
  background: white;
  border: 1px solid #4b6eef;
  cursor: move;
}

.itempannel .pannel-type-icon {
  width: 50px;
  height: 50px;
  display: inline-block;
  vertical-align: middle;
  margin-right: 8px;
}
.node {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.node span {
  text-align: center;
}
.node img {
  height: 36px;
  margin-bottom: 10px;
}
</style>
