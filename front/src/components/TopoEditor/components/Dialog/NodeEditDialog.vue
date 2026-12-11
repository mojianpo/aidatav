<template>
  <div class="dialogMain">
    <el-dialog
      :title="title"
      class="editDetail"
      :visible.sync="visible"
      :modal="true"
      top="50px"
      width="50%"
    >
      <group>
        <el-form ref="form" :model="formData" :rules="rules" :disabled="formDisabled" :label-position="$Global.FORM_LABEL_POSITION" label-width="80px" :size="$Global.FORM_SIZE">
          <el-form-item label="映射设备" prop="deviceId">
            <el-select v-model="formData.deviceId" placeholder="映射设备" filterable clearable style="width:50%" @change="changeDevice">
              <el-option v-for="item in deviceList" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="设备别名" prop="name">
            <el-input v-model="formData.name" placeholder="设备别名" style="width:50%" />
          </el-form-item>
          <el-form-item label="节点图标" prop="icon">
            <img class="nodeImg" :src="formData.icon" alt="">
            <!--图标上传统一由amdb管理，这里暂时不做图标替换工作-->
            <!-- <el-upload
              ref="upload"
              action="#"
              list-type="picture-card"
              :auto-upload="false"
              :on-change="handleChange"
            >
              <el-button slot="default" type="primary">选择图标</el-button>
            </el-upload> -->
          </el-form-item>
        </el-form>
      </group>
      <span slot="footer">
        <el-button type="primary" @click="confirm">确定</el-button>
        <el-button plain @click="hide">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import eventBus from '@/utils/bus'
// import { addNode, updateNode, getItem, getModelGroupDevices } from '@/api/containerTopo'
// import { formatTopoDataToG6, fillGraphNode } from '@/components/TopoEditor/util'
import _ from 'lodash'
const emptyFormData = {
  deviceId: '',
  name: '',
  icon: null,
  coordinateX: null,
  coordinateY: null
}
export default {
  props: {
    graph: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      title: '编辑节点',
      topoId: this.$route.query.id,
      nodeId: null,
      formData: _.cloneDeep(emptyFormData),
      formDisabled: false,
      rules: {
        deviceId: [
          { required: true, message: '映射设备不能为空', trigger: ['blur', 'change'] }
        ],
        name: [
          { required: true, message: '设备别名不能为空', trigger: ['blur', 'change'] }
        ]
      },
      visible: false,
      fileList: [],
      graphTooltip: null,
      deviceIdReadonly: false,
      isEdit: false,
      curNodeItem: null,
      deviceList: [],
      deviceData: []
    }
  },
  created () {
  },
  mounted () {
    eventBus.$on('showNodeEditDialog', (selectedNode, graphTooltip) => {
      this.resetForm()
      this.isEdit = true
      this.visible = true
      this.deviceIdReadonly = true
      this.title = '编辑节点'
      this.formData = _.cloneDeep(emptyFormData)
      this.curNodeItem = selectedNode
      let model = selectedNode.getModel()
      let extraData = model.extraData
      if (extraData.deviceModelId) {
        this.initDeviceList(extraData.deviceModelId)
      }
      this.formData.deviceId = extraData.deviceId
      this.formData.name = model.label
      this.formData.icon = model.image
      this.graphTooltip = graphTooltip
      this.nodeId = extraData.nodeId
    })
    eventBus.$on('showNodeAddDialog', (newNodeData) => {
      this.resetForm()
      if (newNodeData.deviceModelId) {
        this.initDeviceList(newNodeData.deviceModelId)
      }
      this.visible = true
      this.isEdit = false
      this.deviceIdReadonly = false
      this.title = '新建节点'
      this.formData = _.cloneDeep(emptyFormData)
      if (newNodeData) {
        this.formData.icon = newNodeData.image
        this.formData.coordinateX = newNodeData.x
        this.formData.coordinateY = newNodeData.y
      }
    })
  },
  beforeDestroy () {
    eventBus.$off('showNodeEditDialog')
    eventBus.$off('showNodeAddDialog')
  },
  methods: {
    changeDevice (value) {
      let deviceItem = null
      this.deviceData.forEach((item) => {
        if (item.id === value) {
          deviceItem = item
        }
      })
      if (deviceItem) {
        this.formData.name = deviceItem.name
      }
    },
    resetForm () {
      this.$nextTick((item) => {
        if (this.$refs.form) {
          this.$refs.form.resetFields()
        }
      })
    },
    submitForm () {
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.graphTooltip) {
            this.graphTooltip.hide()
          }
          if (this.isEdit) {
            this.updateNode()
          } else {
            this.addNode()
          }
          this.visible = false
        } else {
          this.visible = true
        }
      })
    },
    // async initDeviceList (deviceModelId) {
    //   getModelGroupDevices(deviceModelId).then(data => {
    //     if (data && data !== '') {
    //       this.deviceData = data
    //       this.deviceList = []
    //       data.forEach(item => {
    //         this.deviceList.push({ value: item.id, label: item.devType + '/' + item.name })
    //       })
    //     }
    //   })
    // },
    // async addNode () {
    //   // 异步保存所有节点的坐标
    //   this.$parent.saveAllNodeCoordinate()
    //   let data = await addNode(this.topoId, this.formData)
    //   if (data) {
    //     this.$successNotify('新建节点成功！')
    //     console.log('new node data:', data)
    //     let nodeData = fillGraphNode(data)
    //     this.graph.addItem('node', nodeData)
    //     // this.graph.refresh()
    //     this.refreshChart()
    //   } else {
    //     this.$errorNotify('新建节点失败！')
    //   }
    // },
    // async updateNode () {
    //   let data = await updateNode(this.topoId, this.nodeId, this.formData)
    //   if (data) {
    //     this.$successNotify('编辑节点成功！')
    //     let nodeData = fillGraphNode(data)
    //     this.graph.updateItem(this.curNodeItem, nodeData)
    //     // this.graph.refresh()
    //     this.refreshChart()
    //   } else {
    //     this.$errorNotify('编辑节点失败！')
    //   }
    // },
    // async refreshChart () {
    //   let topodata = await getItem(this.topoId)
    //   let g6TopoData = formatTopoDataToG6(topodata)
    //   this.graph.changeData(g6TopoData)
    // },
    hide () {
      this.visible = false
      if (this.graphTooltip) {
        this.graphTooltip.hide()
      }
    },
    confirm () {
      this.submitForm()
    },
    handleChange (file, fileList) {
      this.formData.icon = file.url
      this.$refs.upload.clearFiles()
    }

  }
}
</script>
<style lang="scss">
  $baseColor:#4b6eef;
  .editDetail{
    &-row{
      display: flex;
      + .setExpandLevel-row{
        margin-top:20px;
      }
      label{
        margin-right:8px;
        white-space: nowrap;
      }
    }
  }
  .dialogMain{
    .nodeImg{
      width:100px;
      height: 100px;
    }
    .el-upload--picture-card{
      background-color: #fbfdff;
      border: 0px dashed #c0ccda;
      border-radius: 6px;
      box-sizing: border-box;
      width: auto;
      height: auto;
      line-height: 0px;
      vertical-align: top;
    }
  }

</style>
