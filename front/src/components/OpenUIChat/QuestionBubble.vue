<template>
  <div class="question">
    <el-tooltip :disabled="!overflow" placement="top" :open-delay="200">
      <div slot="content" class="full-question">{{ text }}</div>
      <div ref="message" class="question-text">{{ text }}</div>
    </el-tooltip>
    <button type="button" class="copy" title="复制问题" aria-label="复制问题" @click="copy">
      <i class="el-icon-document-copy" aria-hidden="true"></i>
    </button>
  </div>
</template>

<script>
export default {
  props: { text: { type: String, required: true } },
  data() {
    return { overflow: false }
  },
  mounted() {
    const message = this.$refs.message
    this.observer = new ResizeObserver(() => {
      this.overflow = message.scrollHeight > message.clientHeight
    })
    this.observer.observe(message)
  },
  beforeDestroy() {
    this.observer.disconnect()
  },
  methods: {
    async copy() {
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(this.text)
        } else {
          const write = event => {
            event.clipboardData.setData('text/plain', this.text)
            event.preventDefault()
          }
          document.addEventListener('copy', write)
          try {
            if (!document.execCommand('copy')) throw Error()
          } finally {
            document.removeEventListener('copy', write)
          }
        }
        this.$message.success(this.$t('dashboardPlate.copySuccess'))
      } catch (error) {
        this.$message.error('复制失败，请检查浏览器剪贴板权限。')
      }
    }
  }
}
</script>

<style scoped>
.question {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  box-sizing: border-box;
  width: fit-content;
  max-width: 85%;
  margin: 12px 0 12px auto;
  padding: 8px 8px 8px 14px;
  background: #ecf5ff;
  color: #245484;
  border-radius: 12px;
}
.question-text, .full-question { white-space: pre-wrap; overflow-wrap: anywhere; line-height: 22px; }
.question-text {
  min-width: 0;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  overflow: hidden;
}
.full-question { max-width: min(480px, 75vw); max-height: 40vh; overflow: auto; font-size: 14px; }
.copy {
  flex: 0 0 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: #4675a5;
  font-size: 15px;
  cursor: pointer;
}
.copy:hover, .copy:focus-visible { color: #1864d5; background: #d9eaff; }
</style>
