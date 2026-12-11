import * as moment from 'moment'
import storage from '@/utils/storage.js'
import router from '@/router/index'

export function formatDateStyle(formatStr) {
  try {
    if (formatStr === 'Y') {
      return 'YYYY[年]'
    } else if (formatStr === 'QUARTER') {
      return '[第]Q[季度]'
    } else if (formatStr === 'MONTH') {
      return 'MM[月]'
    } else if (formatStr === 'WEEK') {
      return '[第]w[周]'
    } else if (formatStr === 'DAY') {
      return 'DD[日]'
    } else if (formatStr === 'HOUR') {
      return 'HH[时]'
    } else if (formatStr === 'MINUTE') {
      return 'mm[分钟]'
    } else if (formatStr === 'HOURMINUTE') {
      return 'HH[:]mm'
    } else if (formatStr === 'HOURMINUTESECOND') {
      return 'HH[:]mm[:]ss'
    } else if (formatStr === 'YQ') {
      return 'YYYY[年第]Q[季度]'
    } else if (formatStr === 'YM') {
      return 'YYYY[-]MM[]'
    } else if (formatStr === 'YW') {
      return 'YYYY[年第]W[周]'
    } else if (formatStr === 'YMD') {
      return 'YYYY[-]MM[-]DD'
    } else if (formatStr === 'YMD0') {
      return 'YYYY[.]MM[.]DD'
    } else if (formatStr === 'YMD1') {
      return 'YYYYMMDD'
    } else if (formatStr === 'YMDHMS') {
      return 'YYYY[年]MM[月]DD[日] HH[时]mm[分]ss[秒]'
    } else if (formatStr === 'YMDHMS0') {
      return 'YYYY[-]MM[-]DD HH[:]mm[:]ss'
    } else if (formatStr === 'YMDHMS1') {
      return 'YYYY[.]MM[.]DD HH[:]mm[:]ss'
    } else if (formatStr === 'YMDHMS2') {
      return 'YYYYMMDD HH[:]mm[:]ss'
    } else if (formatStr === 'MD') {
      return 'MM[-]DD'
    } else if (formatStr === 'YMDHM') {
      return 'YYYY[-]MM[-]DD HH[:]mm'
    } else if (formatStr === 'YMDHM0') {
      return 'YYYY[.]MM[.]DD HH[:]mm'
    } else if (formatStr === 'YMDHM1') {
      return 'YYYYMMDD HH[:]mm'
    } else if (formatStr === 'MDHM') {
      return 'MM[-]DD HH[:]mm'
    } else if (formatStr === 'DHM') {
      return 'DD HH[:]mm'
    } else {
      return ''
    }
  } catch (e) {
    return 'YYYY[-]MM[-]DD HH[:]mm[:]ss'
  }
}

function getVarValue(key) {
  let v = ''
  try {
    let vgfs = storage.getItemObj(storage.VGFS) || []
    if (vgfs.length > 0) {
      for (let i = vgfs.length - 1; i >= 0; i--) {
        let g = vgfs[i]
        if (g.id === key || g.key === key) {
          v = g.value
        }
      }
    }
    if (!v) {
      let url = window.location.search.substring(1)
      let vars = url.split('&')
      for (let i = 0; i < vars.length; i++) {
        let pars = vars[i].split('=')
        if (pars.length === 2 && pars[0] === key) {
          v = pars[1]
        }
      }
    }
    if (!v && router.currentRoute) {
      let ps = router.currentRoute.query || {}
      for (let k in ps) {
        if (k === key) {
          v = router.currentRoute.query[k]
        }
      }
    }
  } catch (e) { }
  return v
}

export function formatDate(v, formatStr) {
  if (v && typeof v === 'string') {
    if (v.length >= 10 && v.indexOf('-') === -1 && v.indexOf('.') === -1 && v.indexOf('/') === -1) {
      v = parseInt(v)
    } else {
      return v
    }
  }
  // moment.tz.setDefault('GMT+8')
  try {
    if (!v) {
      return ''
    }
    let f = formatDateStyle(formatStr)
    if (f) {
      return moment(v).format(f)
    } else {
      if (v === null || v === undefined) {
        return ''
      }
      if (formatStr === 'dateformatvar') {
        // 动态变量
        let fs = getVarValue(formatStr)
        if (!fs) {
          return v + ''
        }
        f = formatDateStyle(fs)
        if (f) {
          return moment(v).format(f)
        }
      }
      return v + ''
    }
  } catch (e) {
    console.warn(e)
    return v
  }
}

export function huanBiTime(v, formatStr, interval) {
  if (v && typeof v === 'string') {
    v = parseInt(v)
  }
  if (!interval || isNaN(parseInt(interval))) {
    interval = 1
  }

  try {
    if (!v) {
      return v
    } else if (formatStr === 'QUARTER') {
      return moment(v).subtract(interval, 'quarters').toDate().getTime()
    } else if (formatStr === 'MONTH') {
      return moment(v).subtract(interval, 'months').toDate().getTime()
    } else if (formatStr === 'WEEK') {
      return moment(v).subtract(interval, 'weeks').toDate().getTime()
    } else if (formatStr === 'DAY') {
      return moment(v).subtract(interval, 'days').toDate().getTime()
    } else {
      return moment(v).subtract(interval, 'months').toDate().getTime()
    }
  } catch (e) {
    console.warn(e)
    return v
  }
}

export function tongBiTime(time, interval) {
  try {
    if (!interval || isNaN(parseInt(interval))) {
      interval = 1
    }
    if (!time) {
      return time
    } else {
      return moment(time).subtract(interval, 'years').toDate().getTime()
    }
  } catch (e) {
    console.warn(e)
    return time
  }
}

export function strToTime(str) {
  if (str) {
    if (str.length > 19) {
      str = str.substring(0, 19)
    }
    str = str.replace(/-/g, '/')
    return new Date(str).getTime()
  }
  return 0
}
