<template>
  <div class="graph-card tech">
    <div slot="title" class="card-header">
      <!---->
      <!--<a-radio-group v-model="direction" button-style="solid" @change="updateGraphByDirection">-->
        <!--<a-radio-button v-for="(label,key) in directionMap" :value="key" :key="key">-->
          <!--{{label}}-->
        <!--</a-radio-button>-->
      <!--</a-radio-group>-->
      <el-radio-group :value="direction" @input="updateGraphByDirection">
        <el-radio-button v-for="(label,key) in directionMap" :label="key" :key="key" style="margin-right: 5px">{{label}}</el-radio-button>
      </el-radio-group>
      <div class="right graph-toolbar">
        <Toolbar :initSize="initSize" @screenful="getScreenful"/>
      </div>
    </div>
    <Legend/>
    <Container :height="graphHeight"></Container>
    <!--<Detail v-model="drawerVisible"-->
            <!--getContainer="#wrapper"-->
            <!--:type="detailType"-->
            <!--v-if="!hiddenDetail"-->
            <!--:data="detailModel"-->
            <!--:isScreenful="isScreenful"></Detail>-->
  </div>
</template>
<script>
  import { get } from 'lodash'
  import { mixin } from './graph/config'
  import Detail from './graph/components/Detail'
  import Container from './graph/components/Container'
  import Legend from './graph/components/Legend'
  import Toolbar from './graph/components/Toolbar'
  import { directionMap } from './graph/const'
  import storage from '@/utils/storage.js'
  import service from '@/api/data.js'
  // import { getUrlParam } from '@/utils/index'
  import axios from 'axios'
  export default {
    name: 'TopoEditor',
    mixins: [mixin],
    components: { Detail, Container, Legend, Toolbar },
    props: {
      // 默认主题default，备选主题tech
      theme: {
        type: String,
        default: 'tech'
      },
      tableId: { // 数据表id，初始化画布必须参数！
        type: String,
        default: '10b237cec4edce9d619fbfc32bd03251',
      },
      datamapOrgId: {
        type: String,
        default: '',
      },
      datamapXsid: {
        type: String,
        default: '',
      },
      datamapAuth: {
        type: String,
        default: '',
      },
      data: {
        type: Object,
        default: () => {}
      },
      dataParam: {
        type: Object,
        default: () => {}
      },
      dataSourceType: { // 数据源类型，初始化画布必须参数！
        type: String,
        default: ''
      },
      height: { // 画布高度
        type: Number,
        default: 500
      },
      hiddenDetail: { // 用来控制拓扑图点击查看详情，依赖a-drawer，科技风为true
        type: Boolean,
        default: true
      }
    },
    data () {
      return {
        direction: 'UPSTREAM',
        dataId: '',
        directionMap,
        graphHeight: 500
      }
    },
    computed: {
      initSize () {
        return {
          width: this.currentWidth,
          height: this.graphHeight
        }
      }
    },
    watch: {
      height: {
        handler (value) {
          this.graphHeight = value
        },
        immediate: true
      },
      data: {
        handler (value) {
          this.resetData()
          const tables = get(this.responseData, '0.tables', [])
          const lineages = get(this.responseData, '0.lineages', [])
          this.responseData = [{
            tables: [...tables, ...(get(value, 'tables', []) || [])],
            lineages: [...lineages, ...(get(value, 'lineages', []) || [])]
          }]
          this.renderGraph()
        },
        immediate: true
      }
    },
    mounted () {
      this.currentWidth = this.$el.clientWidth
      // if (this.getVGFSData('direction')) {
      //   this.direction = this.getVGFSData('direction')
      // }
      this.topoData = this.data
      if (this.dataParam) {
        this.dataId = this.dataParam.config.topoDataId || ''
      }
      this.initGraphInstance()
      this.updateGraphByDirection()
    },
    methods: {
      rightmenuevent ({ label, value, pos, data }) {
        this.$emit('rightmenuevent', { label, value, pos, data })
      },
      // 获取数据
      getData (tableId = this.tableId, direction = this.direction, deepth = 3, datamapOrgId = this.datamapOrgId, datamapXsid = this.datamapXsid, datamapAuth = this.datamapAuth) {
        let items = ''
        items = [
          { name: 'direction', value: direction || '' },
          { name: 'tableId', value: tableId || '' },
          { name: 'deepth', value: deepth || '' },
          { name: 'datamap_orgId', value: datamapOrgId || '' },
          { name: 'datamap_xsid', value: datamapXsid || '' },
          { name: 'datamap_auth', value: datamapAuth || '' }
        ]
        let option = {
          dataid: this.dataId,
          params: [{ varname: '_', items: items }]
        }
        console.log(option)
        this.dataFilter(option).then((res, rej) => {
          if (res.data.items && res.data.items.length > 0) {
              this.data = res.data.items[0]
            } else {
              this.data = []
              // this.$message.warning('暂无数据')
              // this.$loading.hide()
            }
        })
        // this.$loading.show()
        // return this.$dataAssetsApi.getAsBloodRelationByTable(
        //   this.storeCurrentOrg,
        //   this.storeCurrentProject,
        //   tableId,
        //   direction,
        //   deepth
        // ).then(({ code, message, data }) => {
        //   if (code === 200) {
        //     if (!isEmpty(data)) {
        //       const tables = get(this.responseData, '0.tables', [])
        //       const lineages = get(this.responseData, '0.lineages', [])
        //       this.responseData = [{
        //         tables: [...tables, ...(get(data, 'tables', []) || [])],
        //         lineages: [...lineages, ...(get(data, 'lineages', []) || [])]
        //       }]
        //       this.renderGraph()
        //     } else {
        //       this.$message.warning('暂无数据')
        //       this.$loading.hide()
        //     }
        //   } else {
        //     this.$message.warning(message)
        //     this.$loading.hide()
        //   }
        // }).catch(() => {
        //   this.$loading.hide()
        // })
      },
      updateGraphByDirection (val = this.direction) {
        this.resetData()
        this.drawerVisible = false
        this.direction = val
        const currentComboConfig = this.G.get('defaultCombo')
        this.G.set('defaultCombo', {
          ...currentComboConfig,
          direction: val
        })
        if (this.getVGFSData('direction')) {
          let tableId = this.tableId
          if (this.getVGFSData('tableId', 'tableId')) {
            tableId = this.getVGFSData('tableId', 'tableId')
          }
          this.getData(tableId, val)
        }
        this.addVGFSData('direction', 'direction', this.direction)
      },
      dataFilter (data) {
        service.source = axios.CancelToken.source()
        data.params = [...this.buildUrlParams(), ...data.params]
        return service._getFilter(data)
      },
      buildUrlParams() {
        let items = []

        try {
          let url = window.location.search.substring(1)
          let vars = url.split('&')
          for (let i = 0; i < vars.length; i++) {
            let pars = vars[i].split('=')
            if (pars.length === 2) {
              let item = { name: pars[0], value: pars[1] }
              items.push(item)
            }
          }
        } catch (e) {}

        try {
          let ps = this.$route.query || {}
          for (let k in ps) {
            let item = { name: k, value: this.$route.query[k] }
            items.push(item)
          }
        } catch (e) {}

        try {
          if (
            this.dataParam &&
            this.dataParam.json &&
            this.dataParam.json.srcparam
          ) {
            for (let k in this.dataJson.srcparam) {
              let item = { name: k, value: this.dataJson.srcparam[k] }
              items.push(item)
            }
          }
        } catch (e) {}

        try {
          if (
            this.dataParam &&
            this.dataParam.json &&
            this.dataParam.json.ds &&
            this.dataParam.json.ds.requestParam
          ) {
            let requestParam =
              JSON.parse(this.dataParam.json.ds.requestParam) || {}
            for (let key in requestParam) {
              let item = { name: key, value: requestParam[key] }
              items.push(item)
            }
          }
        } catch (e) {}

        let po = storage.getItemObj(Storage.CUR_PO)
        if (po && po.ssoToken) {
          let item = { name: 'dcSsoToken', value: po.ssoToken }
          items.push(item)
        }

        let params = { varname: '_', items: items }
        return [params]
      },
      addVGFSData(id, key, value) {
        let vgfs = storage.getItemObj(storage.VGFS) || []
        if (vgfs.length > 0) {
          for (let i = vgfs.length - 1; i >= 0; i--) {
            let g = vgfs[i]
            if (g.id === id) {
              vgfs.splice(i, 1)
            }
          }
        }
        vgfs.push({ id: id, key: key, value: value })

        storage.setItem(storage.VGFS, vgfs)
      },
      getVGFSData (id, key) {
        let vgfs = storage.getItemObj(storage.VGFS) || []
        if (vgfs.length > 0) {
          for (let i = vgfs.length - 1; i >= 0; i--) {
            let g = vgfs[i]
            if (g.id === id || g.key === key) {
              return g.value
            }
          }
        }
        return ''
      },
      getScreenful (value) {
        this.isScreenful = value
        this.$nextTick(() => {
          if (value) {
            this.graphHeight = window.screen.height - 65
          } else {
            this.graphHeight = this.height
          }
        })
      },
      /**
       * 优化拓扑图展示初始位置，保证在页面初始化下可以看到更多部分
       */
      optimizePosition () {
        this.G.translate(0, -100)
      }
    }
  }
