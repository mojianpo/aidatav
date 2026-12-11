<template>
  <div class="star" :title="score">
 <template ><slot></slot></template><span v-for="(itemClass, index) in itemClasses" :key="index" :style="xingxingStyle(itemClass)" :class="xingxingClass(itemClass)" class="star-item iconfont"></span>
  </div>
</template>

<script>

export default {
  props: {
    size: {
      type: Number
    },
    score: {
      type: Number
    },
    color: {
      type: String
    },
    activeColor: {
      type: String
    },
    LENGTH: {
      type: Number
    }
  },
  computed: {
    xingxingClass () {
      return function (itemClass) {
        if (itemClass === 'star-half') {
          return 'bes-banxing'
        } else if (itemClass === 'star-off') {
          return 'bes-kongxing'
        } else {
          return 'bes-xingxing'
        }
      }
    },
    xingxingStyle () {
      return function (itemClass) {
        let style = {}
        style['font-size'] = this.starType + 'px'
        if (itemClass === 'star-on' || itemClass === 'star-half') {
          style['color'] = this.activeColor
        } else {
          style['color'] = this.color
        }
        return style
      }
    },
    starType () {
      let size = this.size
      if (!size) {
        size = 14
      }
      return size
    },
    itemClasses () {
      let result = []
      let score = Math.floor(this.score * 2) / 2
      let hasDecimal = score % 1 !== 0
      let integer = Math.floor(score)
      for (let i = 0; i < integer && i < this.LENGTH; i++) {
        result.push('star-on')
      }
      if (hasDecimal && result.length < this.LENGTH) {
        result.push('star-half')
      }
      while (result.length < this.LENGTH) {
        result.push('star-off')
      }
      return result
    }
  }
}
</script>

<style scoped>
.star{
  text-align: center;
  overflow: hidden;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}
.star-item{
  align-self: stretch;
  display: inline-block;
  margin-right: 2px;
}
.star-item:last-child{
  margin-right: 0;
}
</style>
