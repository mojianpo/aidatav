<template>
  <OpenUIChat :key="config.baseurl" :baseurl="config.baseurl" :modelid="config.modelid" :apikey="apikey" />
</template>

<script>
import charts from '@/components/ChartList/charts'
import { chatKey } from '@/components/OpenUIChat/session'

export default {
  name: 'openUIChatChart',
  props: { dataJson: Object },
  computed: {
    config() {
      return charts.mergeAttrs(this.dataJson.type, this.dataJson.attrs)
    },
    apikey() {
      return chatKey(this.config.baseurl)
    }
  },
  methods: {
    loadChart() {}
  }
}
</script>
