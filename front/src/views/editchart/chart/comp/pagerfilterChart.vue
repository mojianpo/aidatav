<template>
  <div class="pagerfilter-chart"
       ref="ref">
      <ul :class="containerClass" v-if="pageCount>0" :style="rootStyle"  @mouseover="mouseOver()"  @mouseout="mouseOut()">
          <li v-if="firstLastButton" :class="[pageClass, firstPageSelected() ? disabledClass : '']" :style="firstStyle">
            <a @click="selectFirstPage()" @keyup.enter="selectFirstPage()" :class="pageLinkClass" :tabindex="firstPageSelected() ? -1 : 0" v-html="firstButtonText"></a>
          </li>

          <li v-if="!(firstPageSelected() && hidePrevNext)" :class="[prevClass, firstPageSelected() ? disabledClass : '']" :style="preStyle">
            <a @click="prevPage()" @keyup.enter="prevPage()" :class="prevLinkClass" :tabindex="firstPageSelected() ? -1 : 0" v-html="prevText"></a>
          </li>
        <template v-if="dataParam && dataParam.config && !dataParam.config.simpleStyle" >
          <li v-for="page in pages" :key="page.index + '_key'" :class="[pageClass, page.selected ? activeClass : '', page.disabled ? disabledClass : '', page.breakView ? breakViewClass: '']" :style="pageStyle(page)">
            <a v-if="page.breakView" :class="[pageLinkClass, breakViewLinkClass]" tabindex="0" style="cursor:auto;"><slot name="breakViewContent">{{ breakViewText }}</slot></a>
            <a v-else-if="page.disabled" :class="pageLinkClass" tabindex="0" style="cursor:not-allowd;">{{ page.content }}</a>
            <a v-else @click="handlePageSelected(page.index + 1)" @keyup.enter="handlePageSelected(page.index + 1)" :class="pageLinkClass" tabindex="0">{{ page.content }}</a>
          </li>
        </template>
          <li v-if="!(lastPageSelected() && hidePrevNext)" :class="[nextClass, lastPageSelected() ? disabledClass : '']"  :style="nextStyle">
            <a @click="nextPage()" @keyup.enter="nextPage()" :class="nextLinkClass" :tabindex="lastPageSelected() ? -1 : 0" v-html="nextText"></a>
          </li>

          <li v-if="firstLastButton" :class="[pageClass, lastPageSelected() ? disabledClass : '']"  :style="lastStyle">
            <a @click="selectLastPage()" @keyup.enter="selectLastPage()" :class="pageLinkClass" :tabindex="lastPageSelected() ? -1 : 0" v-html="lastButtonText"></a>
          </li>
        </ul>
  </div>
</template>

<script>
import autoResize from '@/mixin/autoResize'
import storage from '@/utils/storage.js'
import bus from '@/utils/bus'

