<template>
  <div>
    <div style="text-align: center">
      <el-button
        @click="showConfig()"
        size="mini"
        v-html="$t('common.config')"
      ></el-button>
    </div>
    <el-dialog
      class="dialog"
      :visible.sync="showDialog"
      :close-on-click-modal="false"
      title="表格配置"
      width="600px"
    >
      <div>
        <div>排序</div>
        <el-table :data="currentSortFields" style="width: 100%">
          <el-table-column prop="sortFieldId" label="排序字段">
            <template slot-scope="{ row }">
              <!-- <el-select v-model="row.sortFieldId" placeholder="Sort Field Id">
                <el-option
                  v-for="item in fieldIds"
                  :key="item"
                  :label="item"
                  :value="item"
                >
                </el-option>
              </el-select> -->
              <el-input
                v-model="row.sortFieldId"
                style="width: 200px"
                :disabled="true"
              />
            </template>
          </el-table-column>
          <el-table-column prop="sortMethod" label="排序方法">
            <template slot-scope="{ row }">
              <el-select v-model="row.sortMethod" placeholder="Sort Method">
                <el-option
                  v-for="item in sortMethods"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div>
        <div>行总计</div>
        <el-form :inline="true">
          <el-form-item label="总计">
            <el-switch v-model="currentTotals.row.showGrandTotals" />
          </el-form-item>

          <el-form-item label="总计别名">
            <el-input
              v-model="currentTotals.row.label"
              style="width: 300px"
              :disabled="!currentTotals.row.showGrandTotals"
            />
          </el-form-item>

          <el-form-item label="小计">
            <el-switch v-model="currentTotals.row.showSubTotals" />
          </el-form-item>

          <el-form-item label="小计别名">
            <el-input
              v-model="currentTotals.row.subLabel"
              style="width: 300px"
              :disabled="!currentTotals.row.showSubTotals"
            />
          </el-form-item>
        </el-form>
      </div>
      <div>
        <div>列总计</div>
        <el-form :inline="true">
          <el-form-item label="总计">
            <el-switch v-model="currentTotals.col.showGrandTotals" />
          </el-form-item>

          <el-form-item label="总计别名">
            <el-input
              v-model="currentTotals.col.label"
              style="width: 300px"
              :disabled="!currentTotals.col.showGrandTotals"
            />
          </el-form-item>

          <el-form-item label="小计">
            <el-switch v-model="currentTotals.col.showSubTotals" />
          </el-form-item>

          <el-form-item label="小计别名">
            <el-input
              v-model="currentTotals.col.subLabel"
              style="width: 300px"
              :disabled="!currentTotals.col.showSubTotals"
            />
          </el-form-item>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="confirmChanges">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancelChanges">{{ $t('common.cancel') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import bus from '@/utils/bus.js'
export default {
  name: 'freeReportChartSet',
  props: {
    item: {
      type: Object,
      default: function () {
        // { key: 'freeReportChartSet', 'value': `
        //    [
        //       SortParam: [ { sortFieldId: '', sortMethod: '' }, { sortFieldId: '', sortMethod: '' } ]
        //       Totals: { row: { showGrandTotals: false, showSubTotals: false, label: "总计名称", subLabel: "小计名称" },
        //                 col: { showGrandTotals: false, showSubTotals: false, label: "总计名称", subLabel: "小计名称" }
        //               },

        //    ]
        // ` }
        return { key: 'freeReportChartSet', value: '' }
      },
    },
  },
  data() {
    return {
      showDialog: false,
      sortFields: [
        { sortFieldId: 'aaa', sortMethod: 'ASC' },
        { sortFieldId: 'bbb', sortMethod: 'ASC' },
        { sortFieldId: 'ccc', sortMethod: 'DESC' },
      ],
      sortMethods: [
        { label: '无', value: '' },
        { label: '升序', value: 'ASC' },
        { label: '降序', value: 'DESC' },
      ],
      currentSortFields: [],
      currentTotals: {
        row: {
          showGrandTotals: false,
          showSubTotals: false,
          label: '总计',
          subLabel: '小计',
          reverseLayout: false,
          reverseSubLayout: false,
          subTotalsDimensions: ['content'],
          calcTotals: {
            aggregation: 'SUM',
          },
          calcSubTotals: {
            aggregation: 'SUM',
          },
        },
        col: {
          showGrandTotals: false,
          showSubTotals: false,
          label: '总计',
          subLabel: '小计',
          reverseLayout: false,
          reverseSubLayout: false,
          subTotalsDimensions: ['content'],
          calcTotals: {
            aggregation: 'SUM',
          },
          calcSubTotals: {
            aggregation: 'SUM',
          },
        },
      },
    }
  },
  mounted() {
    // this.resetCurrentSortFields()
    bus.$on('freeReportConfigChange', (data) => {
      // this.currentSortFields = JSON.parse(data).sortParams || {}
      this.$set(this, 'currentSortFields', JSON.parse(data).sortParams || {})

      // this.currentTotals = JSON.parse(data).Totals || {}
      this.$set(this, 'currentTotals', JSON.parse(data).Totals || {})
    })
  },
  methods: {
    confirmChanges() {
      const sortParams = JSON.parse(JSON.stringify(this.currentSortFields))

      const currentTotals = JSON.parse(JSON.stringify(this.currentTotals))
      let item = {
        key: this.item.key,
        value: JSON.stringify({
          sortParams: sortParams,
          Totals: currentTotals,
        }),
      }
      this.$emit('freereportchartsetChanged', item)
      this.showDialog = false
    },
    cancelChanges() {
      this.showDialog = false
    },
    showConfig() {
      this.showDialog = true
    },
  },
}
</script>

<style scoped>
::v-deep .el-dialog__header {
  padding: 10px 20px;
}
::v-deep .el-dialog__body {
  padding: 0 16px;
}
</style>
