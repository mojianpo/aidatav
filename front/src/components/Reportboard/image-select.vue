/** 切换图片，提供图片选择，图片上传等功能 */
<template>
  <div class="image-select-wrapper">
    <div class="image-select-r">
      <el-input
        type="textarea"
        :rows="4"
        placeholder="请输入图片地址"
        v-model="imgValue"
        size="small"
        @change="imgInputChange"
      >
      </el-input>
    </div>
    <div>
      <div class="config-item">
        <p v-if="componentType === 'componentAttr'">素材组:</p>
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
      <p v-if="componentType !== 'componentAttr'" style="height: 10px"></p>
      <div class="config-item">
        <p v-if="componentType === 'componentAttr'">素材类型:</p>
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
      <p v-if="componentType !== 'componentAttr'" style="height: 10px"></p>
      <div class="item-config">
        <p v-if="componentType === 'componentAttr'">素材:</p>
        <el-select
          v-model="activeImage"
          placeholder="素材"
          @change="activeImageChange"
          size="small"
          clearable
        >
          <el-option
            v-for="item in imagesOption"
            :key="item.id"
            :label="item.name"
            :value="item.url"
          >
          </el-option>
        </el-select>
      </div>
    </div>
    <div class="image-select-l">
      <div class="component-image-select" @click="handleClick">
        <img :src="url" alt="" v-if="url" />
        <div class="image-preview-null" v-else>
          <!-- <p><i class="el-icon-plus"></i></p> -->
          <p></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/* eslint-disable */
import $bus from './eventBus'
import imageService from '@/api/image.js'
import { formatBg } from '@/utils/index'
import { mapState, mapGetters } from 'vuex'

