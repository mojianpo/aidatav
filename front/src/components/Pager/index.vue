<template>
  <div class="pager-chart"
       :ref="ref">
    <div class="bb"
         :style="bbStyle"></div>
    <ul :class="containerClass"
        :style="rootStyle"
        v-if="pagerType !=='1'"
        @mouseover="mouseOver()"
        @mouseout="mouseOut()">

      <li :class="[prevClass, firstPageSelected() ? disabledClass : '']"
          :style="pageStyle()">
        <a @click="prevPage()"
           @keyup.enter="prevPage()"
           :class="[prevLinkClass,'btn-p-n', firstPageSelected() ? disabledClass : '']"
           v-html="prevText"></a>
      </li>
      <template>
        <li v-for="page in pages"
            :key="page.index + '_key'"
            :class="[pageClass, page.selected ? activeClass : '', page.disabled ? disabledClass : '', page.breakView ? breakViewClass: '']"
            :style="pageStyle(page)">
          <a v-if="page.breakView"
             :class="[pageLinkClass, breakViewLinkClass]"
             style="cursor:auto;">
            {{ breakViewText }}
          </a>
          <a v-else-if="page.disabled"
             :class="pageLinkClass"
             style="cursor:not-allowd;">{{ page.content }}</a>
          <a v-else
             @click="handlePageSelected(page.index + 1)"
             @keyup.enter="handlePageSelected(page.index + 1)"
             :class="pageLinkClass">{{ page.content }}</a>
        </li>
      </template>
      <li :class="[nextClass, lastPageSelected() ? disabledClass : '']"
          :style="pageStyle()">
        <a @click="nextPage()"
           @keyup.enter="nextPage()"
           :class="[nextLinkClass,'btn-p-n', lastPageSelected() ? disabledClass : '']"
           v-html="nextText"></a>
      </li>
    </ul>
    <el-pagination v-else
                   ref="pagination"
                   :page-sizes="[10,30, 50, 100, 200, 300, 400, 500]"
                   layout="total, sizes, prev, pager, next"
                   :total.sync="totalCount"
                   :style="rootStyle"
                   :page-size.sync="ps"
                   :current-page.sync="selected"
                   :pager-count="5"
                   background
                   @size-change="handleSizeChange"
                   @current-change="handleCurrentChange"></el-pagination>
  </div>
</template>

<script>
import { Base64 } from 'js-base64'
import $ from 'jquery'

