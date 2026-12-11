// 接口地址常量已随服务端一起移除，仅保留文案占位格式化工具。
export const CONTEXT = ''

export function format(template, params) {
  let s = String(template === undefined || template === null ? '' : template)
  ;(params || []).forEach((p, i) => {
    s = s.split('{' + i + '}').join(p)
  })
  return s
}
