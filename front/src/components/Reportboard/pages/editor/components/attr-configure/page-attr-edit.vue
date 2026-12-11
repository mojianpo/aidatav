<template>
  <el-scrollbar class="components-attr-edit">
    <!-- <p class="page-title fontBold">当前页样式</p> -->
    <div class="attr-item-edit-wrapper" style="display: flex; width: 330px">
      <!-- <span style="display: inline-block; margin-right: 14px">
      <el-input
        style="width: 100px"
        v-model="width0"
        placeholder="宽"
        type="number"
        :min="50"
        @input="changeW"
      ></el-input>
      &nbsp;<span style="font-size: 16px">*</span>&nbsp;
      <el-input
        style="width: 100px"
        v-model="height0"
        placeholder="高"
        type="number"
        :min="50"
        @input="changeH"
      ></el-input>
    </span> -->
      <div style="margin-right: 20px">
        <p
          class="attr-item-title"
          style="
            font-size: 14px;
            color: rgba(0, 0, 0, 0.85);
            letter-spacing: 0;
            font-weight: 400;
            margin-bottom: 10px;
          "
        >
          页面宽度(px)
        </p>
        <el-input-number
          size="mini"
          v-model="width0"
          @change="changeW"
          controls-position="right"
          :min="0"
        />
      </div>
      <div>
        <p
          class="attr-item-title"
          style="
            font-size: 14px;
            color: rgba(0, 0, 0, 0.85);
            letter-spacing: 0;
            font-weight: 400;
            margin-bottom: 10px;
          "
        >
          页面高度(px)
        </p>
        <el-input-number
          size="mini"
          v-model="height0"
          @change="changeH"
          controls-position="right"
          :min="0"
        />
      </div>
    </div>
    <div class="attr-item-edit-wrapper">
      <p
        class="attr-item-title"
        style="
          line-height: 30px;
          font-size: 14px;
          color: rgba(0, 0, 0, 0.85);
          letter-spacing: 0;
          font-weight: 400;
        "
      >
        背景颜色：
      </p>
      <div class="attr-item-edit-input no-top">
        <el-color-picker
          size="mini"
          :show-alpha="true"
          v-model="activePage.commonStyle.backgroundColor"
        ></el-color-picker>
      </div>
    </div>
    <div class="attr-item-edit-wrapper">
      <p
        class="attr-item-title"
        style="
          line-height: 30px;
          font-size: 14px;
          color: rgba(0, 0, 0, 0.85);
          letter-spacing: 0;
          font-weight: 400;
        "
      >
        背景图片：
      </p>
      <div class="attr-item-edit-input" style="width: 100%">
        <imageSelect
          :componentType="'pageAttr'"
          :url.sync="activePage.commonStyle.backgroundImage"
          :imageGroup.sync="activePage.commonStyle.imageGroup"
          :imageTypeId.sync="activePage.commonStyle.imageType"
          :imageId.sync="activePage.commonStyle.imageId"
          :imgInputValue.sync="activePage.commonStyle.imgValue"
        />
      </div>
    </div>
  </el-scrollbar>
</template>

<script>
/*eslint-disable */
import { mapState, mapGetters } from 'vuex'
import imageSelect from '../../../../image-select'
export default {
  components: {
    imageSelect
  },
  props: {
    width: {
      type: Number,
      default: 1018
    },
    height: {
      type: Number,
      default: 1439
    }
  },
  watch: {
    width: {
      handler(val, oldVal) {
        this.width0 = val
      },
      immediate: true
    },
    height: {
      handler(val, oldVal) {
        this.height0 = val
      },
      immediate: true
    }
  },
  computed: {
    ...mapState({
      projectData: state => state.editor.projectData,
      activePageUUID: state => state.editor.activePageUUID,
      activeElementUUID: state => state.editor.activeElementUUID
    }),
    ...mapGetters([
      'currentPageIndex',
      'activeElementIndex',
      'activeElement',
      'activePage'
    ])
  },
  data() {
    return {
      width0: 0,
      height0: 0
    }
  },
  mounted() {
    setTimeout(() => {
      this.changeW()
      this.changeH()
    }, 1500);

  }, 
  methods: {
    changeW() {
      
      this.$emit('changeW', this.width0)
    },
    changeH(e) {
      this.$emit('changeH', this.height0)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/styles/variables.scss';
.components-attr-edit {
  height: 100%;
}

.components-attr-animate-edit {
  position: relative;
}

.attr-title {
  font-weight: bold;
}
.attr-item-edit-wrapper {
  padding-left: 0px;
  display: flex;
  width: 100%;
  text-align: center;
  padding-bottom: 10px;
  .attr-item-title {
    text-align: left;
    min-width: 75px;
    font-size: 14px;
  }
  .attr-item-edit-input {
    &.col-2 {
      width: 90px;
      margin-left: 10px;
    }
    &.col-1 {
      width: 250px;
    }
    &.col-3 {
      width: 60px;
      margin-left: 10px;
    }
    &.col-4 {
      width: 50px;
      margin-left: 10px;
    }
    .attr-item-edit-input-des {
      text-align: center;
      line-height: 1;
      margin-top: 2px;
      font-size: 14px;
      color: $gray;
    }
  }
}
</style>
