<template>
    <div>
      <div class="flip down" v-for="(item, index) in datas" :key="item+index" :id="`flip${index}`" :ref="`flip${index}`" :style="fontstyle(index)">
          <div class="digital front number" ></div>
          <div class="digital back number" ></div>
          <span style="visibility: hidden;">0</span>
      </div>
    </div>
</template>

<script>
export default {
  name: 'flipnumber',
  props: {
    options: {
      type: Object,
      default: function () {
        return {
          number: 111,
          minlen: 3,
          color: 'rgb(0, 230, 118)',
          bgcolor: '#333435',
          fontSize: 60
        }
      }
    }
  },
  computed: {
    fontstyle () {
      return function (index) {
        let style = {}
        let parentindex = this.options.index
        let color = this.options.color || 'rgb(0, 230, 118)'
        let bgColor = '#333435'
        style['color'] = color
        // console.log(document.styleSheets[0])
        let dr2 = document.styleSheets[0].cssRules
        for (let i = 0; i <= dr2.length; i++) {
          if (!(dr2[i] instanceof CSSStyleRule)) {
            continue
          }
          if (dr2[i].selectorText === `#flipstyle${parentindex} #flip${index} .digital::before, #flipstyle${parentindex} #flip${index} .digital::after`) {
            document.styleSheets[0].deleteRule(i)
            i--
          }
        }
        style['font-size'] = this.options.fontSize + 'px'
        document.styleSheets[0].insertRule(`#flipstyle${parentindex} #flip${index} .digital::before, #flipstyle${parentindex} #flip${index} .digital::after {background: ${bgColor}}`, 0)
        document.styleSheets[0].insertRule(`#flipstyle${parentindex} #flip${index} .digital::before, #flipstyle${parentindex} #flip${index} .digital::after {box-shadow: ${color} 0 0 0.06em 0.06em inset}`, 0)
        return style
      }
    }
  },
  data: function () {
    return {
      datas: []
    }
  },
  mounted () {
    // this.run()
  },
  methods: {
    getDom (index) {
      let flip = 'flip' + index
      return this.$refs[flip][0]
    },
    flipUp (flip, count, nextCount) {
      if (flip) {
      // flip.querySelector('.front').setAttribute('class', 'digital front number' + count)
        flip.querySelector('.back').setAttribute('class', 'digital back number' + nextCount)
        flip.setAttribute('class', 'flip up go')

        flip.getElementsByTagName('span')[0].innerHTML = nextCount
        setTimeout(function () {
          flip.setAttribute('class', 'flip up')
          flip.querySelector('.front').setAttribute('class', 'digital front number' + nextCount)
        }, 3000)
      }
    },
    run () {
      this.datas = this.options.number.toString().split('') // new Date().getTime().toString().substring(10, 14).split('')
      if (this.datas.length < this.options.minlen) {
        let push = new Array(this.options.minlen - this.datas.length).fill(0)
        this.datas.unshift(...push)
      }
      // let oldindex = this.options.index
      setTimeout(() => {
        this.datas.forEach((e, i) => {
          let count = 0
          // if (this.olddatas.length > 0) {
          //   count = this.olddatas[oldindex].statisticount.toString().split('')[i]
          // }
          let fp = null
          // count = parseInt(this.getDom(i).getElementsByTagName('span')[0].innerHTML)
          fp = this.getDom(i)
          this.flipUp(fp, count, e)
        })
      }, 1000)
    }
  }
}
</script>
<style>
 .flip.up .front:after {
        z-index: 3;
    }
  .flip.up .back:before {
      z-index: 2;
      transform-origin: 50% 100%;
      transform: perspective(160px) rotateX(-180deg);
  }
  .flip.up .front:before,.up .back:after {
      z-index: 1;
  }
  .flip.up.go .front:after {
      transform-origin: 50% 0;
      animation: frontFlipUp 1.8s ease-in-out both;
      box-shadow: 0 2px 6px rgba(255, 255, 255, 0.3);
      backface-visibility: hidden;
  }
  .flip.up.go .back:before {
      animation: backFlipUp 1.8s ease-in-out both;
  }
    @keyframes frontFlipUp {
        0% {
            transform: perspective(160px) rotateX(0deg);
        }

        100% {
            transform: perspective(160px) rotateX(180deg);
        }
    }

    @keyframes backFlipUp {
        0% {
            transform: perspective(160px) rotateX(-180deg);
        }

        100% {
            transform: perspective(160px) rotateX(0deg);
        }
    }
</style>
<style lang="scss" scoped>
  .flip {
    display: inline-block;
    position: relative;
    margin-right: 5px;
    width: 1em;
    height: 1.5em;
    line-height: 1.5em;
    border-radius: .2em;
    background: transparent;
    color: rgb(0, 230, 118);
    // box-shadow: inset 1px 1px .1em rgba(0, 230, 118, .5);
    text-align: center;
    .digital:before,.digital:after {
        content: "";
        position: absolute;
        left: 0;
        right: 0;
        // background: attr(data-bgcolor);
        overflow: hidden;
        box-sizing: border-box;
    }
    .digital:before {
        top: 0;
        bottom: 50%;
        border-radius: .2em .2em .13em .13em;
        border-bottom: solid 1px #666;
    }
    .digital:after {
        top: 50%;
        bottom: 0;
        border-radius: .13em .13em .2em .2em;
        line-height: 0;
    }
    // .up .front:after {
    //     z-index: 3;
    // }
    // .up .back:before {
    //     z-index: 2;
    //     transform-origin: 50% 100%;
    //     transform: perspective(160px) rotateX(-180deg);
    // }
    // .up .front:before,.up .back:after {
    //     z-index: 1;
    // }
    // .up.go .front:after {
    //     transform-origin: 50% 0;
    //     animation: frontFlipUp 0.6s ease-in-out both;
    //     box-shadow: 0 2px 6px rgba(255, 255, 255, 0.3);
    //     backface-visibility: hidden;
    // }
    // .up.go .back:before {
    //     animation: backFlipUp 0.6s ease-in-out both;
    // }
    .number0:before,
    .number0:after {
        content: "0";
    }

    .number1:before,
    .number1:after {
        content: "1";
    }

    .number2:before,
    .number2:after {
        content: "2";
    }

    .number3:before,
    .number3:after {
        content: "3";
    }

    .number4:before,
    .number4:after {
        content: "4";
    }

    .number5:before,
    .number5:after {
        content: "5";
    }

    .number6:before,
    .number6:after {
        content: "6";
    }

    .number7:before,
    .number7:after {
        content: "7";
    }

    .number8:before,
    .number8:after {
        content: "8";
    }

    .number9:before,
    .number9:after {
        content: "9";
    }
  }
  .flip:last-child {
    margin-right: 0;
  }

</style>
