import { getUrlParam } from '@/utils/index.js'

function InteractWs (callback) {
  this.websock = null
  this.wsurl = null
  this.callback = callback
  this.init()
}

InteractWs.prototype.init = function () {
  let self = this
  let wscode = getUrlParam('wscode')
  if (wscode === null || wscode === undefined) {
    wscode = '' + new Date().getTime() + Math.random(100)
  }
  self.wsurl = window.g.vue_app_base_ws_api + '/interactSocket?code=' + wscode
  if (self.websock) {
    try {
      self.websock.close()
      self.websock = null
    } catch (e) {}
  }
  self.websock = new WebSocket(self.wsurl)
  self.websock.onmessage = function (e) {
    let msg = JSON.parse(e.data)
    if (msg && self.callback) {
      self.callback(msg)
    }
  }
  self.websock.onopen = self.websockonopen
  self.websock.onerror = self.websockonerror
  self.websock.onclose = self.websocketclose
}

InteractWs.prototype.websockonopen = function () {}

InteractWs.prototype.prototypewebsockonerror = function () {
  // console.log(self.wsurl, 'websocket消息窗连接失败!')
}

// 主动发送消息
InteractWs.prototype.sendmsg = function (data) {
  if (!data.msg || data.act !== 8) {
    return
  }
  let self = this
  if (self.websock) {
    try {
      this.websock.send(JSON.stringify(data))
    } catch (e) {}
  }
}
InteractWs.prototype.websocketclose = function (e) {}
InteractWs.prototype.close = function () {
  let self = this
  if (self.websock) {
    try {
      self.websock.close()
      self.websock = null
    } catch (e) {}
  }
}

export { InteractWs }
