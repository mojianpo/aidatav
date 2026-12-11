<template>
  <div class="container">
    <div class="group">
      <el-select v-model="groupId" placeholder="请选择组" @change="groupChange">
        <el-option v-for="item in groupOptions" :key="item.value" :label="item.label" :value="item.value"> </el-option>
      </el-select>
    </div>
    <div>
      <el-select v-model="gisId" placeholder="请选择GIS工程" @change="gisIdChange">
        <el-option v-for="item in gisOptions" :key="item.id" :label="item.label" :value="item.value"> </el-option>
      </el-select>
    </div>
  </div>
</template>

<script>
/*eslint-disable*/
import autoResize from "@/mixin/autoResize"
import service from "@/api/project.js"
export default {
  name: "gisSelect",
  mixins: [autoResize],
  props: {
    item: Object,
  },
  data() {
    return {
      ref: "gisSelect",
      groupId: "",
      groupOptions: [],
      gisId: "",
      gisOptions: [],
    }
  },
  computed: {},
  created() {
    this.initGroup()
  },
  methods: {
    initGroup() {
      service._getGisGroups().then((res) => {
        if (res.data.code === 200 && res.data.msg == "success") {
          const { items } = res.data
          if (items && items.length > 0) {
            this.groupOptions = items.map((item) => ({
              label: item.name,
              value: item.id,
            }))
            if(this.item && this.item.value){
              const {groupId,gisId} = this.item.value
              this.groupId = groupId
              this.groupChange(groupId)
              this.gisId=gisId
            }
          }
        }
      })
    },
    groupChange(id) {
      if (id && id !== "") {
        service._getGisItems({ groupId: id }).then((res) => {
          if (res.data.code === 200 && res.data.msg == "success") {
            const { items } = res.data
            if (items && items.length > 0) {
              this.gisOptions = items.map((item) => ({
                label: item.name,
                value: item.id,
              }))
            }
          }
        })
      }
    },
    gisIdChange(id) {
      let item = { key: this.item.key, value: {groupId:this.groupId,gisId:id} }
      this.$emit("gisIdChanged", item)
    },
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  height: 100%;

  .group {
    width: 100%;
    margin-bottom: 10px;
  }
}
</style>
