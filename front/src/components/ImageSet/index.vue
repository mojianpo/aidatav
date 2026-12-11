<template>
  <div class="cardset-panel">
    <div v-for="(field, index) in datas" :key="index">
      {{field.fieldName}}
      <el-select v-model="field.type"
                 :disabled="item.disabled"
                 @change="notifyChange($event, index)"
                 size="mini">
        <el-option v-for="(option,index) in imageoption"
                   :key="index"
                   :label="option.label"
                   :value="option.value">
        </el-option>
      </el-select>
      <!--<el-select v-model="field.imageType"-->
                 <!--:disabled="item.disabled"-->
                 <!--@change="notifyChange1($event, index)"-->
                 <!--size="mini">-->
        <!--<el-option v-for="(option,index) in options"-->
                   <!--:key="index"-->
                   <!--:label="option.label"-->
                   <!--:value="option.value">-->
        <!--</el-option>-->
      <!--</el-select>-->
    </div>
  </div>
</template>

<script>
export default {
  name: 'ImageSet',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'ImageSet', value: [] }
      }
    },
    setFieldImage: {
      type: Array,
      default: function () {
        return []
      }
    }
  },
  data () {
    return {
      imageoption: [
        { label: this.$t('charts.attrs.text'), value: 'text' },
        { label: this.$t('charts.attrs.icon'), value: 'image' }
      ],
      // options: [
      //   {
      //     label: 'png',
      //     value: '.png'
      //   },
      //   {
      //     label: 'jpg',
      //     value: '.jpg'
      //   },
      //   {
      //     label: 'jpeg',
      //     value: '.jpeg'
      //   },
      //   {
      //     label: 'svg',
      //     value: '.svg'
      //   }
      // ],
      datas: []
    }
  },
  watch: {
    item: {
      handler (val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true
    }
  },
  created () {
  },
  computed: {},
  mounted () {},
  beforeDestroy () {},
  methods: {
    init () {
      if (this.item && this.item.value && this.item.value !== '') {
        // this.datas = JSON.parse(JSON.stringify(this.item.value))
        this.datas = JSON.parse(JSON.stringify(this.setFieldImage))
      }
    },
    notifyChange (ev, index) {
      this.datas[index].type = ev
      let item = { key: this.item.key, value: this.datas }
      this.$emit('imagesetChanged', item)
    },
    notifyChange1 (ev, index) {
      this.datas[index].imageType = ev
      let item = { key: this.item.key, value: this.datas }
      this.$emit('imagesetChanged', item)
    }
  }
}
</script>

<style lang="scss" scoped>
.cardset-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
}
</style>
