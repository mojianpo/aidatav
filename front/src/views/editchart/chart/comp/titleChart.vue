<template>
  <div class="titlechart"
       :ref="ref"
       @click.stop="interaction(title, $event)"
       :key="functionJsisnull"
       :style="style()">
    <el-popover placement="bottom"
                width="300"
                trigger="click"
                :disabled="!titlePopoverAble"
                @show="showPopover"
                ref="titlePopover"
                :popper-class="`popover${themeId}`"
                style="background-color:red;">
      <el-select v-model="keyword"
                 ref="keywordRef"
                 @change="selectChanged"
                 v-if="titleDatas && titleDatas.length > 0"
                 :popper-append-to-body="true"
                 :popper-class="`popover${themeId}1`"
                 filterable
                 size="mini">
        <el-option v-for="(option, index) in titleDatas"
                   :key="new Date().getTime() + index"
                   :label="option.name || ''"
                   :value="option.value"></el-option>
      </el-select>
    </el-popover>
    <span class="title_left"></span>
    <span class="title_center"
          :style="titleStyle()"
          :title="title"
          v-popover:titlePopover>
      {{ title }}
      <i style="display:block;text-align:center;"
         :style="subtitleStyle()"
         v-if="subtitle">{{ subtitle }}</i>
    </span>
    <span class="title_right"></span>
    <span class="more"
          v-if="more && moreurl"
          @click="moreopen">{{ more }}</span>
  </div>
</template>

<script>
/*eslint-disable */
import { formatVar, formatBg } from '@/utils/index'
import autoResize from '@/mixin/autoResize'
import storage from '@/utils/storage'

