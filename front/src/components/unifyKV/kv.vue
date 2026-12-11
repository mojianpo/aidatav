<template>
    <div class="kvcontainerkv" :style="kvstyle">
       <div class="kvcontainerkv-single" v-for="(item,index) in kvdata" :key="index" :style="item.kvsinglestyle">
          <div :style="item.kstyle">{{item.k}}</div>
          <div :style="item.vstyle">{{getV(item.v)}}</div>
       </div>
    </div>
</template>

<script>
export default {
  name: 'kvcomp',
  props: {
    kvdata: {
      type: Array,
      default: function () {
        return [{
          k: 'key',
          v: 'value',
          kvsinglestyle: { width: '100%', height: '100%', display: 'grid', 'grid-template-columns': 0, 'grid-template-rows': 0 },
          kstyle: { color: 'white' },
          vstyle: { color: 'red' }
        }]
      }
    },
    kvstyle: {
      type: Object,
      default: function () {
        return { position: 'absolute', left: 0, right: 0, 'font-size': '12px' }
      }
    }
  },
  methods: {
    getV (v) {
      if (v === undefined || v === '' || v === ' ' || v === null) {
        v = ' '
      }
      return v
    }
  }
}
</script>

<style lang="scss" scoped>
.kvcontainerkv {
  display: flex;
    /* 对齐、方向*/
}
.kvcontainerkv-single {

}
</style>
