
import Cookies from 'js-cookie'

function DcStJs(clientId, url) {
    this.clientId = clientId
    this.url = url
    this.ws = null
    this.browser = {}

    function generateUniqueString(length) {
        let result = ''
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        const charactersLength = characters.length
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength))
        }
        return result
    }
    if (!clientId) {
        this.clientId = generateUniqueString(20)
    }

    this.init()
}

DcStJs.prototype.init = function () {
    if (window.g.dcStAble !== true) {
        return
    }
    let self = this
    function getBrowserName() {
        var userAgent = navigator.userAgent || ''
        if (userAgent.indexOf('Opera') !== -1 || userAgent.indexOf('OPR') !== -1) {
            return 'Opera'
        } else if (userAgent.indexOf('Edg') !== -1) {
            return 'Microsoft Edge'
        } else if (userAgent.indexOf('Chrome') !== -1) {
            return 'Google Chrome'
        } else if (userAgent.indexOf('Safari') !== -1) {
            return 'Safari'
        } else if (userAgent.indexOf('Firefox') !== -1) {
            return 'Mozilla Firefox'
        } else if (userAgent.indexOf('Trident') !== -1) {
            return 'Internet Explorer'
        } else {
            return 'Unknown'
        }
    }

    function getOperatingSystem() {
        var platform = navigator.platform || ''
        var userAgent = navigator.userAgent || ''
        let operatingSystem = 'Unknown'
        if (platform.indexOf('Win') !== -1) {
            operatingSystem = 'Windows'
        } else if (platform.indexOf('Mac') !== -1) {
            operatingSystem = 'Mac OS'
        } else if (platform.indexOf('Linux') !== -1) {
            operatingSystem = 'Linux'
        } else if (platform.indexOf('iPhone') !== -1) {
            operatingSystem = 'iOS'
        } else if (platform.indexOf('Android') !== -1) {
            operatingSystem = 'Android'
        } else if (userAgent.indexOf('Windows Phone') !== -1) {
            operatingSystem = 'Windows Phone'
        }
        return operatingSystem
    }

    function getDeviceType() {
        var userAgent = navigator.userAgent || ''
        if (userAgent.match(/Tablet|iPad/i)) {
            return 'Tablet'
        } else if (userAgent.match(/Mobile/i)) {
            return 'Mobile'
        } else {
            return 'Desktop'
        }
    }

    function getBrowserVersion() {
        const userAgent = navigator.userAgent
        let version = 'Unknown'
        // For Chrome
        if (/Chrome\/([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/Chrome\/([0-9]+)/)[1]
            // For Firefox
        } else if (/Firefox\/([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/Firefox\/([0-9]+)/)[1]
            // For Safari
        } else if (/Version\/([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/Version\/([0-9]+)/)[1]
            // For Internet Explorer
        } else if (/MSIE ([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/MSIE ([0-9]+)/)[1]
            // For Microsoft Edge
        } else if (/Edg\/([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/Edg\/([0-9]+)/)[1]
            // For Opera
        } else if (/Opera\/([0-9]+)/.test(userAgent)) {
            version = userAgent.match(/Opera\/([0-9]+)/)[1]
        }
        // For other browsers, return Unknown
        return version
    }
    self.browser = { browserName: getBrowserName(), operatingSystem: getOperatingSystem(), deviceType: getDeviceType(), browserVersion: getBrowserVersion() }

    let prefix = ''
    let location = window.location || ''
    if(location && location.protocol.startsWith('http:')){
        prefix = 'ws://' + location.host
    }else if(location && location.protocol.startsWith('https:')){
        prefix = 'wss://' + location.host
    }
    // 调试模式
    if(window.g.wsDebugger){ 
        prefix = ''
    }
    let wsUrl = prefix + ''+window.g.vue_app_base_ws_api + '/dcstws?code=' + self.clientId
    if (self.url) {
        if (self.url.indexOf('/') === 0) {
            self.url = prefix + '' + window.g.vue_app_base_ws_api + self.url
        }
        wsUrl = self.url
    }
    if (self.ws) {
        try {
            self.ws.close()
            self.ws = null
        } catch (e) { }
    }
    self.ws = new WebSocket(wsUrl)
    self.ws.onopen = (evt) => {
    }
    self.ws.onmessage = (evt) => {
    }
    self.ws.onclose = function (evt) {
        self.ws = null
    }
    self.ws.onerror = function (evt) {
        var msg = evt.data
        console.log(msg)
    }
}

DcStJs.prototype.report = function ({ pageType, compType, t, d, path, title, userid, username, starttimestamp, clientId }) {
    let self = this
    try {
        if (window.g.dcStAble !== true) {
            return
        }
        let jsid = Cookies.get('JSESSIONID')
        if (!jsid) {
            jsid = clientId
        }

        let { browserName, operatingSystem, deviceType, browserVersion } = self.browser
        let data = { pageType, compType, t, d, path, title, userid, username, starttimestamp, clientId: jsid, browserName, operatingSystem, deviceType, browserVersion }
        if (!self.ws) {
            self.init()
        }
        setTimeout(() => {
            self.ws.send(JSON.stringify(data))
        }, 1000)
    } catch (e) {
        // console.log(e)
    }
}

DcStJs.prototype.close = function () {
    let self = this
    if (self.ws) {
        try {
            self.ws.close()
            self.ws = null
        } catch (e) { }
    }
}

export { DcStJs }
