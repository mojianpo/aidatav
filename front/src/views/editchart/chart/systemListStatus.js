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
import storage from '@/utils/storage.js'
export default {
    converter: function (json, srcdata, param) {
        if (!json || !srcdata) {
            return {
                type: 'stateChart'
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
        let bignamefield = obj.bignamefield
        let bigdatafield = obj.bigdatafield
        let namefield = obj.namefield
        let datafield = obj.datafield
        let subnamefield = obj.subnamefield
        let vgfs = []

        let gfs = storage.getItemObj(storage.VGFS) || []
        gfs.forEach(e => {
            vgfs.push(e)
        })

        let datas = []

        srcdata.forEach((one, index) => {
            let bigname = one[bignamefield]
            let items = one[bigdatafield]
            let namedata = one[namefield]
            let dataoption = one[datafield]
            let subname = one[subnamefield]

            let newitem = {
                bigname,
                items,
                namedata,
                dataoption,
                subname,
                srcitem: one
            }
            datas.push(newitem)
        })

        result.config = obj
        result.datas = datas
        return result
    }
}
