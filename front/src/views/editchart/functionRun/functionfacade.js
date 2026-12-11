import length from './functionList/function/length'
import lower from './functionList/function/lower'
import sum from './functionList/function/sum'
import initcap from './functionList/function/initcap'
import position from './functionList/function/position'
import btrim from './functionList/function/btrim'
import ltrim from './functionList/function/ltrim'
import rtrim from './functionList/function/rtrim'
import trim from './functionList/function/trim'
import concat from './functionList/function/concat'
import upper from './functionList/function/upper'
import chainratio from './functionList/function/chainratio'
import sameratio from './functionList/function/sameratio'
import replace from './functionList/function/replace'
import reverse from './functionList/function/reverse'
import accumulation from './functionList/function/accumulation'
import substr from './functionList/function/substr'
import subreplacestr from './functionList/function/subreplacestr'
import left from './functionList/function/left'
import right from './functionList/function/right'
import splitpart from './functionList/function/splitpart'
import abs from './functionList/function/abs'
import sqrt from './functionList/function/sqrt'
import ln from './functionList/function/ln'
import log from './functionList/function/log'
import mod from './functionList/function/mod'
import trunc from './functionList/function/trunc'
import ceiling from './functionList/function/ceiling'
import floor from './functionList/function/floor'
import round from './functionList/function/round'
import sign from './functionList/function/sign'
import datepart from './functionList/function/datepart'
import currenttimestamp from './functionList/function/currenttimestamp'
import cbrt from './functionList/function/cbrt'
import pow from './functionList/function/pow'
import exp from './functionList/function/exp'
import percentage from './functionList/function/percentage'
import totalpercentage from './functionList/function/totalpercentage'
import differencepercentage from './functionList/function/differencepercentage'
import difference from './functionList/function/difference'
import timestampaiff from './functionList/function/timestampaiff'
import timestampadd from './functionList/function/timestampadd'
import max from './functionList/function/max'
import min from './functionList/function/min'
import ilike from './functionList/function/ilike'
import isdate from './functionList/function/isdate'
import tonumber from './functionList/function/tonumber'
import tochar from './functionList/function/tochar'

import _ from 'lodash'
import isnull from './functionList/function/isnull'
import cast from './functionList/function/cast'
import coreSize from './functionList/function/coreSize'

import {
  formatVars
} from '@/utils/index'

export default {

  exec: function (addfieldList, items, isvalidate) {
    let _exec = function (name, expression, data) {
      let keys = []
      if (!data) {
        return
      }
      for (let index = 0; index < data.length; index++) {
        let row = data[index] || {}
        for (let e in row) {
          if (keys.indexOf(e) === -1) {
            keys.push(e)
          }
        }
      }
      let formatKeys = formatVars(keys)
      for (let index = 0; index < data.length; index++) {
        let row = data[index] || {}
        let values = []
        for (let key of keys) {
          values.push(row[key])
        }
        let func = null
        let js = ` return ${expression} `

        try {
          // eslint-disable-next-line no-new-func
          func = new Function(
            'row',
            ...formatKeys,
            '_',
            'length',
            'lower',
            'sum',
            'initcap',
            'position',
            'btrim',
            'ltrim',
            'rtrim',
            'trim',
            'concat',
            'upper',
            'chainratio',
            'sameratio',
            'replace',
            'reverse',
            'accumulation',
            'percentage',
            'totalpercentage',
            'difference',
            'differencepercentage',
            'substr',
            'subreplacestr',
            'left',
            'ln',
            'log',
            'mod',
            'trunc',
            'ceiling',
            'floor',
            'round',
            'sign',
            'datepart',
            'currenttimestamp',
            'right',
            'splitpart',
            'abs',
            'sqrt',
            'cbrt',
            'pow',
            'exp',
            'timestampadd',
            'timestampaiff',
            'min',
            'max',
            'ilike',
            'isdate',
            'isnull',
            'tonumber',
            'tochar',
            'cast',
            'coreSize',
            '_data_',
            '_index',
            js
          )
        } catch (ex) {
          console.error('error parsing js', expression, ex)
        }
        // let functions = functionList.functions
        let result = null
        if (func != null) {
          try {
            func._data_ = data
            func.row = row
            result = func(
              row,
              ...values,
              _,
              length.func.bind(func),
              lower.func.bind(func),
              sum.func.bind(func),
              initcap.func.bind(func),
              position.func.bind(func),
              btrim.func.bind(func),
              ltrim.func.bind(func),
              rtrim.func.bind(func),
              trim.func.bind(func),
              concat.func.bind(func),
              upper.func.bind(func),
              chainratio.func.bind(func),
              sameratio.func.bind(func),
              replace.func.bind(func),
              reverse.func.bind(func),
              accumulation.func.bind(func),
              percentage.func.bind(func),
              totalpercentage.func.bind(func),
              difference.func.bind(func),
              differencepercentage.func.bind(func),
              substr.func.bind(func),
              subreplacestr.func.bind(func),
              left.func.bind(func),
              ln.func.bind(func),
              log.func.bind(func),
              mod.func.bind(func),
              trunc.func.bind(func),
              ceiling.func.bind(func),
              floor.func.bind(func),
              round.func.bind(func),
              sign.func.bind(func),
              datepart.func.bind(func),
              currenttimestamp.func.bind(func),
              right.func.bind(func),
              splitpart.func.bind(func),
              abs.func.bind(func),
              sqrt.func.bind(func),
              cbrt.func.bind(func),
              pow.func.bind(func),
              exp.func.bind(func),
              timestampadd.func.bind(func),
              timestampaiff.func.bind(func),
              min.func.bind(func),
              max.func.bind(func),
              ilike.func.bind(func),
              isdate.func.bind(func),
              isnull.func.bind(func),
              tonumber.func.bind(func),
              tochar.func.bind(func),
              cast.func.bind(func),
              coreSize.func.bind(func),
              data,
              index
            )
          } catch (ex) {
            // console.log(ex)
            throw ex
          }
        }
        if (!isvalidate && name && name.length > 0) {
          row[name] = result
        }
      }
    }
    let msg = ''
    let flag = true
    if (addfieldList && items) {
      for (let addField of addfieldList) {
        try {
          _exec(addField.fieldName, addField.expression, items)
        } catch (e) {
          flag = false
          msg = e
        }
      }
    }
    return {
      flag: flag,
      msg: msg
    }
  }
}