export default {
  name: 'pagerfilterChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    },
    pageRange: {
      type: Number,
      default: 3
    },
    marginPages: {
      type: Number,
      default: 2
    },
    prevText: {
      type: String,
      default: '&lt;'
    },
    nextText: {
      type: String,
      default: '&gt;'
    },
    breakViewText: {
      type: String,
      default: '…'
    },
    containerClass: {
      type: String
    },
    pageClass: {
      type: String
    },
    pageLinkClass: {
      type: String
    },
    prevClass: {
      type: String
    },
    prevLinkClass: {
      type: String
    },
    nextClass: {
      type: String
    },
    nextLinkClass: {
      type: String
    },
    breakViewClass: {
      type: String
    },
    breakViewLinkClass: {
      type: String
    },
    activeClass: {
      type: String,
      default: 'active'
    },
    disabledClass: {
      type: String,
      default: 'disabled'
    },
    firstLastButton: {
      type: Boolean,
      default: false
    },
    firstButtonText: {
      type: String,
      default: '&lt;&lt;'
    },
    lastButtonText: {
      type: String,
      default: '&gt;&gt;'
    },
    hidePrevNext: {
      type: Boolean,
      default: false
    }
  },
  watch: {

  },
  data () {
    return {
      ref: 'pagerfilterElement',
      $timer: null,
      id: '',
      innerValue: 1,
      pagesize: 10,
      totalcount: 0,
      pageCount: 0,
      dataParam: {},
      mouseInAble: false
    }
  },
  computed: {
    rootStyle () {
      let style = {}

      if (this.dataParam && this.dataParam.config) {
        let config = this.dataParam.config || {}
        style['justify-content'] = config.hdirect
      }
      return style
    },
    firstStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        let config = this.dataParam.config || {}
        style['border'] = '1px solid ' + config.bordercolor
        style['color'] = config.color
        style['background-color'] = config.bgcolor
        let h = config.rowheight || 30
        style['width'] = h * 1.2 + 'px'
        style['line-height'] = h + 'px'
        style['font-size'] = config.fontSize + 'px'
        style['letter-spacing'] = '-2px'
        style['margin-right'] = config.paddingRight + 'px'
      }
      return style
    },
    preStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        let config = this.dataParam.config || {}
        style['border'] = '1px solid ' + config.bordercolor
        style['background-color'] = config.bgcolor
        style['color'] = config.color
        let h = config.rowheight || 30
        style['width'] = h * 1.2 + 'px'
        style['line-height'] = h + 'px'
        style['font-size'] = config.fontSize + 'px'
        style['letter-spacing'] = '-2px'
        style['margin-right'] = config.paddingRight + 'px'
      }
      return style
    },
    nextStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        let config = this.dataParam.config || {}
        style['border'] = '1px solid ' + config.bordercolor
        style['background-color'] = config.bgcolor
        style['color'] = config.color
        let h = config.rowheight || 30
        style['width'] = h * 1.2 + 'px'
        style['line-height'] = h + 'px'
        style['letter-spacing'] = '-2px'
        style['font-size'] = config.fontSize + 'px'
        style['margin-right'] = config.paddingRight + 'px'
      }
      return style
    },
    lastStyle () {
      let style = {}
      if (this.dataParam && this.dataParam.config) {
        let config = this.dataParam.config || {}
        style['border'] = '1px solid ' + config.bordercolor
        style['background-color'] = config.bgcolor
        style['color'] = config.color
        let h = config.rowheight || 30
        style['width'] = h * 1.1 + 'px'
        style['line-height'] = h + 'px'
        style['font-size'] = config.fontSize + 'px'
        style['letter-spacing'] = '-2px'
        style['margin-right'] = config.paddingRight + 'px'
      }
      return style
    },
    pageStyle () {
      return function (page) {
        let style = {}
        if (this.dataParam && this.dataParam.config) {
          let config = this.dataParam.config || {}
          if (page.selected) {
            style['border'] = '1px solid ' + config.bordercolor
            style['background-color'] = config.activebgcolor
            style['color'] = config.activeColor
          } else {
            style['border'] = '1px solid ' + config.bordercolor
            style['background-color'] = config.bgcolor
            style['color'] = config.color
          }
          style['font-size'] = config.fontSize + 'px'
          let h = config.rowheight || 30
          style['width'] = h * 1.1 + 'px'
          style['line-height'] = h + 'px'
          style['margin-right'] = config.paddingRight + 'px'
        }
        return style
      }
    },
    selected: {
      get: function () {
        return this.innerValue
      },
      set: function (newValue) {
        this.innerValue = newValue
      }
    },
    pages: function () {
      let items = {}
      if (this.pageCount <= this.pageRange) {
        for (let index = 0; index < this.pageCount; index++) {
          let page = {
            index: index,
            content: index + 1,
            selected: index === (this.selected - 1)
          }
          items[index] = page
        }
      } else {
        const halfPageRange = Math.floor(this.pageRange / 2)

        let setPageItem = index => {
          let page = {
            index: index,
            content: index + 1,
            selected: index === (this.selected - 1)
          }

          items[index] = page
        }

        let setBreakView = index => {
          let breakView = {
            disabled: true,
            breakView: true
          }

          items[index] = breakView
        }

        // 1st - loop thru low end of margin pages
        for (let i = 0; i < this.marginPages; i++) {
          setPageItem(i)
        }

        // 2nd - loop thru selected range
        let selectedRangeLow = 0
        if (this.selected - halfPageRange > 0) {
          selectedRangeLow = this.selected - 1 - halfPageRange
        }

        let selectedRangeHigh = selectedRangeLow + this.pageRange - 1
        if (selectedRangeHigh >= this.pageCount) {
          selectedRangeHigh = this.pageCount - 1
          selectedRangeLow = selectedRangeHigh - this.pageRange + 1
        }

        for (let i = selectedRangeLow; i <= selectedRangeHigh && i <= this.pageCount - 1; i++) {
          setPageItem(i)
        }

        // Check if there is breakView in the left of selected range
        if (selectedRangeLow > this.marginPages) {
          setBreakView(selectedRangeLow - 1)
        }

        // Check if there is breakView in the right of selected range
        if (selectedRangeHigh + 1 < this.pageCount - this.marginPages) {
          setBreakView(selectedRangeHigh + 1)
        }

        // 3rd - loop thru high end of margin pages
        for (let i = this.pageCount - 1; i >= this.pageCount - this.marginPages; i--) {
          setPageItem(i)
        }
      }
      return items
    }
  },
  components: {},
  created () {

  },
  mounted () {

  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs.pagerfilterElement) {
      this.$refs.pagerfilterElement.innerHTML = ''
    }
  },
  methods: {
    mouseOver () {
      this.mouseInAble = true
    },
    mouseOut () {
      this.mouseInAble = false
    },
    emitDefaultValue (first) {
      if (this.dataParam && this.dataParam.config) {
        if (this.id && this.id !== '') {
          let temgfs = storage.getItemObj(storage.VGFS) || []
          temgfs = temgfs.filter((e) => e.id !== this.id)
          temgfs = temgfs.filter((e) => e.id !== this.id + '_pagesize')
          temgfs.push({ id: this.id, key: this.dataParam.config.curpagekey, value: this.innerValue })
          temgfs.push({ id: this.id + '_pagesize', key: this.dataParam.config.curpagekey + '_pagesize', value: this.pagesize })
          storage.setItem(storage.VGFS, temgfs)
        }

        let dataJson = this.dataParam.dataJson || {}
        let attrs = dataJson.attrs || []
        attrs.forEach((e) => {
          if (e.key === 'defaultValue') {
            e.value = this.innerValue
          }
        })
        if (first) {
          return
        }
        if (this.mode === 'preview') {
          if (this.dataParam.config && this.dataParam.config.autoattach) {
            bus.$emit('changecomponentsfilter', { dashboardId: dataJson.dashboardId, ignoreself: true })
          }
        }
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam

      if (this.dataParam) {
        if (this.dataParam.dataJson) {
          this.id = this.dataParam.dataJson.id || ''
        }
        let config = this.dataParam.config || {}
        if (config.defaultValue) {
          this.innerValue = parseInt(config.defaultValue) || 1
        } else {
          this.innerValue = 1
        }

        if (config.pagesize) {
          this.pagesize = parseInt(config.pagesize) || 10
        } else {
          this.pagesize = 10
        }
        if (config.totalcount) {
          this.totalcount = parseInt(config.totalcount) || 0
        } else {
          this.totalcount = 0
        }
        if (this.totalcount > 0) {
          this.pageCount = parseInt((this.totalcount + this.pagesize - 1) / this.pagesize)
        } else {
          this.pageCount = 0
        }
        if (this.innerValue > this.pageCount) {
          this.innerValue = 1
        }
        this.autoLoop()
        this.emitDefaultValue(true)
      }
    },
    autoLoop () {
      let self = this
      if (self.$timer) {
        clearInterval(self.$timer)
        self.$timer = null
      }
      if (self.dataParam) {
        let config = self.dataParam.config || {}
        if (config.autoattach && config.autoLoop) {
          self.$timer = setInterval(() => {
            if (self.mouseInAble) {
              return
            }
            let v = self.selected + 1
            if (v > self.pageCount) {
              v = 1
            }
            self.handlePageSelected(v)
          }, config.autointerval * 1000)
        }
      }
    },
    onResize () {

    },
    handlePageSelected (selected) {
      if (this.selected === selected) return
      this.innerValue = selected
      this.$emit('input', selected)
      this.emitDefaultValue()
    },
    prevPage () {
      if (this.selected <= 1) return

      this.handlePageSelected(this.selected - 1)
    },
    nextPage () {
      if (this.selected >= this.pageCount) return

      this.handlePageSelected(this.selected + 1)
    },
    firstPageSelected () {
      return this.selected === 1
    },
    lastPageSelected () {
      return (this.selected === this.pageCount) || (this.pageCount === 0)
    },
    selectFirstPage () {
      if (this.selected <= 1) return

      this.handlePageSelected(1)
    },
    selectLastPage () {
      if (this.selected >= this.pageCount) return

      this.handlePageSelected(this.pageCount)
    }
  }
}
</script>

<style lang="scss" scoped>
.pagerfilter-chart {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  vertical-align: middle;
  z-index: 1;
  ul{
    width: 100%;
    list-style: none;
     display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: nowrap;
  }
  li{
    list-style: none;
    border-radius: 4px;
    text-align: center;
    cursor: pointer;
  }
  a {
    cursor: pointer;
    width: 100%;
    height: 100%;
    display: inline-block;
  }
  .disabled{
    cursor: not-allowed;
  }
}

</style>
