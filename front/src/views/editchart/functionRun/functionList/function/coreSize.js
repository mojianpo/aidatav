import { numberGolbalFormat } from '@/utils/index'

export default {
  type: 'number',
  name: 'coreSize',
  desc: '磁盘内存等数据格式化',
  ex: 'coreSize(1024)=1K',
  parameter: 'number num',
  returnType: 'string',
  auto: 'coreSize( )',
  func: function (num) {
    return numberGolbalFormat(true, parseInt(num, 10), '1024KM')
  }
}