export default {
  name: 'Pager',
  props: {
    pagesize: Number,
    mergedColor: String,
    totalCount: Number,
    config: {
      type: Object,
      default: function () {
        return { activeColor: 'rgba(0, 225, 228, 1)', textColor: '#333' }
      },
    },
    curpage: {
      type: Number,
      default: 1,
    },
    pageRange: {
      type: Number,
      default: 3,
    },
    marginPages: {
      type: Number,
      default: 2,
    },
    prevText: {
      type: String,
      default: '‹',
    },
    nextText: {
      type: String,
      default: '›',
    },
    breakViewText: {
      type: String,
      default: '…',
    },
    containerClass: {
      type: String,
    },
    pageClass: {
      type: String,
    },
    pageLinkClass: {
      type: String,
    },
    prevClass: {
      type: String,
    },
    prevLinkClass: {
      type: String,
    },
    nextClass: {
      type: String,
    },
    nextLinkClass: {
      type: String,
    },
    breakViewClass: {
      type: String,
    },
    breakViewLinkClass: {
      type: String,
    },
    activeClass: {
      type: String,
      default: 'active',
    },
    disabledClass: {
      type: String,
      default: 'disabled',
    },
    firstLastButton: {
      type: Boolean,
      default: false,
    },
    firstButtonText: {
      type: String,
      default: '&lt;&lt;',
    },
    lastButtonText: {
      type: String,
      default: '&gt;&gt;',
    },
    hidePrevNext: {
      type: Boolean,
      default: false,
    },
    pagerType: {
      type: String,
      default: '0',
    },
  },
  watch: {
    curpage: {
      handler(val, oldVal) {
        this.selected = val
      },
      deep: true,
      immediate: true,
    },
    pagesize: {
      handler(val, oldVal) {
        this.ps = val
      },
      deep: true,
      immediate: true,
    },
    pagerType: {
      handler(val, oldVal) {
        let self = this
        setTimeout(() => {
          if (self.$refs.pagination && self.$refs.pagination.$el) {
            let el = self.$refs.pagination.$el
            $(el)
              .find('.el-pagination__total')
              .css('color', self.config.textColor)
            $(el)
              .find('.el-pagination__sizes')
              .css('color', self.config.textColor)
            $(el).find('.el-pager').css('color', self.config.textColor)
            $(el).find('.btn-prev').css('color', self.config.textColor)
            $(el).find('.btn-next').css('color', self.config.textColor)
            $(el).find('.btn-quickprev').css('color', self.config.textColor)
            $(el).find('.btn-quicknext').css('color', self.config.textColor)

            $(el).find('.el-input__inner').css('color', self.config.textColor)
            el.style.setProperty('--active-color', self.config.activeColor)
            el.style.setProperty('--normal-color', self.config.textColor)
            el.style.setProperty('--bg-color', self.mergedColor)
          }
        }, 50)
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      mouseInAble: false,
      selected: 1,
      ps: 10,
      ref: 'Pager',
    }
  },
  computed: {
    pageStyle() {
      return function (page) {
        let style = {}
        if (this.config) {
          let config = this.config || {}
          if (page && page.selected) {
            style['border'] = '1px solid ' + config.bordercolor
            style['background-color'] = config.activebgcolor
            style['color'] = config.activeColor
          } else {
            style['border'] = '1px solid ' + config.bordercolor
            style['background-color'] = config.bgcolor
            style['color'] = config.textColor
            style['cursor'] = 'pointer'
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
    bbStyle() {
      let style = {}
      if (this.mergedColor) {
        let c0 = this.mergedColor

        let bg = `<svg width="1120px" height="20px" viewBox="0 0 1120 20" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <title>分割线</title>
    <defs>
        <radialGradient cx="50%" cy="0%" fx="50%" fy="0%" r="100%" gradientTransform="translate(0.500000,0.000000),scale(0.017857,1.000000),rotate(90.000000),scale(1.000000,21.323965),translate(-0.500000,-0.000000)" id="radialGradient-1">
            <stop stop-color="${c0}" offset="0%"></stop>
            <stop stop-color="${c0}" stop-opacity="0" offset="100%"></stop>
        </radialGradient>
        <linearGradient x1="5.68950496%" y1="49.9999601%" x2="92.4062105%" y2="50.0000399%" id="linearGradient-2">
            <stop stop-color="${c0}" stop-opacity="0" offset="0%"></stop>
            <stop stop-color="${c0}" offset="50.4971591%"></stop>
            <stop stop-color="${c0}" stop-opacity="0" offset="100%"></stop>
        </linearGradient>
    </defs>
    <g id="容器云监控1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g id="系统总览-查询" transform="translate(-398.000000, -998.000000)">
            <g id="分割线" transform="translate(398.000000, 998.000000)">
                <rect id="矩形备份-4" fill-opacity="0.2" fill="url(#radialGradient-1)" x="0" y="0" width="1120" height="20"></rect>
                <rect id="矩形" fill="url(#linearGradient-2)" x="0" y="0" width="1120" height="1"></rect>
            </g>
        </g>
    </g>
</svg>`

        bg = 'data:image/svg+xml;base64,' + Base64.encode(bg)
        style['border'] = '1px solid transparent'
        style['border-image'] = 'url(' + bg + ') 1 fill'
      } else {
        style['display'] = 'none'
      }
      return style
    },
    rootStyle() {
      let style = {}

      if (this.config) {
        let config = this.config || {}
        style['justify-content'] = config.hdirect
        style['color'] = config.activeColor
      }
      return style
    },
    pageCount() {
      let pageCount = 0
      if (this.totalCount > 0) {
        pageCount = parseInt(
          (this.totalCount + this.pagesize - 1) / this.pagesize
        )
      } else {
        pageCount = 0
      }
      return pageCount
    },
    pages: function () {
      let items = {}
      if (this.pageCount <= this.pageRange) {
        for (let index = 0; index < this.pageCount; index++) {
          let page = {
            index: index,
            content: index + 1,
            selected: index === this.selected - 1,
          }
          items[index] = page
        }
      } else {
        const halfPageRange = Math.floor(this.pageRange / 2)

        let setPageItem = (index) => {
          let page = {
            index: index,
            content: index + 1,
            selected: index === this.selected - 1,
          }

          items[index] = page
        }

        let setBreakView = (index) => {
          let breakView = {
            disabled: true,
            breakView: true,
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

        for (
          let i = selectedRangeLow;
          i <= selectedRangeHigh && i <= this.pageCount - 1;
          i++
        ) {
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
        for (
          let i = this.pageCount - 1;
          i >= this.pageCount - this.marginPages;
          i--
        ) {
          setPageItem(i)
        }
      }
      return items
    },
  },
  components: {},
  created() {},
  mounted() {},
  beforeDestroy() {
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  methods: {
    mouseOver() {
      this.mouseInAble = true
    },
    mouseOut() {
      this.mouseInAble = false
    },
    lastPageSelected() {
      return this.selected === this.pageCount || this.pageCount === 0
    },
    firstPageSelected() {
      return this.selected === 1
    },
    emitDefaultValue(val, pagesize) {
      let data = { curpage: val, pagesize: pagesize }
      this.$emit('changepage', data)
    },
    onResize() {},
    handlePageSelected(selected) {
      this.selected = selected

      this.emitDefaultValue(selected, this.ps)
    },
    prevPage() {
      if (this.selected <= 1) return
      this.handlePageSelected(this.selected - 1)
    },
    nextPage() {
      if (this.selected + 1 > this.pageCount) return
      this.handlePageSelected(this.selected + 1)
    },
    handleCurrentChange(val) {
      this.selected = val
      this.handlePageSelected(this.selected)
    },
    handleSizeChange(val) {
      this.handlePageSelected(this.selected, val)
    },
  },
}
</script>

<style lang="scss" scoped>
:root {
  --active-color: #fff;
  --normal-color: #fff;
  --bg-color: #ccc;
}
.pager-chart {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  vertical-align: middle;
  z-index: 1;
  position: relative;
  .bb {
    height: 15px;
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    opacity: 1;
  }
  ul {
    width: 100%;
    list-style: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: nowrap;
    justify-content: center;
  }
  li {
    list-style: none;
    border-radius: 4px;
    text-align: center;
    cursor: pointer;
    width: 32px;
    height: 32px;
    margin: 0 4px;
  }
  a {
    width: 100%;
    height: 100%;
    display: inline-block;
    line-height: 32px;
  }
  .btn-p-n {
    font-size: 24px;
    line-height: 28px;
  }
  .disabled {
    cursor: not-allowed;
  }
}
::v-deep .el-pagination.is-background .el-pager li.number {
  color: var(--normal-color);
  background-color: var(--bg-color);
}
::v-deep .el-pagination.is-background .el-pager li.active {
  color: var(--active-color);
  background-color: var(--bg-color);
}
::v-deep .el-pagination.is-background .btn-prev {
  background-color: var(--bg-color) !important;
  color: var(--normal-color) !important;
}

::v-deep .el-pagination.is-background .btn-next {
  background-color: var(--bg-color) !important;
  color: var(--normal-color) !important;
}
::v-deep .el-pagination.is-background .btn-quicknext {
  background-color: var(--bg-color) !important;
  color: var(--normal-color) !important;
}
::v-deep .el-pagination.is-background .btn-quickprev {
  background-color: var(--bg-color) !important;
  color: var(--normal-color) !important;
}
</style>
