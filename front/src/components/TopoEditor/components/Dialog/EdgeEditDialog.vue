<template>
  <div class="dialogMain">
    <el-dialog
      :title="dialogTitle"
      class="editDetail"
      :visible.sync="visible"
      :modal="true"
      top="50px"
      width="50%"
    >
      <group>
        <el-form ref="form" :model="formData" :rules="rules" :disabled="formDisabled" :label-position="$Global.FORM_LABEL_POSITION" label-width="80px" :size="$Global.FORM_SIZE">
          <el-form-item label="起点设备" prop="deviceId1">
            <el-select v-model="formData.deviceId1" placeholder="起点设备" clearable filterable style="width:50%" :disabled="!isEdit" @change="changeDevice1">
              <el-option v-for="item in deviceId1List" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="起点端口" prop="port1">
            <el-select v-model="formData.port1" placeholder="起点端口" clearable filterable style="width:50%">
              <el-option v-for="item in port1List" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="终点设备" prop="deviceId2">
            <el-select v-model="formData.deviceId2" placeholder="终点设备" clearable filterable style="width:50%" @change="changeDevice2">
              <el-option v-for="item in deviceId2List" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="终点端口" prop="port2">
            <el-select v-model="formData.port2" clearable filterable placeholder="终点端口" style="width:50%">
              <el-option v-for="item in port2List" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="额定速率" prop="ratedSpeed">
            <el-select v-model="formData.ratedSpeed" clearable filterable placeholder="额定速率" style="width:50%">
              <el-option v-for="item in ratedSpeedList" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="链路类型" prop="linkMetric">
            <el-select v-model="formData.linkMetric" clearable filterable placeholder="链路类型" style="width:50%">
              <el-option v-for="item in linkMetricList" :key="item" :label="item.label" :value="item.value" />
            </el-select>
          </el-form-item>
          <el-form-item label="网线标签" prop="cableTag">
            <el-input v-model="formData.cableTag" placeholder="网线标签" style="width:50%" />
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
// import { addEdge, updateEdge, getItem, getDevicesByTopoId, getDeviceAllPorts } from '@/api/containerTopo'
import _ from 'lodash'
// import { formatTopoDataToG6 } from '@/components/TopoEditor/util'
const emptyFormData = {
  deviceId1: '',
  port1: '',
  deviceId2: '',
  port2: '',
  ratedSpeed: '',
  linkType: '',
  linkMetric: ''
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
      dialogTitle: '编辑连线',
      topoId: this.$route.query.id,
      edgeId: null,
      formData: _.cloneDeep(emptyFormData),
      deviceIdAllList: [],
      deviceId1List: [],
      port1List: [],
      deviceId2List: [],
      port2List: [],
      ratedSpeedList: [],
      linkMetricList: [],
      formDisabled: false,
      rules: {
        deviceId1: [
          { required: true, message: '起点设备不能为空', trigger: ['blur', 'change'] }
        ],
        port1: [
          { required: true, message: '起点端口不能为空', trigger: ['blur', 'change'] }
        ],
        deviceId2: [
          { required: true, message: '终点设备不能为空', trigger: ['blur', 'change'] }
        ],
        port2: [
          { required: true, message: '终点端口不能为空', trigger: ['blur', 'change'] }
        ]
      },
      visible: false,
      fileList: [],
      graphTooltip: null,
      isEdit: false,
      curEdgeItem: null
    }
  },
  mounted () {
    eventBus.$on('showEdgeEditDialog', (selectedNode, graphTooltip) => {
      this.resetForm()
      this.initDeviceList()
      let model = selectedNode.getModel()
      let extraData = model.extraData
      this.formData = _.cloneDeep(emptyFormData)
      if (model.type === 'node') {
        this.dialogTitle = '添加连线'
        this.isEdit = false
        this.formData.deviceId1 = extraData.deviceId
        this.initPort1List(extraData.deviceId)
      } else {
        this.dialogTitle = '编辑连线'
        this.isEdit = true
        this.formData.deviceId1 = extraData.deviceId1
        this.formData.port1 = extraData.port1
        this.formData.deviceId2 = extraData.deviceId2
        this.formData.port2 = extraData.port2
        this.formData.ratedSpeed = extraData.ratedSpeed
        this.formData.linkMetric = extraData.linkMetric
        this.formData.cableTag = extraData.cableTag
        this.initPort1List(extraData.deviceId1)
        this.initPort2List(extraData.deviceId2)
      }
      this.visible = true
      this.graphTooltip = graphTooltip
    })
  },
  beforeDestroy () {
    eventBus.$off('showEdgeEditDialog')
  },
  created () {
    this.initDeviceList()
  },
  methods: {
    // async initDeviceList () {
    //   let data = await getDevicesByTopoId(this.topoId)
    //   this.deviceIdAllList = []
    //   this.deviceId1List = []
    //   this.deviceId2List = []
    //   if (data) {
    //     data.forEach(item => {
    //       this.deviceIdAllList.push({ value: item.deviceId, label: item.deviceType + '/' + item.deviceName })
    //       this.deviceId1List.push({ value: item.deviceId, label: item.deviceType + '/' + item.deviceName })
    //       if (this.formData.deviceId1 !== item.deviceId) {
    //         this.deviceId2List.push({ value: item.deviceId, label: item.deviceType + '/' + item.deviceName })
    //       }
    //     })
    //   }
    // },
    // async initPort1List (deviceId) {
    //   getDeviceAllPorts(deviceId).then(data => {
    //     this.port1List = []
    //     if (data) {
    //       data.forEach(item => {
    //         this.port1List.push({ value: item.ifIndex, label: item.name })
    //       })
    //     }
    //   })
    // },
    // async initPort2List (deviceId) {
    //   getDeviceAllPorts(deviceId).then(data => {
    //     this.port2List = []
    //     if (data) {
    //       data.forEach(item => {
    //         this.port2List.push({ value: item.ifIndex, label: item.name })
    //       })
    //     }
    //   })
    // },
    // async changeDevice1 (value) {
    //   this.deviceId2List = this.deviceIdAllList.filter((item, key) => {
    //     return item.deviceId !== value
    //   })
    //   getDeviceAllPorts(value).then(data => {
    //     this.port1List = []
    //     if (data) {
    //       data.forEach(item => {
    //         this.port1List.push({ value: item.ifIndex, label: item.name })
    //       })
    //     }
    //   })
    // },
    // async changeDevice2 (value) {
    //   this.deviceId1List = this.deviceIdAllList.filter((item, key) => {
    //     return item.deviceId !== value
    //   })
    //   getDeviceAllPorts(value).then(data => {
    //     this.port2List = []
    //     if (data) {
    //       data.forEach(item => {
    //         this.port2List.push({ value: item.ifIndex, label: item.name })
    //       })
    //     }
    //   })
    // },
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
            this.updateEdge()
          } else {
            this.addEdge()
          }
          this.visible = false
        } else {
          this.visible = true
        }
      })
    },
    // async addEdge () {
    //   let data = await addEdge(this.topoId, this.formData)
    //   if (data) {
    //     this.$successNotify('新建连线成功！')
    //     this.refreshChart()
    //   } else {
    //     this.$errorNotify('新建连线失败！')
    //   }
    // },
    // async updateEdge () {
    //   let data = await updateEdge(this.topoId, this.nodeId, this.formData)
    //   if (data) {
    //     this.$successNotify('编辑连线成功！')
    //     this.refreshChart()
    //   } else {
    //     this.$errorNotify('编辑连线失败！')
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
