import request from '@/utils/request'
class PollingService {
  constructor() {
    this.intervalId = 0
    this.requestParams = []
    this.subscribers = []
  }

  startPolling(pollingInterval) {
    this.intervalId = window.setInterval(() => {
      if (this.requestParams.length > 0) {
        const params = this.requestParams
        this.makeRequest(params)
      }
      // 清理请求
      this.requestParams = []
    }, pollingInterval)
  }

  stopPolling() {
    clearInterval(this.intervalId)
  }

  addRequestParams(params) {
    this.requestParams.push(params)
  }

  makeRequest(params) {
    const uniqueArray = params
      .slice()
      .reverse()
      .filter(
        (v, i, a) =>
          a.findIndex((t) => t.dataid === v.dataid && t.compId === v.compId) ===
          i
      )

    request
      .post('/api/v1/analysisData/dataFilters', uniqueArray)
      .then((res) => {
        if (res && res.data) {
          const items = res.data.items || []
          for (let i = 0; i < items.length; i++) {
            this.publish(items[i].compId, items[i])
          }
        }
      })
  }

  subscribe(compId, callback) {
    if (!this.subscribers[compId]) {
      this.subscribers[compId] = []
    }
    this.subscribers[compId].push(callback)
  }

  clearsubscribe(compId) {
    delete this.subscribers[compId]
  }

  publish(compId, data) {
    if (this.subscribers[compId]) {
      this.subscribers[compId].forEach((callback) => callback(data))
    }
  }
}

const pollingService = new PollingService()
pollingService.startPolling(250)

export default pollingService