export default {
  name: 'titleChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      clickable: false,
      functionJsisnull: '1',
      ref: 'titleElement',
      title: '',
      subtitle: '',
      titleParam: {},
      dataParam: {},
      titlePopoverAble: false,
      keyword: '',
      titleDatas: [],
      themeId: 'white',
      more: '',
      moreurl: '',
    }
  },
  computed: {
    style() {
      return function () {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          style['justify-content'] =
            this.dataParam.obj.titlePosition || 'center'
          let selfBgUrl = this.dataParam.obj.selfBgUrl || ''
          if (selfBgUrl) {
            selfBgUrl = formatBg(selfBgUrl)
            style['background-image'] = 'url(' + selfBgUrl + ')'
          } else if (this.dataParam.obj.bgstyle) {
            style['background-image'] =
              'url(' +
              require('../../../../assets/images/title/' +
                this.dataParam.obj.bgstyle) +
              ')'
          }

          style['background-size'] =
            '' +
            this.dataParam.obj.bgstyleWidth +
            '% ' +
            this.dataParam.obj.bgstyleHeight +
            '%'
          style['background-position'] = 'bottom center'
          style['background-repeat'] = 'no-repeat'
        }
        style['cursor'] = this.clickable ? 'pointer' : 'auto'

        return style
      }
    },
    subtitleStyle() {
      return function () {
        let style = {}
        if (this.dataParam && this.dataParam.obj) {
          let subfontweight = this.dataParam.obj.subfontweight || 1
          style['font-weight'] = subfontweight
        }
        return style
      }
    },
    titleStyle() {
      return function () {
        let style = {
          'line-height': 1.5,
        }
        if (this.dataParam && this.dataParam.obj) {
          let fontweight = this.dataParam.obj.fontweight
          if (fontweight) {
            // style['font-weight'] = 'bold'
          }
          style['overflow'] = 'hidden'
          style['text-overflow'] = 'ellipsis'
        }
        if (this.dataParam) {
          let dataJson = this.dataParam.dataJson
          if (!dataJson) {
            dataJson = this.dataParam.json
          }
          if (dataJson) {
            let fontsize = dataJson.titleFontSize
            let fontweight = dataJson.titlefontweight
            let color = dataJson.titleFontColor
            let top = dataJson.titleTop
            let left = dataJson.titleLeft
            let right = dataJson.titleRight
            if (top || left || right) {
              style['position'] = 'relative'
              if (top > 0) {
                style['top'] = top + 'px'
              }
              if (left > 0) {
                style['left'] = left + 'px'
              }
              if (right > 0) {
                style['right'] = right + 'px'
              }
            }
            if (fontweight) {
              style['font-weight'] = fontweight
            }
            style['font-size'] = fontsize + 'px'
            style['color'] = color
          }
        }
        style['text-align'] = 'center'
        return style
      }
    },
  },
  beforeDestroy() {
    if (this.$timer) {
      window.clearInterval(this.$timer)
      this.$timer = null
    }
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},

  created() {},
  mounted() {
    this.setTitleParam({})
  },
  methods: {
    showPopover() {
      setTimeout(() => {
        if (this.$refs.keywordRef) {
          this.$refs.keywordRef.focus()
        }
      }, 100)
    },
    selectChanged() {},
    hidePopover() {
      let t = this.$refs['titlePopover']
      if (t && t.doClose) {
        t.doClose()
      }
    },
    setTitleDatas(ds) {
      this.titleDatas = ds || []
    },
    setTitleParam(param) {
      if (!param) {
        param = {}
      }
      let ps = this.buildUrlParams()
      if (ps && ps.length > 0) {
        let psItems = ps[0].items || []
        if (psItems.length > 0) {
          for (let psItem of psItems) {
            let name = psItem.name
            let value = psItem.value
            if (param[name] === undefined || param[name] === null) {
              param[name] = value
            }
          }
        }
      }
      let temvgfs = storage.getItemObj(storage.VGFS) || []
      if (temvgfs && temvgfs.length > 0) {
        for (let one of temvgfs) {
          let name = one.key
          let value = one.value
          if (param[name] === undefined || param[name] === null) {
            param[name] = value
          }
        }
      }

      this.titleParam = param
      if (this.dataParam && this.dataParam.dataJson) {
        this.updateTitle(this.dataParam.dataJson)
      }
    },
    interaction(title, event) {
      let label = ''
      let value = title
      let pos = { x: 0, y: 0 }
      if (event) {
        pos = {
          x:
            event.clientX -
            this.$refs[this.ref].getBoundingClientRect().left +
            10,
          y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top,
        }
      }
      this.rightMenu(label, value, pos, { value: value })
    },
    rightMenu(label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateTitle(obj) {
      if (obj) {
        let title = obj.title || ''
        this.title = formatVar(title, this.titleParam)
      }
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    resizeWin() {
      if (this.dataParam && this.dataParam.init) {
        this.dataParam.init(
          this.$refs.titleElement,
          this.mode,
          this.dataParam.themeId,
          this
        )
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam || {}
      if (
        this.dataParam &&
        this.dataParam.obj &&
        this.dataParam.obj.titleDyFill
      ) {
        this.titlePopoverAble = true
      } else {
        this.titlePopoverAble = false
      }
      if (this.dataParam && this.dataParam.obj) {
        this.subtitle = this.dataParam.obj.subtitle || ''
      }
      this.themeId = this.dataParam.themeId || 'white'
      if (this.dataParam && this.dataParam.dataJson) {
        this.updateTitle(this.dataParam.dataJson)
        if (this.dataParam.init) {
          this.dataParam.init(
            this.$refs.titleElement,
            this.mode,
            dataParam.themeId,
            this
          )
        }
      }
      this.useMoreButton()
      if (
        this.dataParam &&
        this.dataParam.obj &&
        this.dataParam.obj.emitKey &&
        this.dataParam.obj.emitKey.length > 0
      ) {
        this.clickable = true
      } else {
        this.clickable = false
      }
    },
    useMoreButton() {
      if (this.dataParam && this.dataParam.dataJson) {
        const { more, moreurl } = this.dataParam.dataJson
        this.more = more
        moreurl ? (this.moreurl = moreurl) : ''
      }
    },
    moreopen() {
      let url = this.moreurl || ''
      if (url) {
        url = formatVar(url, this.titleParam)
        if (url.startsWith('/')) {
          url = window.g.vue_app_url + url
        }
        window.open(url, '_blank')
      }
    },
  },
  onResize() {
    this.resizeWin()
  },
}
</script>

<style lang="scss" scoped>
.titlechart {
  width: 100%;
  display: flex;
  align-items: center;
  z-index: 1;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  span {
    cursor: pointer;
  }

  .title_center {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .more {
    position: absolute;
    right: 10px;
  }
}
</style>
