<template>
    <div class="kvcontainertitle" :style="titledata.style">
      {{titledata.name}}
    </div>
</template>

<script>
export default {
  name: 'titlecomp',
  props: {
    titledata: {
      type: Object,
      default: function () {
        return { name: 'title', style: { position: 'absolute', left: 0, right: 0, 'font-size': '12px', color: 'red' } }
      }
    }
  }
}
</script>
