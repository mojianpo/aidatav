<template>
  <div :ref="ref" class="filterVarData">
    <template>
      <template
        v-if="
          mergedConfig.type === 'select' ||
          mergedConfig.type === 'dateformatselect' ||
          mergedConfig.type === 'varsortselect' ||
          mergedConfig.type === 'polymodelselect'
        "
      >
        <ElSelectV2
          v-if="mergedConfig.virtualList"
          :popper-class="`popover${themeId}1`"
          ref="filterVarDataSelect"
          @change="selectChanged"
          :placeholder="mergedConfig && mergedConfig.writeplace"
          v-model="sdata"
          :options="selectData"
          :clearable="mergedConfig && mergedConfig.clearable"
          filterable
          :multiple="
            dataParam && dataParam.config && dataParam.config.multiAble
          "
          :label-key="labelField || 'label'"
          :value-key="idField || 'value'"
          size="mini"
        />
        <el-select
          v-else
          v-model="sdata"
          :popper-class="`popover${themeId}1`"
          ref="filterVarDataSelect"
          @change="selectChanged"
          :placeholder="mergedConfig && mergedConfig.writeplace"
          :clearable="mergedConfig && mergedConfig.clearable"
          filterable
          :multiple="
            dataParam && dataParam.config && dataParam.config.multiAble
          "
          size="mini"
        >
          <el-option
            v-for="(option, index) in selectData"
            :key="new Date().getTime() + index"
            :label="option[labelField] || ''"
            :value="option[idField]"
          ></el-option>
        </el-select>
      </template>
      <template v-else>
        <tree-select
          ref="filterVarDataSelect"
          v-model="treevalue"
          :placeholder="(mergedConfig && mergedConfig.writeplace) || ''"
          @open="openmenu"
          :multiple="mergedConfig && mergedConfig.multiAble"
          :appendToBody="true"
          :options="treeParams"
          @input="treechanged"
        />
      </template>
    </template>
  </div>
</template>

<script>
/*eslint-disable */
import { deepMerge, deepClone } from '@/utils/index'
import bus from '@/utils/bus.js'
import storage from '@/utils/storage.js'
import autoResize from '@/mixin/autoResize'
import treeSelect from '@riophae/vue-treeselect'
import '@riophae/vue-treeselect/dist/vue-treeselect.css'
import $ from 'jquery'

