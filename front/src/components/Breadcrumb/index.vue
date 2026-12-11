<template>
   <ul class="breadcrumb" v-if="breads">
           <li v-for="(bread,index) in breads"
                :key="bread.id+index">
              <a :style="crumbStyle(index)" @click="dianji(bread)">{{bread.name}}</a>
              <span :style="dividerStyle" v-if="index < breads.length - 1"> &gt; </span>
            </li>
   </ul>
</template>

<script>

export default {
  name: 'breadcrumb',
  props: {
    breads: Array,
    lastcolor: String,
    color: String,
    dividercolor: String
  },
  data () {
    return {

    }
  },
  computed: {
    dividerStyle: function () {
      let style = {}
      let color = this.dividercolor || '333'
      style['color'] = '#' + color
      return style
    },
    crumbStyle: function () {
      return function (index) {
        let style = {}
        style['cursor'] = 'pointer'
        if (this.breads && index === (this.breads.length - 1)) {
          let color = this.lastcolor || '666'
          style['color'] = '#' + color
          style['font-weight'] = 'bolder'
        } else {
          style['font-weight'] = 'bold'
          let color = this.color || '333'
          style['color'] = '#' + color
        }

        return style
      }
    }
  },
  methods: {
    dianji (item) {
      this.$emit('jumpCrumb', item)
    }
  }
}
</script>

<style lang="scss" scoped>
 .breadcrumb {
  list-style: none;
  overflow: hidden;
  width: 100%;
  display: flex;
  flex-direction: row;
  li {
    overflow: hidden;
    list-style: none;
    display: flex;
    flex-direction: row;
    justify-content: center;
      align-content: center;
      align-items: center;
    a {
      text-decoration: none;
      padding: 5px;
      font-size: 1rem;
      min-width: 40px;
      line-height: 40px;
    }
    span{
        padding: 0 2px;
        line-height: 40px;
        font-size: 18px;
    }
  }
}
</style>
