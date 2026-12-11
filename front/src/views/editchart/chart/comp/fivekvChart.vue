<template>
  <div style="position: relative;width: 100%;height: 100vh;display:flex;justify-content: center;"
       :class="`fivekv-chart theme-${dataParam.themeId}`"
       :ref="ref"
       @mousemove="uimouseenter($event)">
    <div style="pointer-events: none;z-index: 2;width: 100%;transform: scale(0.9);height: 100%;margin: 0 auto;position:absolute;display: grid;grid-template-columns: repeat(5, 20%);grid-template-rows: 100%;">
      <div style="pointer-events: auto;z-index: 2;width: 100%;height: 100%;text-align: center;">
        <div class="bpos0"
             v-if="!data[4][0].hide"
             :style="`height: ${actualrate}%;position:relative;top: 40%;border: 1px solid transparent;border-image: url('${fivekvappimg}') 0 fill;cursor:pointer;`"
             @click="interaction(data[4][0],$event)">
          <div :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;position: absolute;top: -20%;`">{{data[4][0].name}}</div>
          <div :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 100%;position: absolute;top: 15%;`">{{data[4][0].value}}</div>
        </div>
      </div>
      <div style="pointer-events: auto;z-index: 2;width: 100%;height: 100%;text-align: center;">
        <div class="bpos1"
             v-if="!data[4][1].hide"
             :style="`height: ${actualrate}%;position:relative;top: 72%;border: 1px solid transparent;border-image: url('${fivekvappimg}') 0 fill;cursor:pointer;`"
             @click="interaction(data[4][1],$event)">
          <div :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;position: absolute;top: -20%;`">{{data[4][1].name}}</div>
          <div :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 100%;position: absolute;top: 15%;`">{{data[4][1].value}}</div>
        </div>
      </div>
      <div style="pointer-events: auto;z-index: 2;width: 100%;height: 100%;text-align: center;">
        <div class="bpos2"
             v-if="!data[4][2].hide"
             :style="`height: ${actualrate}%;position:relative;top: 80%;border: 1px solid transparent;border-image: url('${fivekvappimg}') 0 fill;cursor:pointer;`"
             @click="interaction(data[4][2],$event)">
          <div :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;position: absolute;top: -20%;`">{{data[4][2].name}}</div>
          <div :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 100%;position: absolute;top: 15%;`">{{data[4][2].value}}</div>
        </div>
      </div>
      <div style="pointer-events: auto;z-index: 2;width: 100%;height: 100%;text-align: center;">
        <div class="bpos3"
             :style="`height: ${actualrate}%;position:relative;top: 72%;border: 1px solid transparent;border-image: url('${fivekvappimg}') 0 fill;cursor:pointer;`"
             @click="interaction(data[4][3],$event)">
          <div v-if="!data[4][3].hide"
               :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;position: absolute;top: -20%;`">{{data[4][3].name}}</div>
          <div v-if="!data[4][3].hide"
               :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 100%;position: absolute;top: 15%;`">{{data[4][3].value}}</div>
        </div>
      </div>
      <div style="pointer-events: auto;z-index: 2;width: 100%;height: 100%;text-align: center;">
        <div class="bpos4"
             :style="`height: ${actualrate}%;position:relative;top: 40%;border: 1px solid transparent;border-image: url('${fivekvappimg}') 0 fill;cursor:pointer;`"
             @click="interaction(data[4][4],$event)">
          <div v-if="!data[4][4].hide"
               :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;position: absolute;top:-20%;`">{{data[4][4].name}}</div>
          <div v-if="!data[4][4].hide"
               :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 100%;position: absolute;top: 15%;`">{{data[4][4].value}}</div>
        </div>
      </div>
    </div>
    <div style="pointer-events: none;z-index: 2;width: 100%;height: 100%;position:absolute;display: flex;justify-content: center;">
      <div style="pointer-events: auto;position:relative;top: 7%;width: 113px;height: 113px;cursor:pointer;"
           @click="interaction(data[0],$event)">
        <div :style="`position:relative;top: 10%; display: flex;flex-direction: column;justify-content: center;text-align: center;width: 108px;height: 108px;border-radius: 50%;border: 4px solid ${valueColor};box-shadow: inset 0px 0px 15px 2px ${valueColor};cursor:pointer;`">
          <div :style="`height: 60%;font-size: ${bigfont};color: ${valueColor};font-weight: bold;width: 100%;display: flex;justify-content: center;`">
            <div style="align-self: flex-end;">{{data[0][1]}}</div>
          </div>
          <div :style="`height: 50%;font-size: ${smallfont};color: ${fivefcolor};width: 100%;display: flex;justify-content: center;`">
            <div style="align-self: center;padding: 5px;">{{data[0][0]}}</div>
          </div>

          <div :style="`width: 100%;height: 100%;position: absolute;left: 0;right: 0;top: 0;bottom: 0;margin: auto;border: 6px solid ${valueColor};border-radius: 50%;animation: fivekvwaterCircle 3s ease-out infinite;`">

          </div>
          <div :style="`width: 100%;height: 100%;position: absolute;left: 0;right: 0;top: 0;bottom: 0;margin: auto;border: 6px solid ${valueColor};border-radius: 50%;animation: fivekvwaterCircle2 3s ease-out infinite;`">

          </div>
        </div>

      </div>
    </div>
    <div style="pointer-events: none;z-index: 2;width: 100%;height: 100%;position:absolute;display: flex;justify-content: center;align-items: center;">
      <div style="pointer-events: none;z-index: 2;width: 100%;height: 100%;position:absolute;display: flex;justify-content: center;align-items: center;">
        <div class="lighttop"
             :style="`width: 40%;height: 38.79%;border: 1px solid transparent;border-image: url('${fivekvlight}') 0 fill;position: relative;`">
        </div>
      </div>
      <div class="line-fs-fivekv"
           style="width: 2px;height: 25.22%;position: relative;left: 2px;"></div>
      <div class="towerbottom"
           :style="`pointer-events: auto;text-align:center;align-items: center;position: relative;width: 40%;height: 25.22%;border: 1px solid transparent;border-image: url('${fivekvcenter}') 0 fill;display: flex;justify-content: center;flex-direction: column;cursor:pointer;`">
        <div :style="`height: 20%;font-size: ${smallfont};color: ${fivefcolor};font-weight: bold;width: 100%;text-align: center;display: flex;justify-content: center;`">
          <div style="z-index: 3;align-self: flex-end;"
               @click="interaction(data[1],$event)">{{data[1][0]}}</div>
        </div>
        <div style="display:flex;height:50%;width:72%;justify-content: space-around;padding-top: 8px;">
          <div :style="`height: 50%;z-index: 3;font-size: ${smallfont};color: ${fivevcolor};font-weight: bold;width: 30%;text-align: center;display: flex;flex-direction: column;justify-content: center;`"
               @click="interaction(data[2],$event)">
            <div style="z-index: 3;align-self: center;margin-bottom: 0%;">{{data[2][1]}}</div>
            <div>{{(lrtitle[0] || '')+' '}}</div>
          </div>
          <div :style="`height: 50%;font-size: ${mediumfont};color: ${fivevcolor};font-weight: bold;width: 15%;text-align: center;display: flex;justify-content: center;`">
            <div style="z-index: 3;align-self: center;margin-bottom: 10%;"
                 @click="interaction(data[1],$event)">{{formatRate(data[1][1])}}{{rateUnit}}</div>
          </div>
          <div :style="`height: 50%;z-index: 3;font-size: ${smallfont};color: ${fivevcolor};font-weight: bold;width: 30%;text-align: center;display: flex;flex-direction: column;justify-content: center;`"
               @click="interaction(data[3],$event)">
            <div style="z-index: 3;align-self: center;margin-bottom: 0%;">{{data[3][1]}}</div>
            <div>{{(lrtitle[1] || '')+' '}}</div>
          </div>
        </div>
        <div class="line-fs-fivekv"
             style="width: 2px;text-align: center;width: 100%;height: 100%;position:absolute;z-index: 2;"></div>
      </div>
      <div class="line-fs-fivekv"
           style="width: 2px;height: 25.22%;position: relative;right: 2px;"></div>
    </div>
    <!-- <div style="pointer-events: none;z-index: 2;width: 100%;height: 100%;position:absolute;display: flex;justify-content: center;align-items: center;">
      <div class="lighttop"
           :style="`width: 40%;height: 38.79%;border: 1px solid transparent;border-image: url('${fivekvlight}') 0 fill;position: relative;`">
      </div>
    </div> -->

    <div class="svgpath"
         style="width: 100%;height: 100%;z-index: 1;position: relative;"></div>

    <div class="tooltip"
         ref="tooltip"
         style="opacity: 0;">
    </div>
  </div>
