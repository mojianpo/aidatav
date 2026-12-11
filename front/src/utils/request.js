/*eslint-disable */
import axios from 'axios'
import { Message, Loading } from 'element-ui'
import router from '@/router/index'
import i18n from '@/lang'
import storage from '@/utils/storage'
import { getUrlParam, getHashValue } from '@/utils/index'
import login from '@/api/login'
import crypto from 'crypto-js'

const options = {
  target: document.body,
  text: '',
  lock: true,
  fullscreen: true,
  background: 'rgba(0,0,0,0)',
}
let loadingInstance = null

function showLoading() {
  loadingInstance = Loading.service(options)
}

function closeLoading() {
  if (loadingInstance) {
    loadingInstance.close()
    loadingInstance = null
  }
}

// create an axios instance
const service = axios.create({
  baseURL: window.g.vue_app_base_api, // api 的 base_url
  timeout: window.g.timeout * 1000, // request timeout
  withCredentials: true,
})

/**
 * 磐基api签名处理
 * 签名相关约定：
 *    1. 参数值为控制符串、null、undefined不参与签名
 *    2. 如果post请求的参数是一个空数组，则不参与签名，认为没有参数
 *    3. 如果请求中既有url参数，又有post请求体，是数组的请求体不参与签名
 *    4. 请求体只有是json格式的的才参与签名
 * */
function cMobileSign({ url, data, params, paramsSerializer }, time) {
  let newData = {}
  if (url.includes('?')) {
    newData = queryParamsToObj(url)
  }
  let addParams = ''
  if (!paramsSerializer) {
    Object.prototype.toString.call(data) === '[object Array]'
      ? Object.assign(newData, params)
      : Object.assign(newData, params, data)
  }
  addParams = objKeySort(newData)
  return crypto
    .SHA256('xEVHZioBdrDZjHvfca9XGob2fruAM0b1' + addParams + time)
    .toString()
}

function objKeySort(data) {
  let addParams = ''
  if (
    data &&
    Object.keys(data).length &&
    Object.prototype.toString.call(data) === '[object Object]'
  ) {
    const newkey = Object.keys(data).sort()
    const newObj = {}
    for (let i = 0; i < newkey.length; i++) {
      let curIndexData = data[newkey[i]]
      if (typeof curIndexData === 'string' && curIndexData.trim() === '') {
        curIndexData = ''
      }
      if (
        curIndexData !== undefined &&
        curIndexData !== null &&
        curIndexData !== ''
      ) {
        if (
          Object.prototype.toString.call(curIndexData) === '[object Array]' ||
          Object.prototype.toString.call(curIndexData) === '[object Object]'
        ) {
          newObj[newkey[i]] = JSON.stringify(curIndexData)
        } else {
          newObj[newkey[i]] =
            typeof curIndexData === 'string'
              ? curIndexData.trim()
              : curIndexData
        }
      }
    }
    addParams = Object.entries(newObj)
      .map(([key, value]) => `${key}=${value}`)
      .join('&')
  }
  return addParams
}

function queryParamsToObj(str) {
  const index = str.indexOf('?')
  const obj = {}
  let queryStr = ''
  if (index !== -1) {
    queryStr = str.slice(index + 1)
    const arr = queryStr.split('&')
    for (const item of arr) {
      const keyValue = item.split('=')
      obj[keyValue[0]] = keyValue[1]
    }
  }
  return obj
}

// function getQueryString(url) {
//   const index = url.indexOf("?")
//   const obj = {}
//   if (index === -1) return obj
//   const queryStr = url.slice(index + 1)
//   const arr = queryStr.split("&")
//   for (const item of arr) {
//     const keyValue = item.split("=")
//     obj[keyValue[0]] = keyValue[1]
//   }
//   return obj
// }

