<template>
  <div style="width: 100%; height: 100%">
    <div class="grid_warp">
      <div class="mask-title-btn" v-if="showMaskTitle">
        <div>
          <el-button type="primary" @click="okLinkage">{{
            $t('common.confirm')
          }}</el-button>
          <el-button @click="cancelLinkage">{{
            $t('common.cancel')
          }}</el-button>
        </div>
      </div>

      <drag-grid-layout
        ref="dragGridLayout"
        :chartLayout="layoutList"
        :jsfragment="jsfragment"
        :getDashboardList="getDashboardList"
        :drag="true"
      >
      </drag-grid-layout>
    </div>
    <el-dialog
      :title="$t('dashboardPlate.jump')"
      :visible.sync="showJumpDialog"
      :close-on-click-modal="false"
      style=""
    >
      <el-form v-model="jumpDashboardForm">
        <el-form-item :label="$t('dashboardPlate.linkWay')" label-width="120px">
          <el-radio v-model="jumpDashboardForm.jumpOption" label="dashboard">{{
            $t('dashboardPlate.linkToDashboard')
          }}</el-radio>
          <el-radio v-model="jumpDashboardForm.jumpOption" label="url">{{
            $t('dashboardPlate.linkToUrl')
          }}</el-radio>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.linkUrl')"
          label-width="120px"
          v-if="jumpDashboardForm.jumpOption === 'url'"
        >
          <el-input
            v-model="jumpDashboardForm.linkUrl"
            style="width: 300px"
          ></el-input>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.linkDashboard')"
          label-width="120px"
          v-if="jumpDashboardForm.jumpOption === 'dashboard'"
        >
          <el-select
            v-model="jumpDashboardForm.linkDashboard"
            style="width: 300px"
          >
            <el-option
              v-for="item in dashboardList"
              :key="item.id"
              :value="item.title"
              :label="item.title"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.openMode')"
          label-width="120px"
        >
          <el-select v-model="jumpDashboardForm.openMode" style="width: 300px">
            <el-option
              v-for="item in openModeOptions"
              :key="item.value"
              :value="item.value"
              :label="item.label"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          :label="$t('dashboardPlate.linkPagePassValue')"
          v-if="jumpDashboardForm.jumpOption === 'dashboard'"
          label-width="120px"
        >
          <el-checkbox
            v-model="jumpDashboardForm.linkPagePassValue"
          ></el-checkbox>
        </el-form-item>
        <el-form-item
          label-width="120px"
          v-if="
            jumpDashboardForm.linkPagePassValue &&
            jumpDashboardForm.jumpOption === 'dashboard'
          "
        >
          <el-radio v-model="jumpDashboardForm.field" label="defaultField">{{
            $t('dashboardPlate.defaultField')
          }}</el-radio>
          <el-radio v-model="jumpDashboardForm.field" label="customField">{{
            $t('dashboardPlate.customField')
          }}</el-radio>
        </el-form-item>
        <el-form-item
          label-width="120px"
          v-if="
            jumpDashboardForm.field === 'customField' &&
            jumpDashboardForm.jumpOption === 'dashboard'
          "
        >
          <el-table :data="jumpDashboardForm.target" border>
            <el-table-column
              :label="$t('dashboardPlate.sourceField')"
              porp="sourceField"
            >
            </el-table-column>
            <el-table-column :label="$t('dashboardPlate.targetTable')">
              <template>
                <el-select
                  v-model="jumpDashboardForm.target[0].targetTable"
                  style=""
                >
                  <el-option
                    v-for="item in targetTableList"
                    :key="item.id"
                    :value="item.title"
                    :label="item.title"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column :label="$t('dashboardPlate.targetField')">
              <template>
                <el-select
                  v-model="jumpDashboardForm.target[0].targetField"
                  style=""
                >
                  <el-option
                    v-for="item in targetFieldList"
                    :key="item.id"
                    :value="item.title"
                    :label="item.title"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="okJump">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancelJump">{{ $t('common.cancel') }}</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :title="$t('dashboardPlate.linkage')"
      :visible.sync="showLinkageDialog"
      :close-on-click-modal="false"
      style=""
    >
      <el-form v-model="linkageDashboardForm">
        <el-form-item label-width="120px">
          <el-radio v-model="linkageDashboardForm.field" label="defaultField">{{
            $t('dashboardPlate.defaultField')
          }}</el-radio>
          <el-radio v-model="linkageDashboardForm.field" label="customField">{{
            $t('dashboardPlate.customField')
          }}</el-radio>
        </el-form-item>
        <el-form-item
          label-width="120px"
          v-if="linkageDashboardForm.field === 'customField'"
        >
          <el-table :data="jumpDashboardForm.target" border>
            <el-table-column
              :label="$t('dashboardPlate.sourceField')"
              porp="sourceField"
            >
            </el-table-column>
            <el-table-column :label="$t('dashboardPlate.targetTable')">
              <template>
                <el-select
                  v-model="jumpDashboardForm.target[0].targetTable"
                  style=""
                >
                  <el-option
                    v-for="item in targetTableList"
                    :key="item.id"
                    :value="item.title"
                    :label="item.title"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column :label="$t('dashboardPlate.targetField')">
              <template>
                <el-select
                  v-model="jumpDashboardForm.target[0].targetField"
                  style=""
                >
                  <el-option
                    v-for="item in targetFieldList"
                    :key="item.id"
                    :value="item.title"
                    :label="item.title"
                  >
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="okJump">{{
          $t('common.confirm')
        }}</el-button>
        <el-button @click="cancelJump">{{ $t('common.cancel') }}</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import DragGridLayout from './DragGridLayout'

