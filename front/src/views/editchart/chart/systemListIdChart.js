import {
    // dataConverter
} from '@/utils/commonDataConverter'
import {
    // deepMerge
} from '@/utils/index.js'
import {
    // formatDate,
} from '@/utils/commonDate.js'
import chartSrv from '@/components/ChartList/charts.js'
export default {
    converter: function (json, srcdata, param) {
        if (!json || !srcdata) {
            return {
                type: 'systemListIdChart'
            }
        }
        // 获取attrs参数
        let attrs = json.attrs || []
        let result = {}
        result.theme = json.themeId || 'white'
        result.themeId = json.themeId || 'white'
        result.srcdata = srcdata
        result.type = json.type

        let obj = chartSrv.mergeAttrs(json.type, attrs)
        let ignorefield = obj.ignorefield || ''
        let removeProperties = function (map, ignorefield) {
            if (!map || !ignorefield) {
                return map
            }
            let removevalues = ignorefield.split(',')
            var newObj = {}
            for (var key in map) {
                if (!removevalues.includes(key)) {
                    newObj[key] = map[key]
                }
            }
            return newObj
        }

        let datas = []

        srcdata.forEach((one, index) => {
            let name = one[obj.namefield]
            let items = one[obj.itemsfield] || []
            let newitems = []
            items.forEach((item, i) => {
                let subname = item[obj.subnamefield]
                let subdata = item[obj.subdatafield]
                let subitem = removeProperties(item, ignorefield)
                let newitem = {
                    subname,
                    subdata,
                    subitem
                }
                newitems.push(newitem)
            })

            datas.push({
                name: name,
                items: newitems
            })
        })
        result.config = obj
        result.datas = datas
        return result
    }
}
