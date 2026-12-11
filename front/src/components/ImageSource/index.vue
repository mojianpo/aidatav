<template>
  <div class="source-panel">
    <div class="config-item">
      <p>素材组:</p>
      <el-select
        v-model="group"
        placeholder="素材组"
        @change="updateSource"
        size="small"
        clearable
      >
        <el-option
          v-for="item in groupOptions"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >
        </el-option>
      </el-select>
    </div>
    <div class="config-item">
      <p>素材类型:</p>
      <el-select
        v-model="imageType"
        placeholder="素材类型"
        @change="updateSource"
        size="small"
        clearable
      >
        <el-option
          v-for="item in imageTypeOption"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >
        </el-option>
      </el-select>
    </div>
    <div class="item-config">
      <p>素材:</p>
      <el-select
        v-model="imageId"
        placeholder="素材"
        @change="activeImageChange"
        size="small"
        clearable
      >
        <el-option
          v-for="item in imagesOption"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        >
        </el-option>
      </el-select>
    </div>
  </div>
</template>

<script>
import imageService from '@/api/image.js'
import { formatBg } from '@/utils/index'
export default {
  name: 'ImageSource',
  props: {
    item: {
      type: Object,
      default: function () {
        return { key: 'ImageSource', value: [] }
      },
    },
  },
  data() {
    return {
      key: '',
      selectId: +new Date(),
      group: '',
      imageId: '',
      imageUrl: '',
      imageType: 'image',
      imageTypeOption: [
        { name: '图片', id: 'image' },
        { name: '图标', id: 'icon' },
      ],
      groupOptions: [],
      imagesOption: [],
    }
  },
  watch: {
    item: {
      handler(val, oldVal) {
        this.key = this.item.key
        if (this.item && this.item.value) {
          const obj = this.item.value
          this.group = obj.group
          this.imageType = obj.type
          this.imageId = obj.id

          if (this.group && this.imageType) {
            this.getImagesOptions(this.group, this.imageType)
          }
        }
      },
      deep: true,
      immediate: true,
    },
  },
  created() {
    this.getImagesGroup()
  },
  computed: {},
  mounted() {},
  beforeDestroy() {},
  methods: {
    getImagesGroup() {
      this.imagesOption = []
      imageService._getImageGroups().then((res) => {
        const { data } = res
        if (data && data.code === 200) {
          this.groupOptions = data.items
        }
      })
    },
    updateSource(val) {
      this.imagesOption = []
      this.imageId = ''
      const groudId = this.group
      const imageType = this.imageType
      this.emitEvent()
      this.getImagesOptions(groudId, imageType)
    },
    getImagesOptions(groudId, imageType) {
      if (groudId && imageType) {
        imageService
          ._getImages({ groupId: groudId, typeId: 'image' })
          .then((res) => {
            const { data } = res
            if (data && data.code === 200) {
              if (imageType === 'image') {
                this.imagesOption = data.items.filter(
                  (item) => item.fileformat !== 'ico'
                )
              } else {
                this.imagesOption = data.items.filter(
                  (item) => item.fileformat === 'ico'
                )
              }
            }
          })
      }
    },
    activeImageChange(id) {
      if (Array.isArray(this.imagesOption) && this.imagesOption.length > 0) {
        const item = this.imagesOption.find((item) => item.id && item.id === id)
        if (item) {
          this.imageUrl = item.url
        }
      }
      this.emitEvent()
    },
    emitEvent() {
      this.$emit('sourceChange', {
        key: this.key,
        value: {
          group: this.group,
          type: this.imageType,
          id: this.imageId,
          url: formatBg(this.imageUrl),
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.source-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
}
</style>
