import Vue from 'vue'

// 按服务地址隔离密钥，避免切换地址后把旧密钥发给新服务。
const session = Vue.observable({ keys: {} })

export function chatKey(baseurl, value) {
  const url = (baseurl || '').trim().replace(/\/+$/, '')
  if (!url) return ''
  const name = 'openUIChat:' + url
  if (value !== undefined) {
    if (value) sessionStorage.setItem(name, value)
    else sessionStorage.removeItem(name)
    Vue.set(session.keys, name, value)
  }
  return session.keys[name] || sessionStorage.getItem(name) || ''
}