export default {
  name: 'filterVarDataChart',
  mixins: [autoResize],
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      },
    },
  },
  components: {
    treeSelect,
  },
  data() {
    return {
      themeId: 'white',
      treevalue: null,
      treeidField: '',
      treeParams: [],
      styles: {
        width: '99%',
      },
      labelField: '',
      valueField: '',
      idField: '',
      defaultConfig: {},
      choosedata: [],
      sdata: [],
      selectData: [],
      mergedConfig: {},
      id: '',
      ref: 'filterVarDataChart',
      selectParams: {
        multiple: true,
        clearable: false,
        disabled: false,
        placeholder: '请选择',
      },
    }
  },
  created: function () {},
  computed: {},
  methods: {
    openmenu() {
      setTimeout(() => {
        $('.vue-treeselect__label').attr('title', function (e) {
          return $(this)[0].textContent
        })
      }, 1000)
    },
    loadChart(dataParam) {
      this.dataParam = dataParam || {}
      this.themeId = this.dataParam.themeId || 'white'
      let { defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        this.dataParam.config || {}
      )
      // this.selectParams.multiple = this.dataParam.config.multiAble
      if (!this.dataParam.config) {
        return
      }
      if (this.dataParam.config && this.dataParam.config.multiAble) {
        this.sdata = []
      } else {
        this.sdata = ''
      }

      this.valueField = this.mergedConfig.valueField || ''
      this.labelField = this.mergedConfig.labelField || ''
      this.idField = this.mergedConfig.idField || ''
      // const mockData = []
      // for (let i = 0; i < 100000; i++) {
      //   mockData.push({ [this.labelField]: ''+i, [this.valueField]: i + '_value' })
      // }
      this.selectData = this.dataParam.srcdata || []
      if (!this.labelField && this.mergedConfig.type === 'select') {
        this.selectData = []
      }
      let tem = this.mergedConfig.defaultValue || ''
      if (tem) {
        this.choosedata = JSON.parse(tem)
      } else {
        if (this.urlParam(this.mergedConfig.varnamekey)) {
          this.choosedata = {
            labels: [],
            values: [],
            ids: [this.urlParam(this.mergedConfig.varnamekey)],
          }
        } else {
          this.choosedata = { labels: [], values: [], ids: [] }
        }
      }
      if (
        !this.choosedata ||
        !this.choosedata.values ||
        this.choosedata.values.length === 0
      ) {
        if (
          this.selectData &&
          this.selectData.length > 0 &&
          this.mergedConfig.defFirstAble
        ) {
          let one = this.selectData[0]
          this.choosedata = {
            labels: [one[this.labelField]],
            values: [one[this.valueField]],
            ids: [one[this.idField]],
          }
        }
      }
      this.initTree()
      if (this.dataParam.config && this.dataParam.config.multiAble) {
        this.sdata = this.choosedata.ids || []
      } else {
        this.sdata =
          this.choosedata.ids && this.choosedata.ids.length > 0
            ? this.choosedata.ids[0]
            : ''
      }

      this.id = this.dataParam.id || ''
      let temgfs = storage.getItemObj(storage.VGFS) || []
      if (this.id) {
        temgfs = temgfs.filter((e) => e.id !== this.id)
        temgfs = temgfs.filter((e) => e.id !== this.id + '_name')

        temgfs.push({
          id: this.id,
          key: this.mergedConfig.varnamekey,
          value: (this.choosedata.values || []).join(','),
        })

        temgfs.push({
          id: this.id + '_name',
          key: this.mergedConfig.varnamekey + '_name',
          value: (this.choosedata.labels || []).join(','),
        })
      }
      storage.setItem(storage.VGFS, temgfs)
    },
    initTree() {
      if (this.mergedConfig.type === 'tree') {
        let tp = {}
        let dataJs = this.mergedConfig.dataJs || ''
        if (dataJs) {
          let func = null
          try {
            // eslint-disable-next-line no-new-func
            func = new Function('self', 'data', dataJs)
            tp = func(this, this.selectData)
          } catch (e) {
            // console.log(e)
          }
        }
        this.treeParams = tp
        if (this.mergedConfig.multiAble) {
          this.treevalue = this.choosedata.ids || []
        } else {
          if (this.choosedata.ids && this.choosedata.ids.length > 0) {
            this.treevalue = this.choosedata.ids[0]
          } else {
            this.treevalue = null
          }
        }
      }
    },
    onResize() {},
    selectChanged() {
      let labels = []
      let values = []
      let ss = null
      if (Array.isArray(this.sdata)) {
        ss = this.sdata
      } else {
        if (this.sdata) {
          ss = [this.sdata]
        } else {
          ss = []
        }
      }
      for (let one of ss) {
        for (let item of this.selectData) {
          if (one === item[this.idField] || one === item[this.idField] + '') {
            values.push(item[this.valueField] + '')
            labels.push(item[this.labelField])
          }
        }
      }
      this.changed({ labels: labels, values: values, ids: ss })
    },

    treechanged(val) {
      let arr = []

      if (typeof val === 'string') {
        if (val) {
          arr.push(val)
        }
      } else {
        arr = val || []
      }
      let labels = []
      let values = []
      function getitembyid(list, id, idField) {
        if (list) {
          for (let item of list) {
            if (id === item[idField] || id === item[idField] + '') {
              return item
            }
            let children = item.children || []
            let subitem = getitembyid(children, id, idField)
            if (subitem) {
              return subitem
            }
          }
        }
        return null
      }
      for (let one of arr) {
        let tem = getitembyid(this.treeParams, one, this.idField)
        if (tem) {
          labels.push(tem[this.labelField])
          values.push(tem[this.valueField] + '')
        }
      }
      this.changed({ labels: labels, values: values, ids: arr })
    },
    changed(val) {
      this.emitDefaultValue(val)
    },
    emitDefaultValue(val, forbid) {
      if (this.id && this.id !== '' && this.mergedConfig) {
        let temgfs = storage.getItemObj(storage.VGFS) || []
        temgfs = temgfs.filter((e) => e.id !== this.id)
        temgfs = temgfs.filter((e) => e.id !== this.id + '_name')

        temgfs.push({
          id: this.id,
          key: this.mergedConfig.varnamekey,
          value: (val.values || []).join(','),
        })
        temgfs.push({
          id: this.id + '_name',
          key: this.mergedConfig.varnamekey + '_name',
          value: (val.labels || []).join(','),
        })
        storage.setItem(storage.VGFS, temgfs)

        let changedJs = this.mergedConfig.changedJs || ''
        if (changedJs) {
          try {
            // eslint-disable-next-line no-new-func
            let func = new Function('val', 'vgfs', 'self', changedJs)
            func(val, temgfs, this)
          } catch (e) {
            // console.log(e)
          }
        }
      }
      let dataJson = this.dataParam.json || {}

      if (dataJson.attrs) {
        dataJson.attrs.forEach((e) => {
          if (e.key === 'defaultValue') {
            e.value = JSON.stringify(val)
          }
        })
      }

      if (this.mode === 'preview' && !forbid) {
        if (this.dataParam.config && this.dataParam.config.autoattach) {
          bus.$emit('changecomponentsfilter', {
            dashboardId: dataJson.dashboardId,
          })
        }
      }
      this.$nextTick(() => {
        if (this.$refs.filterVarDataSelect) {
          this.$refs.filterVarDataSelect.blur()
        }
      })
    },
  },
  beforeDestroy() {},
}
</script>

<style lang="scss" scoped>
.filterVarData {
  padding: 10px 15px;
  z-index: 1;
  display: flex;
  align-items: center;
}
::v-deep .vue-treeselect__input {
  color: #fff;
}
</style>
