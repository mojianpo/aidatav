// 直播流地址：纯前端无流媒体代理，原样返回用户脚本里写的流地址。
export function _flvstreamUrl(url) {
  return String(url || '')
}