</script>

<style lang="scss" scoped>
  @import "tech-style";

  .graph-card {
    width: 100%;
    height: 100%;
    ::v-deep {
      .body {
        padding: 0;
        overflow: hidden;
      }
    }
  }

  .card-header {
    margin: 10px auto 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: nowrap;
    width: 98%;
    padding: 15px;
    height: 52px;
    background-image: linear-gradient(270deg, rgba(0,47,119,0.30) 0%, rgba(34,90,176,.4) 100%);
    .right {
      display: flex;
      justify-content: space-between;

    }
    .graph-toolbar {
      display: flex;
      align-items: center;
    }
    ::v-deep .el-radio-group{
      white-space: nowrap;
    }
    ::v-deep .el-radio-button--medium .el-radio-button__inner{
      background: rgba(59,139,255,.1);
      font-size: 16px;
      color: #BFD9FF;
      letter-spacing: 0;
      font-weight: 400;
      border: none;
      box-shadow: none;
      height: 40px;
      box-sizing: border-box;
      border-bottom: 2px solid transparent;
    }
    ::v-deep .el-radio-button__orig-radio:checked+.el-radio-button__inner{
      border: none;
      font-size: 16px;
      color: #FFFFFF;
      letter-spacing: 0;
      font-weight: 500;
      box-shadow: none;
      background-image: linear-gradient(180deg, rgba(0,225,228,0.00) 0%, rgba(0,225,228,.4) 100%);
      border-bottom: 2px solid #00E1E4;
      height: 40px;
      box-sizing: border-box;
    }
  }
</style>
