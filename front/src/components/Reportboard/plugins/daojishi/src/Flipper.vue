<template>
  <div
    ref="chartRef"
    class="go-Flipper"
    :class="[flipType, { go: isFlipping }]"
    :style="{
      '--frontColor': frontColor,
      '--backColor': backColor,
      '--radius': radius,
      '--width': width,
      '--height': height,
      '--duration': duration
    }"
  >
    <div class="digital front" :data-front="frontTextFromData" />
    <div class="digital back" :data-back="backTextFromData" />
  </div>
</template>
<script>
/*eslint-disable */
export default {
  name: 'Flipper',
  props: {
    flipType: {
      type: String,
      default: () => {
        return 'down'
      }
    },
    count: {
      type: [Number, String],
      default: '0'
    },
    duration: {
      type: Number,
      default: 600
    },
    width: {
      type: Number,
      default: 200
    },
    height: {
      type: Number,
      default: 100
    },
    radius: {
      type: Number,
      default: 10
    },
    frontColor: {
      type: String,
      default: '#ffffff'
    },
    backColor: {
      type: String,
      default: '#000000'
    }
  },
  watch: {
    count: {
      handler(newVal, oldVal) {
        this.flip(oldVal, newVal)
      },
      deep: true,
      immediate: true
    }
  },
  data() {
    return {
      frontTextFromData: '0',
      backTextFromData: '0',
      isFlipping: false
    }
  },
  created() {},
  methods: {
    flip(front, back) {
      // 如果处于翻转中，则不执行
      if (this.isFlipping) {
        return
      }
      // 设置翻盘前后数据
      this.backTextFromData = back || '0'
      this.frontTextFromData = front || '0'

      // 设置翻转状态为true
      this.isFlipping = true

      // 翻牌结束的行为
      setTimeout(() => {
        this.isFlipping = false // 设置翻转状态为false
        this.frontTextFromData = back
      }, this.duration)
    },
    isNumber(str) {
      return /^\d+$/.test(str)
    }
  }
}
</script>
<style lang="scss" scoped>
$frontColor: var(--frontColor);
$backColor: var(--backColor);
$radius: calc(var(--radius) * 1px);
$width: calc(var(--width) * 1px);
$height: calc(var(--height) * 1px);
$perspective: calc(var(--height) * 2px);
$shadowColor: #000000;
$lineColor: #4a9ef8;

// #region 动画效果
@keyframes frontFlipDown {
  0% {
    transform: perspective($perspective) rotateX(0deg);
  }

  100% {
    transform: perspective($perspective) rotateX(-180deg);
  }
}

@keyframes backFlipDown {
  0% {
    transform: perspective($perspective) rotateX(180deg);
  }

  100% {
    transform: perspective($perspective) rotateX(0deg);
  }
}

@keyframes frontFlipUp {
  0% {
    transform: perspective($perspective) rotateX(0deg);
  }

  100% {
    transform: perspective($perspective) rotateX(180deg);
  }
}

@keyframes backFlipUp {
  0% {
    transform: perspective($perspective) rotateX(-180deg);
  }

  100% {
    transform: perspective($perspective) rotateX(0deg);
  }
}

// #endregion

.go-Flipper {
  display: inline-block;
  position: relative;
  width: $width;
  height: $height;
  line-height: $height;
  border: solid 1px $backColor;
  border-radius: $radius;
  background: $frontColor;
  font-size: $width;
  color: $frontColor;
  box-shadow: 0 0 6px rgba($color: $shadowColor, $alpha: 0.5); // 阴影部分
  text-align: center;
  // font-family: 'Helvetica Neue';

  .digital {
    &::before,
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      background: $backColor;
      overflow: hidden;
      box-sizing: border-box;
    }
  }

  .front {
    &::before,
    &::after {
      content: attr(data-front) !important;
    }
  }

  .back {
    &::before,
    &::after {
      content: attr(data-back) !important;
    }
  }

  .digital {
    &::before {
      top: 0;
      bottom: 50%;
      border-radius: $radius $radius 0 0;
      border-bottom: solid 1px rgba($color: $lineColor, $alpha: 0.3); // 中间线颜色
    }
  }

  .digital {
    &::after {
      top: 50%;
      bottom: 0;
      border-radius: 0 0 $radius $radius;
      line-height: 0;
    }
  }

  /*向下翻*/
  &.down .front {
    &::before {
      z-index: 3;
    }
  }

  &.down .back {
    &::after {
      z-index: 2;
      transform-origin: 50% 0%;
      transform: perspective($perspective) rotateX(180deg);
    }
  }

  &.down .front {
    &::after {
      z-index: 1;
    }
  }

  &.down .back {
    &::before {
      z-index: 1;
    }
  }

  &.down.go .front {
    &::before {
      transform-origin: 50% 100%;
      animation: frontFlipDown 0.45s ease-in-out both;
      box-shadow: 0 -2px 6px rgba($color: $lineColor, $alpha: 0.3);
      backface-visibility: hidden;
    }
  }

  &.down.go .back {
    &::after {
      animation: backFlipDown 0.45s ease-in-out both;
    }
  }

  /*向上翻*/
  &.up .front {
    &::after {
      z-index: 3;
    }
  }

  &.up .back {
    &::before {
      z-index: 2;
      transform-origin: 50% 100%;
      transform: perspective($perspective) rotateX(-180deg);
    }
  }

  &.up .front {
    &::before {
      z-index: 1;
    }
  }

  &.up .back {
    &::after {
      z-index: 1;
    }
  }

  &.up.go .front {
    &::after {
      transform-origin: 50% 0;
      animation: frontFlipUp 0.45s ease-in-out both;
      box-shadow: 0 2px 6px rgba($color: $lineColor, $alpha: 0.3);
      backface-visibility: hidden;
    }
  }

  &.up.go .back {
    &::before {
      animation: backFlipUp 0.45s ease-in-out both;
    }
  }
}
</style>
