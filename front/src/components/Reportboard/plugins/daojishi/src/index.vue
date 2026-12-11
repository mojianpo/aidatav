<!--矩形边框-->
<template>
  <div
    class="qk-daojishi"
    :style="{
      '--textColor': daojishi.flipperTextColor,
      '--fontSize': daojishi.flipperWidth,
      '--lineHeight': daojishi.flipperHeight
    }"
  >
    <template v-if="daojishi.showDay" class="inlineBlock">
      <flipper
        :count="item"
        :width="daojishi.flipperWidth"
        :height="daojishi.flipperHeight"
        :front-color="daojishi.flipperTextColor"
        :back-color="daojishi.flipperBgColor"
        :radius="5"
        :flip-type="'down'"
        :duration="450 / 1000"
        v-for="(item, index) in daysFlipperData"
        :key="index"
        class="d-block"
      />
      <div v-if="daojishi.style === '时分秒'" class="textColor">天</div>
      <div
        :style="{
          color: daojishi.clonColor,
          fontSize: `${daojishi.clonFontSize}px`
        }"
        v-else
      >
        :
      </div>
    </template>
    <div class="inlineBlock">
      <flipper
        :count="item"
        :width="daojishi.flipperWidth"
        :height="daojishi.flipperHeight"
        :front-color="daojishi.flipperTextColor"
        :back-color="daojishi.flipperBgColor"
        :radius="5"
        :flip-type="'down'"
        :duration="450 / 1000"
        v-for="(item, index) in hoursFlipperData"
        :key="index"
        class="d-block"
      />
      <div v-if="daojishi.style === '时分秒'" class="textColor">时</div>
      <div
        :style="{
          color: daojishi.clonColor,
          fontSize: `${daojishi.clonFontSize}px`
        }"
        v-else
      >
        :
      </div>
    </div>
    <div class="inlineBlock">
      <flipper
        :count="item"
        :width="daojishi.flipperWidth"
        :height="daojishi.flipperHeight"
        :front-color="daojishi.flipperTextColor"
        :back-color="daojishi.flipperBgColor"
        :radius="5"
        :flip-type="'down'"
        :duration="450 / 1000"
        v-for="(item, index) in minutesFlipperData"
        :key="index"
        class="d-block"
      />
      <div v-if="daojishi.style === '时分秒'" class="textColor">分</div>
      <div
        :style="{
          color: daojishi.clonColor,
          fontSize: `${daojishi.clonFontSize}px`
        }"
        v-else
      >
        :
      </div>
    </div>
    <div class="inlineBlock">
      <flipper
        :count="item"
        :width="daojishi.flipperWidth"
        :height="daojishi.flipperHeight"
        :front-color="daojishi.flipperTextColor"
        :back-color="daojishi.flipperBgColor"
        :radius="5"
        :flip-type="'down'"
        :duration="450 / 1000"
        v-for="(item, index) in secondsFlipperData"
        :key="index"
        class="d-block"
      />
      <div v-if="daojishi.style === '时分秒'" class="textColor">秒</div>
    </div>
  </div>
</template>

<script>
/*eslint-disable */
import Flipper from './Flipper.vue'
export default {
  name: 'QkDaojishi', // 这个名字很重要，它就是未来的标签名
  components: {
    Flipper
  },
  props: {
    daojishi: {
      type: Object,
      default: () => {
        return {
          endDate: new Date().getTime(),
          style: '时分秒',
          showDay: false,
          flipperWidth: 20,
          flipperHeight: 30,
          flipperBgColor: 'rgba(22,41,62,1)',
          flipperTextColor: 'rgba(74,158,248,1)',
          clonColor: 'rgba(0,0,0,1)',
          clonFontSize: 10
        }
      }
    }
  },
  watch: {
    'daojishi.endDate': {
      handler(newVal, oldVal) {
        this.updateTotalDuration()
      },
      deep: true,
      immediate: true
    }
  },
  data() {
    return {
      defaultStyle: {
        height: 40
      },
      daysFlipperData: [],
      hoursFlipperData: [],
      minutesFlipperData: [],
      secondsFlipperData: []
    }
  },
  created() {
    this.updateTotalDuration()
  },
  mounted() {},
  methods: {
    updateTotalDuration() {
      if (this.daojishi.$timer) {
        clearInterval(this.daojishi.$timer)
        this.daojishi.$timer = null
      }
      let v = new Date(this.daojishi.endDate).getTime() - new Date().getTime()
      if (isNaN(v) || v <= 0) {
        v = 0
      }
      this.daojishi.totalDuration = v
      this.daojishi.$timer = setInterval(() => {
        this.daojishi.totalDuration = this.daojishi.totalDuration - 1 * 1000
        this._updateTotalDuration()
      }, 1000)
      this._updateTotalDuration()
    },
    _updateTotalDuration() {
      let v = this.daojishi.totalDuration
      if (v <= 0) {
        this.updateDatasetHandler(0, 0, 0)
        if (this.daojishi.$timer) {
          clearInterval(this.daojishi.$timer)
          this.daojishi.$timer = null
        }
      } else {
        let days = Math.floor(v / (24 * 3600 * 1000))
        let leave1 = v % (24 * 3600 * 1000)
        let hours = Math.floor(leave1 / (3600 * 1000))

        let leave2 = leave1 % (3600 * 1000)
        let minutes = Math.floor(leave2 / (60 * 1000))

        let leave3 = leave2 % (60 * 1000)
        let seconds = Math.round(leave3 / 1000)
        this.updateDatasetHandler(days * 24 + hours, minutes, seconds)
      }
    },
    updateDatasetHandler(hours, minutes, seconds) {
      const days = Math.floor(hours / 24)
      this.daysFlipperData = this.getFlipperData(days)
      this.hoursFlipperData = this.getFlipperData(hours % 24)
      this.minutesFlipperData = this.getFlipperData(minutes)
      this.secondsFlipperData = this.getFlipperData(seconds)
    },
    getFlipperData(val) {
      const len = Math.max(val.toString().length, 2)
      return val
        .toString()
        .padStart(len, '0') // 左侧填充|右对齐
        .split('') // 转数组
    }
  }
}
</script>
<style lang="scss" scoped>
.qk-daojishi {
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 100%;
  overflow: hidden;

  .textColor {
    font-size: calc(var(--fontSize) * 1px);
    line-height: calc(var(--lineHeight) * 1px);
    color: var(--textColor);
  }
}

.d-block {
  display: block;

  &:nth-child(2) {
    margin: 0 4px;
  }
}

.inlineBlock {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