export default {
  name: 'BesGridLayout',
  props: {
    presetLines: {
      type: Array,
      default: function () {
        return []
      },
    },
    chartLayout: {
      type: Array,
      default: function () {
        return []
      },
    },
    getDashboardList: {
      type: Function,
      default: function () {
        return function () {}
      },
    },
    dashboardList: {
      type: Array,
      default: function () {
        return []
      },
    },
    jsfragment: {
      type: String,
      default: function () {
        return '{}'
      },
    },
    activeDashboardIndex: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      layoutList: [],
      showPreview: false,
      showRunChart: false,
      showJumpDialog: false,
      showLinkageDialog: false,
      showMaskTitle: false,
      jumpDashboardForm: {
        jumpOption: 'dashboard',
        linkDashboard: '',
        linkUrl: '',
        openMode: '',
        linkPagePassValue: false,
        field: '',
        target: [
          {
            sourceField: '字段一',
            targetTable: '',
            targetField: '',
          },
        ],
      },
      linkageDashboardForm: {
        field: '',
        target: [
          {
            sourceField: '字段一',
            targetTable: '',
            targetField: '',
          },
        ],
      },
      targetTableList: [],
      targetFieldList: [],
      openModeOptions: [
        { value: 0, label: this.$t('dashboardPlate.currentWindow') },
        { value: 1, label: this.$t('dashboardPlate.newWindow') },
        { value: 2, label: this.$t('dashboardPlate.popWindow') },
      ],
    }
  },
  watch: {
    chartLayout: {
      handler(newVal, oldVal) {
        this.layoutList = JSON.parse(JSON.stringify(newVal))
        this.showRunChart = true
      },
      deep: true,
    },
    jsfragment: {
      handler(newVal, oldVal) {
        this.jsfragment = newVal
      },
      deep: true,
    },
  },
  computed: {
    rowHeight() {
      this.$nextTick(() => {
        let gridEL = this.$refs.dragGridLayout.$el
        return gridEL.clientWidth / 24
      })
      return 30
    },
  },
  mounted() {},
  methods: {
    changePresetLines(lines) {
      this.$emit('changePresetLines', lines)
    },
    updateStyle(themeId) {
      if (this.$refs.dragGridLayout && this.$refs.dragGridLayout.updateStyle) {
        this.$refs.dragGridLayout.updateStyle(themeId)
      }
    },
    okJump() {
      this.showJumpDialog = false
    },
    cancelJump() {
      this.showJumpDialog = false
    },
    okLinkage() {
      this.showMaskTitle = false
    },
    cancelLinkage() {
      this.showMaskTitle = false
      this.chartLayout.forEach((item) => {
        this.$set(item, 'showMask', false)
        this.$set(item, 'isActive', false)
      })
    },
  },
  components: {
    DragGridLayout,
  },
}
</script>

<style lang="scss" scoped>
.grid_warp {
  height: auto;
  position: relative;
  .mask-title-btn {
    background-color: rgb(242, 242, 242);
    height: 40px;
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 100;
  }
  .widget-title-text {
    float: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin-right: 5px;
  }
}
</style>
