<template>
  <div style="height: 100%;">
    <div class="richtext-chart"
         ref="richtextElement"
         v-if="mode === 'edit'">

      <Toolbar style="border-bottom: 1px solid #ccc"
               :editor="editor"
               :defaultConfig="toolbarConfig"
               :mode="editorMode" />
      <Editor style="height: 99%; overflow-y: hidden; width: 100%; margin: auto"
              v-model="content"
              :defaultConfig="editorConfig"
              :mode="editorMode"
              @onCreated="onCreated"
              @onChange="handleChange"
              @onDestroyed="handleDestroyed"
              @onFocus="handleFocus"
              @onBlur="handleBlur"
              @customAlert="customAlert"
              @customPaste="customPaste" />

    </div>
    <div class="richtext-chart"
         v-if="mode === 'preview'">
      <Editor style="height: 100%; overflow-y: hidden; width: 100%; margin: auto"
              v-model="content"
              :defaultConfig="editorPreivewConfig"
              :mode="editorMode"
              @onCreated="onCreated"
              @onDestroyed="handleDestroyed" />
    </div>
  </div>
</template>

<script>
import bus from '@/utils/bus'
import '@wangeditor/editor/dist/css/style.css'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import autoResize from '@/mixin/autoResize'
import { replaceVariables } from '@/utils/index.js'

export default {
  name: 'richtextChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  data() {
    return {
      content: '',
      editor: null,
      toolbarConfig: {
        excludeKeys: [
          'uploadVideo',
          'uploadImage',
          'todo',
          // 'group-image',
          // 'group-video',
          'fullScreen',
          'emotion',
        ],

        insertKeys: { index: 0, keys: [] },
      },
      editorConfig: { placeholder: '请输入内容...' },
      editorPreivewConfig: { readOnly: true, placeholder: '请输入内容...' },
      editorMode: 'default', // or 'simple'

      dataParam: {},
    }
  },
  watch: {},
  components: {
    Editor,
    Toolbar,
  },
  created() {
    const self = this
    window.addEventListener('resize', self.resizeWin, false)
  },
  mounted() {},
  beforeDestroy() {
    this.dataParam = {}
    window.removeEventListener('resize', this.resizeWin, false)
    const editor = this.editor
    if (editor == null) return
    editor.destroy() // 组件销毁时，及时销毁编辑器
  },
  methods: {
    onCreated(editor) {
      this.editor = Object.seal(editor)
    },
    handleChange(editor) {
      this.emitExtra()
    },
    handleDestroyed(editor) {},
    handleFocus(editor) {},
    handleBlur(editor) {},
    customAlert(info, type) {},
    emitExtra() {
      if (!this.content || this.content.trim() === '<p><br></p>') {
        return
      }

      let extra = { content: this.content }
      bus.$emit('dataJson', { extra: extra })
    },
    disposeDom() {
      if (this.dataParam && this.dataParam.disposeDom) {
        this.dataParam.disposeDom(this.$refs.richtextElement)
      }
    },
    resizeWin() {
      if (this.$refs.richtextElement && this.dataParam) {
        if (this.dataParam.init) {
          this.dataParam.init(this.$refs.richtextElement)
        }
      }
    },
    loadChart(dataParam) {
      this.dataParam = dataParam
      if (this.dataParam) {
        let content = ''
        if (this.dataParam.dataJson && this.dataParam.dataJson.extra) {
          content = this.dataParam.dataJson.extra.content || ''
        }
        if (this.mode === 'preview') {
          // 运行时
          content = replaceVariables(
            content,
            this.dataParam.srcdata,
            this.dataParam.dimensions,
            this.dataParam.measures
          )
        }
        this.content = content
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.richtext-chart {
  height: 100%;
  position: relative;
  z-index: 1;
  width: 100%;
  margin: auto;
}
:deep(.w-e-text-container) {
  background-color: transparent;
  color: #fff;
  min-height: auto !important;
}
:deep(#w-e-textarea-1) {
  padding: 0px !important;
}
:deep(.w-e-text-container [data-slate-editor] blockquote) {
  background-color: #8c8c8c;
}
:deep(.w-e-text-container [data-slate-editor] table th) {
  background-color: #8c8c8c;
}
:deep(.w-e-text-container [data-slate-editor] code) {
  background-color: #8c8c8c;
}
</style>
