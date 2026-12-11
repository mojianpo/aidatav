import { dataConverter } from '@/utils/commonDataConverter'
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    // 获取attrs参数
    // let result = {}
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])
    result.themeId = json.themeId || 'white'
    result.theme = result.themeId
    result.srcdata = srcdata
    result.type = json.type
    result.id = json.id

    let attrs = json.attrs || []
    let obj = chartSrv.mergeAttrs(json.type, attrs)

    if (obj.type === 'dateformatselect') {
      obj.varnamekey = 'dateformatvar'
      obj.labelField = 'label'
      obj.valueField = 'id'
      obj.idField = 'id'

      for (let attr of attrs) {
        if (attr.key === 'varnamekey') {
          attr.value = 'dateformatvar'
        } else if (attr.key === 'labelField') {
          attr.value = 'label'
        } else if (attr.key === 'valueField') {
          attr.value = 'id'
        } else if (attr.key === 'idField') {
          attr.value = 'id'
        }
      }
      // 强制调整srcdata
      let data = [
        { id: '', label: '默认' },
        { id: 'Y', label: 'YYYY[年]' },
        { id: 'QUARTER', label: '[第]Q[季度]' },
        { id: 'MONTH', label: 'MM[月]' },
        { id: 'WEEK', label: '[第]w[周]' },
        { id: 'DAY', label: 'DD[日]' },
        { id: 'HOUR', label: 'HH[时]' },
        { id: 'MINUTE', label: 'mm[分钟]' },
        { id: 'HOURMINUTE', label: 'HH[:]mm' },
        { id: 'HOURMINUTESECOND', label: 'HH[:]mm[:]ss' },
        { id: 'YQ', label: 'YYYY[年第]Q[季度]' },
        { id: 'YM', label: 'YYYY[-]MM[]' },
        { id: 'YW', label: 'YYYY[年第]W[周]' },
        { id: 'YMD', label: 'YYYY[-]MM[-]DD' },
        { id: 'YMD0', label: 'YYYY[.]MM[.]DD' },
        { id: 'YMD1', label: 'YYYYMMDD' },
        { id: 'YMDHMS', label: 'YYYY[年]MM[月]DD[日] HH[时]mm[分]ss[秒]' },
        { id: 'YMDHMS0', label: 'YYYY[-]MM[-]DD HH[:]mm[:]ss' },
        { id: 'YMDHMS1', label: 'YYYY[.]MM[.]DD HH[:]mm[:]ss' },
        { id: 'YMDHMS2', label: 'YYYYMMDD HH[:]mm[:]ss' },
        { id: 'MD', label: 'MM[-]DD' },
        { id: 'YMDHM', label: 'YYYY[-]MM[-]DD HH[:]mm' },
        { id: 'YMDHM0', label: 'YYYY[.]MM[.]DD HH[:]mm' },
        { id: 'YMDHM1', label: 'YYYYMMDD HH[:]mm' },
        { id: 'MDHM', label: 'MM[-]DD HH[:]mm' },
        { id: 'DHM', label: 'DD HH[:]mm' }
      ]
      srcdata = data
      result.data = srcdata
      result.srcdata = srcdata
    } else if (obj.type === 'varsortselect') {
      obj.varnamekey = 'varsort'
      obj.labelField = 'label'
      obj.valueField = 'id'
      obj.idField = 'id'
      for (let attr of attrs) {
        if (attr.key === 'varnamekey') {
          attr.value = 'varsort'
        } else if (attr.key === 'labelField') {
          attr.value = 'label'
        } else if (attr.key === 'valueField') {
          attr.value = 'id'
        } else if (attr.key === 'idField') {
          attr.value = 'id'
        }
      }
      // 强制调整srcdata
      let data = [
        { id: '', label: '默认' },
        { id: '1', label: '降序' },
        { id: '-1', label: '升序' }
      ]
      srcdata = data
      result.data = srcdata
      result.srcdata = srcdata
    } else if (obj.type === 'polymodelselect') {
      obj.varnamekey = 'polymodelvar'
      obj.labelField = 'label'
      obj.valueField = 'id'
      obj.idField = 'id'
      for (let attr of attrs) {
        if (attr.key === 'varnamekey') {
          attr.value = 'polymodelvar'
        } else if (attr.key === 'labelField') {
          attr.value = 'label'
        } else if (attr.key === 'valueField') {
          attr.value = 'id'
        } else if (attr.key === 'idField') {
          attr.value = 'id'
        }
      }
      // 强制调整srcdata
      let data = [
        {
          'id': '',
          'label': '默认'
        },
        {
          'id': '总和',
          'label': '总和'
        },
        {
          'id': '计数',
          'label': '计数'
        },
        {
          'id': '唯一计数',
          'label': '唯一计数'
        },
        {
          'id': '第一个',
          'label': '第一个'
        },
        {
          'id': '最后一个',
          'label': '最后一个'
        },
        {
          'id': '平均值',
          'label': '平均值'
        },
        {
          'id': '最大值',
          'label': '最大值'
        },
        {
          'id': '最小值',
          'label': '最小值'
        },
        {
          'id': '极差',
          'label': '极差'
        },
        {
          'id': '下四分位',
          'label': '下四分位'
        },
        {
          'id': '上四分位',
          'label': '上四分位'
        },
        {
          'id': '中位数',
          'label': '中位数'
        },
        {
          'id': '标准差',
          'label': '标准差'
        },
        {
          'id': '总方差',
          'label': '总方差'
        },
        {
          'id': '方差',
          'label': '方差'
        },
        {
          'id': '众数',
          'label': '众数'
        }
      ]

      srcdata = data
      result.data = srcdata
      result.srcdata = srcdata
    }

    result.config = obj
    result.attrs = attrs
    result.json = json
    return result
  }
}