</template>

<script>
import { deepMerge, deepClone, numberGolbalFormat } from '@/utils/index'
import DigitalFlop from '@/components/DigitalFlop/index.vue'
import autoResize from '@/mixin/autoResize'
import fivekvlight from '@/assets/images/fivekvlight.png'
import defaultFivekvlight from '@/assets/images/defaultFivekvlight.png'
import fivekvcenter from '@/assets/images/fivekvcenter.svg'
import fivekvapp from '@/assets/images/fivekvapp.png'
import fivekvappWhite from '@/assets/images/fivekvapp_white.svg'
export default {
  name: 'fivekvChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  data () {
    return {
      lrtitle: [],
      actualrate: 12,
      lightbottom: 0,
      defaultConfig: {},
      mergedConfig: {},
      data: [
        ['', null],
        ['', null],
        ['', null],
        ['', null],
        [
          { name: '', value: null },
          { name: '', value: null },
          { name: '', value: null },
          { name: '', value: null },
          { name: '', value: null }
        ]
      ],
      fivekvlight: null,
      fivekvcenter: fivekvcenter,
      fivekvappimg: fivekvapp,
      fivekvHeight: 0,
      fivekvWidth: 0,
      dataParam: {},
      tooltip: null,
      x: 0,
      y: 0,
      ref: 'fivekvchart'
    }
  },
  computed: {
    valueColor () {
      let color = 'blue'
      if (this.mergedConfig && this.mergedConfig.valueColor) {
        color = this.mergedConfig.valueColor
      }
      return color
    },
    rateUnit () {
      let rateUnit = ''
      if (this.mergedConfig && this.mergedConfig.rateUnit) {
        rateUnit = this.mergedConfig.rateUnit
      }
      return rateUnit
    },
    fivevcolor () {
      let color = ''
      if (this.mergedConfig && this.mergedConfig.fivevcolor) {
        color = this.mergedConfig.fivevcolor
      }
      return color
    },
    fivefcolor () {
      let color = ''
      if (this.mergedConfig && this.mergedConfig.fivefcolor) {
        color = this.mergedConfig.fivefcolor
      }
      return color
    },
    smallfont () {
      let font = 0
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        font = this.mergedConfig.fontSize
      }
      return font + 'px'
    },
    mediumfont () {
      let font = 0
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        font = this.mergedConfig.fontSize * 1.5
      }
      return font + 'px'
    },
    bigfont () {
      let font = 0
      if (this.mergedConfig && this.mergedConfig.fontSize) {
        font = this.mergedConfig.fontSize * 2
      }
      return font + 'px'
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  },
  watch: {},
  components: {
    DigitalFlop
  },
  created () {
    // let fivekvappimg = fivekvapp
    // if (fivekvappimg.startsWith('/')) {
    //   fivekvappimg = window.g.vue_app_url + fivekvappimg
    // }
    // console.log(fivekvappimg)
    // if (fivekvappimg.indexOf('http:') === 0) {
    //   fivekvappimg = urlImageToBase64(fivekvappimg)
    // }
    // this.fivekvapp = fivekvappimg
    // let fivekvlightimg = fivekvlight
    // if (fivekvlightimg.startsWith('/')) {
    //   fivekvlightimg = window.g.vue_app_url + fivekvlightimg
    // }
    // if (fivekvlightimg.indexOf('http:') === 0) {
    //   fivekvlightimg = urlImageToBase64(fivekvlightimg)
    // }
    // this.fivekvlight = fivekvlightimg
    // let fivekvcenterimg = fivekvcenter
    // if (fivekvcenterimg.startsWith('/')) {
    //   fivekvcenterimg = window.g.vue_app_url + fivekvcenterimg
    // }
    // if (fivekvcenterimg.indexOf('http:') === 0) {
    //   fivekvcenterimg = urlImageToBase64(fivekvcenterimg)
    // }
    // this.fivekvcenter = fivekvcenterimg
  },
  mounted () {
    this.$nextTick(() => {
      let t = this.$refs['fivekvchart'].getElementsByClassName('lighttop')
      if (t && t.length > 0) {
        this.lightbottom = t[0].getBoundingClientRect().bottom
      }
    })
  },
  methods: {
    chartclick () {},
    formatRate (v) {
      let tem = v
      if (tem) {
        tem = parseFloat(tem.toFixed(2))
      }
      return tem
    },
    imagealign () {
      this.$nextTick(() => {
        // setTimeout(() => {
        this.fivekvWidth = this.$refs['fivekvchart'].offsetWidth || 0
        this.fivekvHeight = this.$refs['fivekvchart'].offsetHeight || 0
        // let resizeObserver = new ResizeObserver(
        // throttle(() => {
        if (this.$refs['fivekvchart']) {
          let $el = this.$refs['fivekvchart']
          this.fivekvWidth = $el.offsetWidth || 0
          this.fivekvHeight = $el.offsetHeight || 0
          this.svgPath([
            $el.getBoundingClientRect().width / 2,
            $el.getBoundingClientRect().height / 2
          ])
          // let y =
          //       $el
          //         .getElementsByClassName('towerbottom')[0]
          //         .getBoundingClientRect().bottom - 8
          // y
          // $el.getElementsByClassName('lighttop')[0].style.bottom = this.lightbottom

          $el.getElementsByClassName('lighttop')[0].style.top =
            '-' +
            $el.getElementsByClassName('towerbottom')[0].getBoundingClientRect()
              .height /
              3.82 +
            'px'
          // '-' + ($el
          //   .getElementsByClassName('lighttop')[0]
          //   .getBoundingClientRect().bottom - y) + 'px'
        }
        // }, 50)
        // )
        // resizeObserver.observe(this.$refs['fivekvchart'])
        // }, 200)
      })
    },
    onResize () {
      let rate = 1.196

      this.actualrate =
        12 *
        (this.$refs[this.ref].getBoundingClientRect().width /
          this.$refs[this.ref].getBoundingClientRect().height /
          rate)

      this.imagealign()
    },
    resizeWin () {
      // 610/510
      this.onResize()
    },
    svgPath (centerxy) {
      let mx = ''
      let my = ''
      let cx0 = ''
      let cy0 = ''
      let cx1 = ''
      let cy1 = ''
      let cx2 = ''
      let cy2 = ''
      let smx = ''
      let smy = ''
      let scx0 = ''
      let scy0 = ''
      let $el = this.$refs['fivekvchart']
      let bpos0
      let bpos1
      let bpos2
      let bpos3
      let bpos4
      if (
        $el.getElementsByClassName('bpos0') &&
        $el.getElementsByClassName('bpos0')[0]
      ) {
        bpos0 = [
          $el.getElementsByClassName('bpos0')[0].offsetLeft +
            $el.getElementsByClassName('bpos0')[0].getBoundingClientRect()
              .width /
              2,
          $el.getElementsByClassName('bpos0')[0].offsetTop +
            $el.getElementsByClassName('bpos0')[0].getBoundingClientRect()
              .height /
              2
        ]
      }
      if (
        $el.getElementsByClassName('bpos1') &&
        $el.getElementsByClassName('bpos1')[0]
      ) {
        bpos1 = [
          $el.getElementsByClassName('bpos1')[0].offsetLeft +
            $el.getElementsByClassName('bpos1')[0].getBoundingClientRect()
              .width /
              2,
          $el.getElementsByClassName('bpos1')[0].offsetTop +
            $el.getElementsByClassName('bpos1')[0].getBoundingClientRect()
              .height /
              2
        ]
      }
      if (
        $el.getElementsByClassName('bpos2') &&
        $el.getElementsByClassName('bpos2')[0]
      ) {
        bpos2 = [
          $el.getElementsByClassName('bpos2')[0].offsetLeft +
            $el.getElementsByClassName('bpos2')[0].getBoundingClientRect()
              .width /
              2,
          $el.getElementsByClassName('bpos2')[0].offsetTop +
            $el.getElementsByClassName('bpos2')[0].getBoundingClientRect()
              .height /
              2
        ]
      }
      if (
        $el.getElementsByClassName('bpos3') &&
        $el.getElementsByClassName('bpos3')[0]
      ) {
        bpos3 = [
          $el.getElementsByClassName('bpos3')[0].offsetLeft +
            $el.getElementsByClassName('bpos3')[0].getBoundingClientRect()
              .width /
              2,
          $el.getElementsByClassName('bpos3')[0].offsetTop +
            $el.getElementsByClassName('bpos3')[0].getBoundingClientRect()
              .height /
              2
        ]
      }

      if (
        $el.getElementsByClassName('bpos4') &&
        $el.getElementsByClassName('bpos4')[0]
      ) {
        bpos4 = [
          $el.getElementsByClassName('bpos4')[0].offsetLeft +
            $el.getElementsByClassName('bpos4')[0].getBoundingClientRect()
              .width /
              2,
          $el.getElementsByClassName('bpos4')[0].offsetTop +
            $el.getElementsByClassName('bpos4')[0].getBoundingClientRect()
              .height /
              2
        ]
      }
      let Themecolor =
        this.dataParam.themeId === 'white' ? '#4B6EEF66' : '#33fafe40'
      let svgpathdom = $el.getElementsByClassName('svgpath')[0]
      svgpathdom.innerHTML = ''
      // let frame = `<svg width="100%" height="100%" style="position: absolute;">
      //                  <path d="M${mx},${my} C${cx0},${cy0} ${cx1},${cy1} ${cx2},${cy2}" stroke="${Themecolor}" fill="none"
      //                  style="stroke-width: 2px;"></path>
      //               </svg>
      //     `
      // let frame2 = `<svg width="100%" height="100%" style="position: absolute;">
      //                  <path d="M${smx},${smy} L${scx0},${scy0}" stroke="${Themecolor}" fill="none"
      //                  style="stroke-width: 2px;"></path>
      //                </svg>
      //     `
      let tem = ''
      if (bpos0) {
        mx = bpos0[0]
        my = bpos0[1]
        cx0 = bpos0[0] * 2.2
        cy0 = bpos0[1] * 0.7
        cx1 = bpos0[0] * 2.2
        cy1 = bpos0[1] * 0.7
        cx2 = centerxy[0]
        cy2 = centerxy[1]
        let place = document.createElement('div')

        place.innerHTML = `<svg width="100%" height="100%" style="position: absolute;top:0;left: 0;">
                           <path d="M${mx},${my} C${cx0},${cy0} ${cx1},${cy1} ${cx2},${cy2}" stroke="${Themecolor}" fill="none"
                           style="stroke-width: 2px;"></path>
                        </svg>
              `
        tem = place.childNodes[0]

        svgpathdom.appendChild(tem)
      }
      /// //////////////////////////////////////////////////
      if (bpos4) {
        mx = bpos4[0]
        my = bpos4[1]
        cx0 = bpos4[0] * 0.8
        cy0 = bpos4[1] * 0.7
        cx1 = bpos4[0] * 0.8
        cy1 = bpos4[1] * 0.7
        cx2 = centerxy[0]
        cy2 = centerxy[1]
        let place0 = document.createElement('div')
        place0.innerHTML = `<svg width="100%" height="100%" style="position: absolute;top:0;left: 0;">
                           <path d="M${mx},${my} C${cx0},${cy0} ${cx1},${cy1} ${cx2},${cy2}" stroke="${Themecolor}" fill="none"
                           style="stroke-width: 2px;"></path>
                        </svg>
              `
        tem = place0.childNodes[0]
        svgpathdom.appendChild(tem)
      }
      /// ////////////////////////////////////////////////////////////
      if (bpos2) {
        smx = bpos2[0]
        smy = bpos2[1]
        scx0 = centerxy[0]
        scy0 = centerxy[1]
        let place1 = document.createElement('div')
        place1.innerHTML = `<svg width="100%" height="100%" style="position: absolute;top:0;left: 0;">
                         <path d="M${smx},${smy} L${scx0},${scy0}" stroke="${Themecolor}" fill="none"
                         style="stroke-width: 2px;"></path>
                       </svg>
            `
        tem = place1.childNodes[0]
        svgpathdom.appendChild(tem)
      }
      /// /////////////////////////////////////////////////////////////////
      if (bpos3) {
        smx = bpos3[0]
        smy = bpos3[1]
        scx0 = centerxy[0]
        scy0 = centerxy[1]
        let place2 = document.createElement('div')
        place2.innerHTML = `<svg width="100%" height="100%" style="position: absolute;top:0;left: 0;">
                         <path d="M${smx},${smy} L${scx0},${scy0}" stroke="${Themecolor}" fill="none"
                         style="stroke-width: 2px;"></path>
                       </svg>
            `
        tem = place2.childNodes[0]
        svgpathdom.appendChild(tem)
      }
      /// /////////////////////////////////////////////////////////////////////////////
      if (bpos1) {
        smx = bpos1[0]
        smy = bpos1[1]
        scx0 = centerxy[0]
        scy0 = centerxy[1]
        let place3 = document.createElement('div')
        place3.innerHTML = `<svg width="100%" height="100%" style="position: absolute;top:0;left: 0;">
                         <path d="M${smx},${smy} L${scx0},${scy0}" stroke="${Themecolor}" fill="none"
                         style="stroke-width: 2px;"></path>
                       </svg>
            `
        tem = place3.childNodes[0]
        svgpathdom.appendChild(tem)
      }
      /// ///////////////////////////////////////////////////////////////////////////////////
    },
    interaction (item, event) {
      let label = this.dataParam.config.labelName
      let value = ''
      if (item instanceof Array) {
        value = item[0]
      } else {
        value = item[label]
      }
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }
      this.rightMenu(label, value, pos, item)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    uimouseenter (e) {
      this.x = e.currentTarget.getBoundingClientRect().left
      this.y = e.currentTarget.getBoundingClientRect().top
    },
    getLabel (item) {
      let name = this.dataParam.obj.labelName
      return item[name]
    },
    getValue (item) {
      let name = this.dataParam.obj.valueName
      let v = item[name]
      if (v === null || v === undefined || v === 'undefined') {
        v = ''
      }
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      let unit = this.dataParam.obj.unit || ''
      return v + unit
    },
    mousemove (item, e) {
      var x = e.currentTarget.getBoundingClientRect().left - this.x + e.offsetX
      var y = e.currentTarget.getBoundingClientRect().top - this.y + e.offsetY
      let labelname = this.dataParam.obj.labelName
      let valuename = this.dataParam.obj.valueName
      let v = item[valuename]
      if (this.dataParam.obj.formatterNum) {
        // v = d3.format(',')(v)
        v = numberGolbalFormat(this.dataParam.obj.formatterNum, v)
      }
      if (v === null) {
        v = ''
      }
      var labelValue = ''
      var displayName = item[labelname]
      if (displayName.length > 50) {
        for (let index = 0; index < displayName.length; index += 50) {
          labelValue += displayName.substr(index, 50) + '</br > '
        }
      } else {
        labelValue = displayName
      }
      let html =
        labelname +
        ' : ' +
        '<div style="overflow:hidden;max-height:170px;display:inline-block;vertical-align: top">' +
        labelValue +
        '</div>'
      html = html + '</br>' + valuename + ' : ' + v
      var tooltipWidth = this.tooltip._groups[0][0].offsetWidth
      var currentX = 0
      var tooltipHeight = this.tooltip._groups[0][0].offsetHeight
      var currentY = 0
      if (this.mode === 'preview') {
        currentX = x
        currentY = y
        if (x + tooltipWidth > document.body.clientWidth) {
          currentX = x - tooltipWidth
        }
        if (y + tooltipHeight > document.body.clientHeight) {
          currentY = y - tooltipHeight - 30
        }
        this.tooltip
          .html(html)
          .style('left', currentX + 'px')
          .style('top', currentY + 25 + 'px')
          .style('opacity', 1)
          .style('color', '#e6e6e6')
      } else {
        currentX = e.pageX
        if (e.pageX + tooltipWidth > document.body.clientWidth) {
          currentX = e.pageX - tooltipWidth
        }
        currentY = e.pageY
        if (e.pageY + tooltipHeight > document.body.clientHeight) {
          currentY = e.pageY - tooltipHeight - 30
        }

        this.tooltip
          .html(html)
          .style('left', currentX + 'px')
          .style('top', currentY + 'px')
          .style('opacity', 1)
          .style('color', '#e6e6e6')
      }
    },
    mouseleave () {
      this.tooltip.style('opacity', 0)
    },
    disposeDom () {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom()
      }
    },
    loadChart (dataParam) {
      let { defaultConfig } = this
      this.dataParam = dataParam
      if (this.dataParam) {
        this.fivekvlight =
          this.dataParam.themeId === 'white' ? defaultFivekvlight : fivekvlight
        this.fivekvcenter =
          this.dataParam.themeId === 'white' ? null : fivekvcenter
        this.fivekvappimg =
          this.dataParam.themeId === 'white' ? fivekvappWhite : fivekvapp
        this.mergedConfig = deepMerge(
          deepClone(defaultConfig, true),
          this.dataParam.config || {}
        )

        let data = this.dataParam.data || []
        if (data.length === 0) {
          data = [
            ['', null],
            ['', null],
            ['', null],
            ['', null],
            [
              { name: '', value: null },
              { name: '', value: null },
              { name: '', value: null },
              { name: '', value: null },
              { name: '', value: null }
            ]
          ]
        }
        this.data = data
      }
      if (this.mergedConfig && this.mergedConfig.lrtitle) {
        this.lrtitle = this.mergedConfig.lrtitle.split(',')
      } else {
        this.lrtitle = []
      }
      this.$nextTick(() => {
        this.onResize()
      })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.disposeDom()
      this.loadChart(this.dataParam)
    }
  }
}
</script>

<style lang="scss" scoped>
.bg1 {
  transform: rotate3d(1, 0, 0, 40deg);
}
div.theme-white {
  .line-fs-fivekv {
    background-image: none;
    background-repeat: no-repeat;
    border-left: 1px solid;
    border-right: 1px solid;
    top: -50px !important;
    border-image: linear-gradient(
        180deg,
        #4b6eef 0%,
        rgba(75, 110, 239, 0) 100%
      )
      1 1 1 1;
  }
}
</style>
<style lang="scss">
@keyframes fivekvwaterCircle {
  0% {
    transform: scale(1.1);
    opacity: 1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}
@keyframes fivekvwaterCircle2 {
  0% {
    transform: scale(1.1);
    opacity: 1;
  }
  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}
</style>
