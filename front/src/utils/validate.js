export function isvalidRequired (str) {
  if (str && str !== undefined && str !== null && str.trim().length > 0) {
    return true
  } else {
    return false
  }
}

export function isvalidUsername (str) {
  const userName = /^[a-zA-Z0-9_]{4,16}$/
  return userName.test(str)
}

export function isValidVarname (str) {
  const varname = /^[a-zA-Z_\u4e00-\u9fa5][a-zA-Z_0-9\u4e00-\u9fa5]{0,}$/
  return varname.test(str)
}

/* 合法uri  */
export function validateURL (textval) {
  const urlregex = /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  return urlregex.test(textval)
}

/* 小写字母 */
export function validateLowerCase (str) {
  if (str.trim().length === 0) {
    return true
  }
  const reg = /^[a-z]+$/
  return reg.test(str)
}

/* 大写字母 */
export function validateUpperCase (str) {
  if (str.trim().length === 0) {
    return true
  }
  const reg = /^[A-Z]+$/
  return reg.test(str)
}

/* 大小写字母 */
export function validatAlphabets (str) {
  if (str.trim().length === 0) {
    return true
  }
  const reg = /^[A-Za-z]+$/
  return reg.test(str)
}

export function isvalidMobile (str) {
  if (!str) {
    return true
  }
  if (str.startsWith('+')) {
    str = str.substr(1)
  }
  if (str.startsWith('861')) {
    str = str.substr(2)
  }
  if (str.startsWith('1') && str.length === 11) {
    return true
  } else {
    return false
  }
}

export function isValidNumber (str) {
  if (str === 0 || str === '0') {
    return true
  }
  if (str === null || str === undefined) {
    return true
  }
  str = parseInt(str)
  if (isNaN(str)) {
    return false
  } else {
    return true
  }
}

export function isValidDate (str) {
  if (!str) {
    return false
  }
  let index = ('' + str).indexOf('.')
  if (index >= 0) {
    return false
  }
  try {
    let t = new Date(str).getTime()
    if (t && t > 28800000) {
      return true
    } else {
      return false
    }
  } catch (e) {
    return false
  }
}

export function msgFormat (str, params) {
  let result = str
  if (params === undefined || params === null) {
    return result
  }
  if (typeof params === 'string') {
    params = [params]
  }
  if (params instanceof Array === false) {
    for (let key in params) {
      let v = params[key]
      if (v === undefined || v === null || v === '') {
        v = ''
      }
      let reg = new RegExp('({' + key + '})', 'g')
      result = result.replace(reg, v)
    }
  } else {
    for (let i = 0; i < params.length; i++) {
      let v = params[i]
      if (v === undefined || v === null || v === '') {
        v = ''
      }
      let reg = new RegExp('({)' + i + '(})', 'g')
      result = result.replace(reg, params[i])
    }
  }
  return result
}
