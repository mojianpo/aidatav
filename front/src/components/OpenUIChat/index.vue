<template>
  <section class="openui-chat">
    <div ref="log" class="log" aria-live="polite">
      <article v-for="(turn, i) in turns" :key="i">
        <p class="question">{{ turn.question }}</p>
        <div v-for="(item, j) in turn.items" :key="j">
          <strong v-if="item.title">{{ item.title }}</strong>
          <p v-if="item.text">{{ item.text }}</p>
          <el-form v-else-if="item.fields" :disabled="busy || item.sent" @submit.native.prevent="submit(item)">
            <el-form-item v-for="([label, kind, choices], k) in item.fields" :key="k" :label="label">
              <el-select v-if="kind === 'select'" v-model="item.values[k]">
                <el-option v-for="value in choices" :key="value" :value="value" />
              </el-select>
              <el-date-picker v-else-if="kind === 'date'" v-model="item.values[k]" value-format="yyyy-MM-dd" />
              <el-input-number v-else-if="kind === 'number'" v-model="item.values[k]" />
              <el-switch v-else-if="kind === 'switch'" v-model="item.values[k]" />
              <el-checkbox-group v-else-if="kind === 'checkbox'" v-model="item.values[k]">
                <el-checkbox v-for="value in choices" :key="value" :label="value" />
              </el-checkbox-group>
              <el-radio-group v-else-if="kind === 'radio'" v-model="item.values[k]">
                <el-radio v-for="value in choices" :key="value" :label="value" />
              </el-radio-group>
              <el-input v-else v-model="item.values[k]" :type="kind" />
            </el-form-item>
            <el-button native-type="submit" type="primary">提交</el-button>
          </el-form>
          <chart-view v-else-if="item.columns" :item="item" />
        </div>
      </article>
      <p v-if="busy">正在生成回答…</p>
      <p v-if="error" role="alert">{{ error }}</p>
    </div>
    <div class="composer">
      <el-input v-model="draft" type="textarea" resize="none" :autosize="{ minRows: 1, maxRows: 6 }"
        aria-label="输入问题或粘贴数据" placeholder="输入问题或粘贴数据" @keydown.native.ctrl.enter.prevent="send(draft)" />
      <button class="send" type="button" :disabled="busy || !draft.trim()" @click="send(draft)"
              :aria-label="busy ? '正在生成回答' : '发送'" title="发送 (Ctrl + Enter)">
        <i v-if="busy" class="el-icon-loading" aria-hidden="true"></i>
        <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 20V4m-7 7 7-7 7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
    </div>
  </section>
</template>

<script>
import { prompt, parse } from './library'
import ChartView from './ChartView'

export default {
  name: 'OpenUIChat',
  components: { ChartView },
  props: {
    apikey: String,
    baseurl: String,
    modelid: String
  },
  data() {
    return { turns: [], busy: false, draft: '', error: '' }
  },
  beforeDestroy() {
    if (this.request) this.request.abort()
  },
  methods: {
    scroll() {
      this.$nextTick(() => {
        const log = this.$refs.log
        if (log) log.scrollTop = log.scrollHeight
      })
    },
    submit(item) {
      const answers = item.fields.map(([label], i) => label + '：' + (item.values[i] == null ? '' : item.values[i]))
      this.send([item.title, ...answers].join('\n'), item)
    },
    async send(input, form) {
      const question = input.trim()
      if (!question || this.busy) return
      if (!this.baseurl || !this.modelid) {
        this.error = '请配置模型地址和模型名称。'
        this.scroll()
        return
      }
      const messages = [{ role: 'system', content: prompt }]
      this.turns.forEach(turn => {
        messages.push({ role: 'user', content: turn.question }, { role: 'assistant', content: turn.content })
      })
      messages.push({ role: 'user', content: question })
      this.busy = true
      this.error = ''
      this.request = new AbortController()
      const turn = { question, items: [], content: '' }
      this.turns.push(turn)
      this.scroll()
      let failure = '连接模型失败，请检查服务地址和网络。'
      try {
        const base = this.baseurl.trim().replace(/\/+$/, '')
        const response = await fetch(base.endsWith('/chat/completions') ? base : base + '/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(this.apikey ? { Authorization: 'Bearer ' + this.apikey } : {})
          },
          body: JSON.stringify({ model: this.modelid, messages }),
          signal: this.request.signal
        })
        if (!response.ok) {
          failure = '模型请求失败（' + response.status + '），请检查配置后重试。'
          throw Error()
        }
        failure = '无法解析模型回复，请重新发送。'
        const content = (await response.json()).choices[0].message.content.trim()
        if (!content) throw Error()
        turn.items = parse(content)
        turn.content = content
        if (form) this.$set(form, 'sent', true)
        else if (input === this.draft) this.draft = ''
      } catch (e) {
        this.turns.pop()
        this.error = failure
      } finally {
        this.busy = false
        this.scroll()
      }
    }
  }
}
</script>

<style scoped>
.openui-chat { display: flex; flex-direction: column; height: 100%; min-height: 280px; font-size: 14px; line-height: 1.6; }
.log { flex: 1; overflow: auto; padding: 12px; }
p { white-space: pre-wrap; overflow-wrap: anywhere; }
.question { margin-left: auto; width: fit-content; max-width: 85%; background: #ecf5ff; color: #245484; padding: 8px 14px; border-radius: 12px; }
.composer {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  margin: 4px 10px 12px;
  padding: 8px 8px 8px 16px;
  border: 1px solid #dce3ed;
  border-radius: 18px;
  background: #fff;
  color: #233248;
  box-shadow: 0 3px 12px rgba(28, 54, 90, .07);
  transition: border-color .18s, box-shadow .18s;
}
[theme="blue"] .composer {
  background: #162b46;
  border-color: #395574;
  color: #edf5ff;
}
.openui-chat .composer:focus-within {
  border-color: #5298ff;
  box-shadow: 0 0 0 3px rgba(64, 142, 255, .13);
}
.composer .el-textarea { flex: 1; min-width: 0; color: inherit; }
.composer >>> .el-textarea__inner {
  padding: 7px 0;
  line-height: 22px;
  font-size: 14px;
  color: inherit;
  background: transparent;
  border: 0;
}
.composer >>> .el-textarea__inner::placeholder { color: #8493a8; }
.send {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #2878ed;
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: background .18s, transform .15s;
}
.send:disabled { background: #e9f1fe; color: #7196c9; cursor: default; }
[theme="blue"] .send:disabled { background: #294568; color: #90b5e8; }
.send:enabled:hover { background: #1864d5; }
.send:enabled:active { transform: scale(.94); }
.send:focus-visible { outline: 2px solid #5298ff; outline-offset: 2px; }
[role=alert] { color: #d44848; }
</style>