export default {
  props: {
    url: String,
    imageGroup: String,
    imageTypeId: String,
    imageId: String,
    componentType: String,
    imgInputValue: String,
  },

  data() {
    return {
      // 唯一得id用于选择图片后事件通知
      selectId: +new Date(),
      tempValue: '',
      imgValue: '',
      group: '',
      activeImage: '',
      imageType: 'image',
      imageTypeOption: [
        { name: '图片', id: 'image' },
        { name: '图标', id: 'icon' },
      ],
      groupOptions: [],
      imagesOption: [],
    }
  },
  computed: {
    ...mapState({
      projectData: (state) => state.editor.projectData,
      activePageUUID: (state) => state.editor.activePageUUID,
      activeElementUUID: (state) => state.editor.activeElementUUID,
      activeAttrEditCollapse: (state) => state.editor.activeAttrEditCollapse,
    }),
    ...mapGetters([
      'currentPageIndex',
      'activeElementIndex',
      'activeElement',
      'activePage',
    ]),
  },
  created() {
    $bus.$on('select-image', this.changeIamge)
    this.tempValue = this.url
    this.getImagesGroup()
    this.updateActiveData()
  },
  mounted() {},
  watch: {
    url(val) {
      this.tempValue = val
    },
    tempValue(val) {
      this.changeIamge(this.selectId, val)
    },
    imageGroup(val) {
      this.group = val
      this.updateSource()
    },
    imageTypeId(val) {
      this.imageType = val
      this.updateSource()
    },
    imageId(val) {
      this.activeImage = val
    },
    imgInputValue(val) {
      this.imgValue = val
    },
    'activeElement.uuid': {
      handler() {
        this.updateActiveData()
      },
      deep: true,
    },
  },
  methods: {
    changeIamge(id, url) {
      if (id !== this.selectId) {
        return
      }
      this.$emit('update:url', url)
      this.$emit('change', url)
      // this.$store.dispatch('addHistoryCache')
    },
    imgInputChange() {
      if (!this.imgValue) {
        this.changeIamge(this.selectId, formatBg(this.activeImage))
      } else {
        this.changeIamge(this.selectId, formatBg(this.imgValue))
      }
      switch (this.componentType) {
        case 'pageAttr':
          this.projectData.pages[this.currentPageIndex].commonStyle.imgValue =
            this.imgValue
          break
        case 'componentAttr':
          this.activeElement.propsValue.imgValue = this.imgValue
          break
        case 'baseAttr':
          this.activeElement.commonStyle.imgValue = this.imgValue
          break
        default:
          break
      }
    },
    getImagesGroup() {
      this.imagesOption = []
      imageService._getImageGroups().then((res) => {
        const { data } = res
        if (data && data.code == 200) {
          this.groupOptions = data.items
        }
      })
    },
    updateSource(val) {
      this.imagesOption = []
      const groudId = this.group
      const imageType = this.imageType
      if (val != undefined) {
        this.activeImage = ''
      }
      if (val == '') {
        this.changeIamge(this.selectId, '')
        this.setProps()
      }
      if (groudId && imageType) {
        imageService
          ._getImages({ groupId: groudId, typeId: 'image' })
          .then((res) => {
            const { data } = res
            if (data && data.code == 200) {
              if (imageType === 'image') {
                this.imagesOption = data.items.filter(
                  (item) => item.fileformat != 'ico'
                )
              } else {
                this.imagesOption = data.items.filter(
                  (item) => item.fileformat == 'ico'
                )
              }
            }
          })
      }
      if (this.imgValue) {
        this.changeIamge(this.selectId, formatBg(this.imgValue))
      } else {
        this.changeIamge(this.selectId, formatBg(this.activeImage))
      }
    },
    activeImageChange(val) {
      if (!this.imgValue) {
        this.changeIamge(this.selectId, formatBg(val))
      }
      if (!val && this.imgValue) {
        this.changeIamge(this.selectId, formatBg(this.imgValue))
      }
      this.setProps()
    },
    setProps() {
      switch (this.componentType) {
        case 'pageAttr':
          this.projectData.pages[this.currentPageIndex].commonStyle.imageGroup =
            this.group
          this.projectData.pages[this.currentPageIndex].commonStyle.imageType =
            this.imageType
          this.projectData.pages[this.currentPageIndex].commonStyle.imageId =
            this.activeImage
          break
        case 'componentAttr':
          this.activeElement.propsValue.imageGroup = this.group
          this.activeElement.propsValue.imageType = this.imageType
          this.activeElement.propsValue.imageId = this.activeImage
          break
        case 'baseAttr':
          this.activeElement.commonStyle.imageGroup = this.group
          this.activeElement.commonStyle.imageType = this.imageType
          this.activeElement.commonStyle.imageId = this.activeImage
          break
        default:
          break
      }
    },
    updateActiveData() {
      switch (this.componentType) {
        case 'pageAttr':
          this.group = this.imageGroup
          this.imageType = this.imageTypeId
          this.updateSource()
          this.activeImage = this.imageId
          this.imgValue = this.imgInputValue
          break
        case 'componentAttr':
          this.group = this.activeElement.propsValue.imageGroup
          this.imageType = this.activeElement.propsValue.imageType
          this.updateSource()
          this.activeImage = this.activeElement.propsValue.imageId
          this.imgValue = this.activeElement.propsValue.imgValue
          break
        case 'baseAttr':
          this.group = this.activeElement.commonStyle.imageGroup
          this.imageType = this.activeElement.commonStyle.imageType
          this.updateSource()
          this.activeImage = this.activeElement.commonStyle.imageId
          this.imgValue = this.activeElement.commonStyle.imgValue
          break
        default:
          break
      }
      if (!this.imgValue) {
        this.changeIamge(this.selectId, formatBg(this.activeImage))
      } else {
        this.changeIamge(this.selectId, formatBg(this.imgValue))
      }
    },
    // /**
    // * 点击弹出选择图片弹窗
    // /
    handleClick() {
      // $bus.$emit('show-select-image', this.selectId)
    },
  },
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.component-image-select {
  width: 80px;
  height: 80px;
  border: 1px dashed $primary;
  border-radius: 3px;
  margin-bottom: 18px;
  text-align: center;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.28s;
  position: relative;
  background: #eee 50% / contain no-repeat;
  justify-content: center;
  align-items: center;
  display: flex;
  &:hover {
    color: $primary;
  }
  img {
    display: inline-block;
    max-width: 100%;
    max-height: 100%;
  }
  p {
    line-height: 1;
    padding-bottom: 10px;
  }
}
.image-preview-null {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  padding-top: 25px;
  background: rgba(0, 0, 0, 0.2);
}
.image-select-wrapper {
  display: flex;
  flex-direction: column;
  // justify-content: space-around;
  width: 100%;
  .image-select-l {
    width: 80px;
    height: 80px;
    margin-top: 10px;
  }
  .image-select-r {
    margin-bottom: 10px;
  }
}

.config-item {
  font-size: 13px;
  // margin-bottom: 5px;
}
</style>