// function objKeySort(data, config) {
//   const crypto = require("crypto")
//   const sha256 = crypto.createHash("sha256")
//   let addParams = ""
//   if (data && Object.keys(data).length && Object.prototype.toString.call(data) === "[object Object]") {
//     const newkey = Object.keys(data).sort()
//     const newObj = {}
//     for (let i = 0; i < newkey.length; i++) {
//       if (data[newkey[i]] !== undefined && data[newkey[i]] !== null && data[newkey[i]] !== "") {
//         if (Object.prototype.toString.call(data[newkey[i]]) === "[object Array]" || Object.prototype.toString.call(data[newkey[i]]) === "[object Object]") {
//           newObj[newkey[i]] = JSON.stringify(data[newkey[i]])
//         } else {
//           if (typeof data[newkey[i]] === "string") {
//             newObj[newkey[i]] = data[newkey[i]].trim()
//           } else {
//             newObj[newkey[i]] = data[newkey[i]]
//           }
//         }
//       }
//     }
//     addParams = Object.entries(newObj)
//       .map(([key, value]) => `${key}=${value}`)
//       .join("&")
//   }
//   const time = new Date().valueOf() + localStorage.getItem('apiTimeInterval') || 0
//   config.headers["timeStamp"] = time
//   config.headers["sign"] = sha256.update("xEVHZioBdrDZjHvfca9XGob2fruAM0b1" + addParams + time).digest("hex")
// }
// request interceptor
service.interceptors.request.use(
  (config) => {
    if (
      config.url.indexOf('/api/') === -1 &&
      config.url.indexOf('/snapshot/') === -1
    ) {
      // showLoading()
    }
    if (config.method === 'get') {
    } else {
      config.headers['Content-Type'] = 'application/json'
    }

    config.headers['synckey'] = window.g.synckey
    config.headers['pjid'] = getUrlParam('pjid') || ''
    config.headers['groupId'] = getUrlParam('groupId') || ''
    config.headers['tenantId'] = getUrlParam('t') || getHashValue('t') || ''
    let wgtoken = ''
    if (storage.getItem('token') && storage.getItem('token').length > 0) {
      wgtoken = storage.getItem('token')
    }
    config.headers['token'] =
      storage.getItem(storage.CUR_TOKEN) || wgtoken.substring(7, wgtoken.length)

    let user = storage.getItemObj(storage.CUR_PO)
    if (user && user.ssoToken) {
      config.headers['ssoToken'] = user.ssoToken
    }
    let ssoSid = ''

    if (user && user.ssoSid) {
      config.headers['ssoSid'] = user.ssoSid
      ssoSid = user.ssoSid
    }
    if (!ssoSid) {
      ssoSid = getUrlParam('sid') || ''
    }
    if (ssoSid && ssoSid.length != 0) {
      config.headers['ssoSid'] = ssoSid
    }
    if (user && user.refreshToken) {
      config.headers['refreshToken'] = user.refreshToken
    }

    // return config

    // let newData = config.params || config.data
    // if (config.url.includes("?")) {
    //   let obj = getQueryString(config.url)
    //   if (config.params || config.data) {
    //     obj = Object.assign({}, config.params || config.data, obj)
    //   }
    //   newData = obj
    // }
    // objKeySort(newData, config)
    const time =
      new Date().valueOf() +
      parseInt(localStorage.getItem('apiTimeInterval') || 0)
    // 当前时间加上客户端时间与服务端时间的差值
    config.headers['timeStamp'] = time
    config.headers['sign'] = cMobileSign(config, time)
    return config
  },
  (error) => {
    // Do something with request error
    Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use(
  // response => response,
  (response) => {
    // closeLoading()
    const res = response.data
    if (response.status === 401 || (res && res.code === 401)) {
      if (response.request && response.request.responseURL) {
        if (response.request.responseURL.indexOf('/api/') > 0) {
          return response
        }
      }
      // if (router.currentRoute.path !== '/login') {
      // storage.clear()
      //   location.href = login.getLoginUrl()
      // }

      return Promise.reject(new Error('当前用户已失效,请重新登录!'))
    } else if (res && res.code && res.code !== 200 && res.code !== '200') {
      let msg = res.msg || i18n.t('action.defmsg')
      Message({
        message: msg,
        type: 'error',
        duration: 3 * 1000,
      })
      return Promise.reject(new Error('error'))
    } else {
      return response
    }
  },
  (error) => {
    // closeLoading()
    if (error && error.message === 'Network Error') {
      Message({
        message: i18n.t('common.networkerror'),
        type: 'error',
        duration: 5 * 1000,
      })
      // router.push({ path: '/500', params: { msg: i18n.t('common.networkerror') } })
      return Promise.reject(error)
    }
    if (
      (error.response && error.response.status === 401) ||
      (error.response &&
        error.response.data &&
        error.response.data.code === 401)
    ) {
      Message({
        message: i18n.t('当前用户已失效,请重新登录!'),
        type: 'error',
        duration: 3 * 1000,
      })
      // storage.clear()
      // location.href = login.getLoginUrl()
      return Promise.reject('当前用户已失效,请重新登录!')
    } else if (error.response && error.response.status === 403) {
      Message({
        message: i18n.t('common.error403'),
        type: 'error',
        duration: 3 * 1000,
      })
      // if (
      //   (storage.getItem(storage.CUR_TOKEN) || '') &&
      //   storage.getItemObj(storage.CUR_PO) !== null
      // ) {
      //   // router.push({
      //   //   path: '/500',
      //   //   params: {
      //   //     msg: i18n.t('common.error403')
      //   //   }
      //   // })
      // } else {
      //   location.href = login.getLoginUrl()
      // }
      return Promise.reject(error)
    } else {
      let response = error.response
      let msg = error.message
      if (
        response &&
        response.data &&
        response.data.code &&
        response.data.code === 500
      ) {
        msg = response.data.msg || ''
        if (!msg) {
          msg = i18n.t('common.error')
        }
        let json = null
        if (msg.startsWith('{') || msg.startsWith('[')) {
          json = JSON.parse(msg)
        }
        if (json !== undefined && json !== null) {
          if (json instanceof Array) {
            let table = "<div class='msgbox'>"
            for (let item of json) {
              if (typeof item === 'string') {
                table += '<p>' + item + '</p>'
              } else {
                table += '<p>' + item.message + '</p>'
              }
            }
            table += '</div>'
            Message.error({
              type: 'error',
              message: table,
              customClass: 'request-messagebox',
              dangerouslyUseHTMLString: true,
            })
          } else {
            Message.error({
              type: 'error',
              message: msg,
              customClass: 'request-messagebox',
            })
          }
        } else {
          Message({
            type: 'error',
            message: msg,
            duration: 3 * 1000,
          })
        }
      } else {
        if (router === undefined || router.currentRoute.path === '/login') {
          if (response.data.code === 302) {
          } else {
            Message({
              message: msg,
              type: 'error',
              duration: 3 * 1000,
            })
          }
        } else {
          if (
            response &&
            response.data &&
            response.data.code &&
            (response.data.code === 401 ||
              response.data.code === 403 ||
              response.data.code === 808 ||
              response.data.code === 302)
          ) {
          } else if (!response) {
          } else {
            Message({
              message: msg,
              type: 'error',
              duration: 3 * 1000,
            })
          }
        }
      }
      return Promise.reject(error)
    }
  }
)

export default service
