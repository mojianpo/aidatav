/* eslint-disable no-unused-vars */
<template>
  <div class="dialogMain">
    <el-dialog
      title="合并节点(新建子拓扑)"
      :visible.sync="visible"
      :modal="true"
      top="50px"
      width="70%"
    >
      <group style="padding: 20px 20px 2px 20px;">
        <el-form ref="form" :model="formData" :rules="rules">
          <el-form-item label="子拓扑名称" prop="name" label-width="100px">
            <el-input v-model="formData.name" placeholder="子拓扑名称" style="width:50%" />
          </el-form-item>
        </el-form>
      </group>
      <group :title="info" style="color:#ff9f64">
        <el-tag v-for="item in nodeList" :key="item.id">{{ item.label }}</el-tag>
      </group>
      <span slot="footer">
        <el-button type="primary" @click="confirm">确定</el-button>
        <el-button plain @click="hide">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
// import { addSubtopoNode, getItem } from '@/api/containerTopo'
import eventBus from '@/utils/bus'
// import { formatTopoDataToG6 } from '@/components/TopoEditor/util'
import _ from 'lodash'
const emptyFormData = {
  name: ''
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
      topoId: this.$route.query.id,
      info: '已选合并节点如下：',
      visible: false,
      nodeList: [],
      bodyData: {
        mergePointIds: [],
        mergedPoint: {
          deviceId: null,
          name: null,
          coordinateX: null,
          coordinateY: null,
          icon: null
        }
      },
      formData: _.cloneDeep(emptyFormData),
      rules: {
        name: [
          { required: true, message: '子拓扑名称不能为空', trigger: ['blur', 'change'] }
        ]
      }
    }
  },
  mounted () {
    eventBus.$on('showMergeNodeDialog', ({ selectedItem, position }) => {
      this.resetForm()
      this.nodeList = []
      selectedItem.forEach((item) => {
        const model = item.get('model')
        this.nodeList.push(model)
        this.bodyData.mergePointIds.push(model.extraData.nodeId)
        this.bodyData.mergedPoint.coordinateX = position.x
        this.bodyData.mergedPoint.coordinateY = position.y
      })
      this.visible = true
    })
  },
  beforeDestroy () {
    eventBus.$off('showMergeNodeDialog')
  },
  methods: {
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
          this.margerNode()
          this.visible = false
        } else {
          this.visible = true
        }
      })
    },
    // 合并子拓扑
    // async margerNode () {
    //   if (this.topoId) {
    //     this.bodyData.mergedPoint.name = this.formData.name
    //     let data = await addSubtopoNode(this.topoId, this.bodyData)
    //     if (data) {
    //       this.$successNotify('合并节点成功！')
    //       this.refreshChart()
    //     } else {
    //       this.$errorNotify('合并节点失败！')
    //     }
    //   }
    // },
    // async refreshChart () {
    //   let topodata = await getItem(this.topoId)
    //   let g6TopoData = formatTopoDataToG6(topodata)
    //   try {
    //     eventBus.$emit('nodeselectchange')
    //     this.graph.changeData(g6TopoData)
    //   } catch (e) {
    //     // console.log(e)
    //   }
    // },
    hide () {
      this.visible = false
    },
    confirm () {
      this.submitForm()
    }

  }
}
</script>
