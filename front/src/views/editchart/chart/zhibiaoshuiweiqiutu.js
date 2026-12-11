import { dataConverter } from '@/utils/commonDataConverter' //
import chartSrv from '@/components/ChartList/charts.js'

export default {
  converter: function (json, srcdata, param) {
    if (!json || !srcdata || !srcdata.length) {
      return {
        type: 'zhibiaoshuiweiqiutu'
      }
    }
    // 获取attrs参数
    let attrs = json.attrs || []
    let result = dataConverter.apply(json, [srcdata, json.ds.d, json.ds.m, json.ds.c, param.colors])

    result.theme = json.themeId || 'white'
    result.themeId = json.themeId || 'white'
    result.srcdata = srcdata
    result.type = json.type

    let obj = chartSrv.mergeAttrs(json.type, attrs)

    let scoresField = obj.scoresField || 'scores'
    let totalScoreField = obj.totalScoreField || 'totalScore'
    let scores = []
    let st = srcdata[0][scoresField] || []
    if (st && typeof st === 'string') {
      scores = JSON.parse(srcdata[0][scoresField])
    } else {
      scores = srcdata[0][scoresField]
    }
    let totalScore = srcdata[0][totalScoreField] || 0
    let _status = ''
    let totalScoreStatus = obj.totalScoreStatus
    if (totalScoreStatus) {
      totalScoreStatus = totalScoreStatus.split(',')
    } else {
      totalScoreStatus = [100, 80, 60]
    }
    // 有些是字符串，'100' 就少于 '60'
    totalScore = Number(totalScore)
    if ((totalScore < totalScoreStatus[2])) {
      _status = 'red'
    } else if (totalScore >= totalScoreStatus[1]) {
      _status = 'blue'
    } else {
      _status = 'yellow'
    }

    let oddsData = []
    let evensData = []
    oddsData = scores.slice(0, Math.round(scores.length / 2))
    // console.log(Math.round(scores.length / 2))
    evensData = scores.slice(Math.round(scores.length / 2), scores.length)
    // scores.forEach((e, i) => {
    //   if (i % 2 === 0) {
    //     oddsData.push(e)
    //   } else {
    //     evensData.push(e)
    //   }
    // })

    // result.datas = { oddsData, evensData, totalScore }
    result.evenmore = false
    result.oddsmore = false
    obj._status = _status
    if (oddsData.length > evensData.length) {
      result.evenmore = true
    } else if (oddsData.length < evensData.length) {
      result.oddsmore = true
    }
    obj.oddsData = oddsData
    obj.evensData = evensData
    obj.totalScore = totalScore
    result.config = obj
    result.json = json
    return result
  }
}
