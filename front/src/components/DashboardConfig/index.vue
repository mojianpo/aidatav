<template>
  <el-popover
    ref="popover"
    placement="bottom"
    width="390"
    @hide="
      checkColorPanelIsExis([
        'colorPicker1',
        'colorPicker2',
        'colorPicker3',
        'colorPicker4',
        'colorPicker5',
      ])
    "
    trigger="click"
  >
    <el-tabs v-model="activeName" type="card" @tab-click="handleTabClick">
      <el-tab-pane label="仪表板配置" name="dashboard">
        <div class="dashboard-panel">
          <div class="bg">
            <el-form label-width="125px" label-position="left">
              <el-form-item :label="$t('dashboardconfig.authAble')">
                <el-switch
                  v-model="authAble"
                  active-color="#4B6EEF"
                  active-text=""
                  @change="videoConfigChanged"
                ></el-switch>
              </el-form-item>
              <el-form-item :label="$t('dashboardconfig.dyGray')">
                <el-switch
                  v-model="dyGray"
                  active-color="#4B6EEF"
                  active-text=""
                  @change="videoConfigChanged"
                ></el-switch>
              </el-form-item>
              <el-form-item :label="$t('dashboardconfig.bgColor')">
                <el-color-picker
                  v-model="bgColor"
                  ref="colorPicker1"
                  @change="videoConfigChanged"
                  show-alpha
                  @active-change="propStatus"
                  size="mini"
                  v-focus
                />
              </el-form-item>

              <el-form-item :label="$t('dashboardconfig.bg')">
                <el-select
                  v-model="bg"
                  size="mini"
                  :allow-create="true"
                  :filterable="true"
                  :clearable="true"
                  @change="videoConfigChanged"
                >
                  <el-option
                    v-for="(option, index) in bgs"
                    :key="index"
                    :label="option"
                    :value="option"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('dashboardconfig.bgVideoUrl')">
                <el-select
                  v-model="bgVideoUrl"
                  size="mini"
                  :allow-create="true"
                  :filterable="true"
                  :clearable="true"
                  @change="videoConfigChanged"
                >
                  <el-option
                    v-for="(option, index) in bgurls"
                    :key="index"
                    :label="option"
                    :value="option"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('dashboardconfig.videoUrl')">
                <el-select
                  v-model="videoUrl"
                  size="mini"
                  :allow-create="true"
                  :filterable="true"
                  :clearable="true"
                  @change="videoConfigChanged"
                >
                  <el-option
                    v-for="(option, index) in urls"
                    :key="index"
                    :label="option"
                    :value="option"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('dashboardconfig.iframeUrl')">
                <el-select
                  v-model="iframeUrl"
                  size="mini"
                  :allow-create="true"
                  :filterable="true"
                  :clearable="true"
                  @change="videoConfigChanged"
                >
                  <el-option
                    v-for="(option, index) in iframeurls"
                    :key="index"
                    :label="option"
                    :value="option"
                  >
                  </el-option>
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('dashboardconfig.ceilHeight')">
                <el-slider
                  v-model="ceilHeight"
                  size="mini"
                  style="padding: 0 10px 0 0"
                  @change="videoConfigChanged"
                  :step="5"
                  :min="10"
                  :max="60"
                >
                </el-slider>
              </el-form-item>
            </el-form>
          </div>
          <div class="dashboard-panel-inner"></div>
        </div>
      </el-tab-pane>
      <el-tab-pane label="组件标题配置" name="panel">
        <div class="panel-config">
          <el-form label-width="125px" label-position="left">
            <el-form-item :label="$t('common.titleGlobal')">
              <el-switch
                v-model="styleForm.titleGlobal"
                active-color="#4B6EEF"
                active-text=""
                @change="titleConfChange"
              ></el-switch>
            </el-form-item>
            <el-form-item :label="$t('common.titlecolor')">
              <el-color-picker
                v-model="styleForm.titleFontColor"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                ref="colorPicker2"
                @change="titleConfChange"
                @active-change="propStatus"
                show-alpha
              >
              </el-color-picker>
            </el-form-item>
            <el-form-item :label="$t('common.titlefontweight')">
              <el-input-number
                v-model="styleForm.titlefontweight"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
                :step="100"
                :min="0"
                :max="900"
              >
              </el-input-number>
            </el-form-item>
            <el-form-item :label="$t('common.titlesize')">
              <el-input-number
                v-model="styleForm.titleFontSize"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
                :step="1"
                :min="12"
                :max="100"
              >
              </el-input-number>
            </el-form-item>
            <el-form-item :label="$t('common.titlebox')">
              <el-select
                v-model="styleForm.titleName"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
              >
                <el-option
                  v-for="(option, index) in titleBoxLst"
                  :key="index"
                  :label="option.label"
                  :value="option.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('common.titlebg')">
              <el-input
                v-model="styleForm.titlebg"
                size="mini"
                type="textarea"
                rows="2"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
              >
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('common.titleshadow')">
              <el-input
                v-model="styleForm.titleshadow"
                size="mini"
                type="textarea"
                rows="2"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
              >
              </el-input>
            </el-form-item>
            <el-form-item :label="$t('common.titleTop')">
              <el-input-number
                v-model="styleForm.titleTop"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
                :step="1"
                :min="0"
                :max="100"
              >
              </el-input-number>
            </el-form-item>
            <el-form-item :label="$t('common.titleLeft')">
              <el-input-number
                v-model="styleForm.titleLeft"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
                :step="1"
                :min="-50"
                :max="100"
              >
              </el-input-number>
            </el-form-item>
            <el-form-item :label="$t('common.titleRight')">
              <el-input-number
                v-model="styleForm.titleRight"
                size="mini"
                :disabled="!styleForm.titleGlobal"
                @change="titleConfChange"
                :step="1"
                :min="0"
                :max="100"
              >
              </el-input-number>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
      <el-tab-pane label="组件背景配置" name="panelbg">
        <div class="panel-config">
          <el-form label-width="125px" label-position="left">
            <el-form-item :label="$t('common.bgGlobal')">
              <el-switch
                v-model="bgForm.bgGlobal"
                active-color="#4B6EEF"
                active-text=""
                @change="bgConfChange"
              ></el-switch>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.css')">
              <el-input
                v-model="bgForm.css"
                type="textarea"
                :rows="1"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @input="bgConfChange"
                :placeholder="$t('charts.attrs.css')"
              ></el-input>
            </el-form-item>
            <el-form-item :label="$t('common.border')">
              <el-select
                v-model="bgForm.borderName"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @change="bgConfChange"
              >
                <el-option
                  v-for="(option, index) in borderLst"
                  :key="index"
                  :label="option.label"
                  :value="option.value"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.titleBorderStartColor')">
              <el-color-picker
                v-model="bgForm.titleBorderStartColor"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                ref="colorPicker3"
                @change="bgConfChange"
                @active-change="propStatus"
                show-alpha
              >
              </el-color-picker>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.titleBorderEndColor')">
              <el-color-picker
                v-model="bgForm.titleBorderEndColor"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                ref="colorPicker4"
                @change="bgConfChange"
                @active-change="propStatus"
                show-alpha
              >
              </el-color-picker>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.bgColor')">
              <el-color-picker
                v-model="bgForm.bgColor"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                ref="colorPicker5"
                @change="bgConfChange"
                @active-change="propStatus"
                show-alpha
              >
              </el-color-picker>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.borderRadius')">
              <el-input-number
                v-model="bgForm.borderRadius"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @change="bgConfChange"
                :step="1"
                :min="0"
                :max="50"
              >
              </el-input-number>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.borderImage')">
              <el-input
                v-model="bgForm.borderImage"
                type="textarea"
                :rows="1"
                size="mini"
                @input="bgConfChange"
                :disabled="!bgForm.bgGlobal"
                :placeholder="$t('charts.attrs.borderImage')"
              ></el-input>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.bgVideoUrl')">
              <el-input
                v-model="bgForm.bgVideoUrl"
                type="textarea"
                :rows="1"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @input="bgConfChange"
                :placeholder="$t('charts.attrs.bgVideoUrl')"
              ></el-input>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.borderShadow')">
              <el-input
                v-model="bgForm.borderShadow"
                type="textarea"
                :rows="1"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @input="bgConfChange"
                :placeholder="$t('charts.attrs.borderShadow')"
              ></el-input>
            </el-form-item>

            <el-form-item :label="$t('charts.attrs.padding')">
              <el-input
                v-model="bgForm.padding"
                type="text"
                size="mini"
                :disabled="!bgForm.bgGlobal"
                @input="bgConfChange"
                :placeholder="$t('charts.attrs.padding')"
              ></el-input>
            </el-form-item>
            <el-form-item :label="$t('charts.attrs.transform')">
              <el-input
                v-model="bgForm.transform"
                type="textarea"
                size="mini"
                :rows="1"
                :disabled="!bgForm.bgGlobal"
                @input="bgConfChange"
                :placeholder="$t('charts.attrs.transform')"
              ></el-input>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
    </el-tabs>
    <span slot="reference" style="align-self: center">
      <el-button class="btn iconfont bes-peizhi">{{
        $t('dashboardconfig.title')
      }}</el-button>
    </span>
  </el-popover>
</template>

<script>
/*eslint-disable */
import Storage from '@/utils/storage'
import { _worksheetInfo, _uodatesheetInfo } from '@/api/worksheet'
import $ from 'jquery'
import bus from '@/utils/bus.js'
export default {
  name: 'dashboard',
  props: {
    jsfragment: {
      type: String,
      default: function () {
        return '{}'
      },
    },
    dashboardList: {
      type: Array,
      default: function () {
        return []
      },
    },
  },
  data() {
    return {
      bgForm: {
        bgGlobal: false,
        borderImage: '',
        bgVideoUrl: '',
        borderShadow: '',
        borderName: 'borderBoxNone',
        css: '',
        bgColor: 'rgba(0,0,0,0)',
        borderRadius: 0,
        padding: '',
        transform: '',
      },
      bgDisable: '',
      titleDisable: '',
      panelJsons: [],
      styleForm: {
        titleGlobal: false,
        titlebg: '',
        titleshadow: '',
        titleName: 'titleBoxNone',
        titleFontColor: '#333',
        titleFontSize: 0,
        titlefontweight: 0,
        titleTop: 0,
        titleLeft: 0,
        titleRight: 0,
      },
      activeName: 'dashboard',
      ceilHeight: 30,
      videoUrl: '',
      iframeUrl: '',
      bgColor: '',
      bgVideoUrl: '',
      authAble: false,
      dyGray: false,
      bg: '',
      curJsfragment: {
        bg: '',
        bgConfig: {},
        titleConfig: {},
        config: {
          ceilHeight: 30,
          videoUrl: '',
          iframeUrl: '',
          bgColor: '',
          bgVideoUrl: '',
          authAble: false,
          dyGray: false,
        },
      },
      urls: [''],
      iframeurls: [''],
      bgurls: [''],
      bgs: [
        '',
        'bg.png',
        'bg0.png',
        'bg1.png',
        'bg2.png',
        'bg3.png',
        'bg4.png',
        'bg5.png',
        'bg6.png',
        'bg7.png',
        'bg8.png',
        'bg9.png',
        'bg10.png',
        'bg11.jpg',
        'bg12.jpg',
        'bg13.png',
        'bg14.jpg',
        'bg15.png',
        'bg16.png',
        'bg17.jpg',
        'bg18.png',
        'bg19.png',
      ],
      titleBoxLst: [
        { label: this.$t('titlebox.titleBoxNone'), value: 'titleBoxNone' },
        { label: this.$t('titlebox.titleBox0'), value: 'titleBox0' },
        { label: this.$t('titlebox.titleBox1'), value: 'titleBox1' },
        { label: this.$t('titlebox.titleBox2'), value: 'titleBox2' },
        { label: this.$t('titlebox.titleBox3'), value: 'titleBox3' },
        { label: this.$t('titlebox.titleBox4'), value: 'titleBox4' },
        { label: this.$t('titlebox.titleBox5'), value: 'titleBox5' },
        { label: this.$t('titlebox.titleBox6'), value: 'titleBox6' },
        { label: this.$t('titlebox.titleBox7'), value: 'titleBox7' },
        { label: this.$t('titlebox.titleBox8'), value: 'titleBox8' },
        { label: this.$t('titlebox.titleBox9'), value: 'titleBox9' },
        { label: this.$t('titlebox.titleBox10'), value: 'titleBox10' },
        { label: this.$t('titlebox.titleBox11'), value: 'titleBox11' },
        { label: this.$t('titlebox.titleBox12'), value: 'titleBox12' },
        { label: this.$t('titlebox.titleBox13'), value: 'titleBox13' },
        { label: this.$t('titlebox.titleBox14'), value: 'titleBox14' },
        { label: this.$t('titlebox.titleBox15'), value: 'titleBox15' },
        { label: this.$t('titlebox.titleBox16'), value: 'titleBox16' },
        { label: this.$t('titlebox.titleBox17'), value: 'titleBox17' },
        { label: this.$t('titlebox.titleBox18'), value: 'titleBox18' },
        { label: this.$t('titlebox.titleBox19'), value: 'titleBox19' },
        { label: this.$t('titlebox.titleBox20'), value: 'titleBox20' },
        { label: this.$t('titlebox.titleBox21'), value: 'titleBox21' },
        { label: this.$t('titlebox.titleBox22'), value: 'titleBox22' },
        { label: this.$t('titlebox.titleBox23'), value: 'titleBox23' },
      ],
      borderLst: [
        { label: this.$t('border.noneborder'), value: 'borderBoxNone' },
        { label: this.$t('border.border0'), value: 'borderBox0' },
        { label: this.$t('border.border1'), value: 'borderBox1' },
        { label: this.$t('border.border2'), value: 'borderBox2' },
        { label: this.$t('border.border3'), value: 'borderBox3' },
        { label: this.$t('border.border4'), value: 'borderBox4' },
        { label: this.$t('border.border5'), value: 'borderBox5' },
        { label: this.$t('border.border6'), value: 'borderBox6' },
        { label: this.$t('border.border7'), value: 'borderBox7' },
        { label: this.$t('border.border8'), value: 'borderBox8' },
        { label: this.$t('border.border9'), value: 'borderBox9' },
        { label: this.$t('border.border10'), value: 'borderBox10' },
        { label: this.$t('border.border11'), value: 'borderBox11' },
        { label: this.$t('border.border12'), value: 'borderBox12' },
        { label: this.$t('border.border13'), value: 'borderBox13' },
        { label: this.$t('border.border14'), value: 'borderBox14' },
        { label: this.$t('border.border15'), value: 'borderBox15' },
        { label: this.$t('border.border16'), value: 'borderBox16' },
        { label: this.$t('border.border17'), value: 'borderBox17' },
        { label: this.$t('border.border18'), value: 'borderBox18' },
        { label: this.$t('border.border19'), value: 'borderBox19' },
        { label: this.$t('border.border20'), value: 'borderBox20' },
        { label: this.$t('border.border21'), value: 'borderBox21' },
        { label: this.$t('border.border22'), value: 'borderBox22' },
        { label: this.$t('border.border23'), value: 'borderBox23' },
        { label: this.$t('border.border24'), value: 'borderBox24' },
        { label: this.$t('border.border25'), value: 'borderBox25' },
        { label: this.$t('border.border26'), value: 'borderBox26' },
        { label: this.$t('border.border27'), value: 'borderBox27' },
        { label: this.$t('border.border28'), value: 'borderBox28' },
        { label: this.$t('border.border29'), value: 'borderBox29' },
        { label: this.$t('border.border30'), value: 'borderBox30' },
        { label: this.$t('border.border31'), value: 'borderBox31' },
        { label: this.$t('border.border32'), value: 'borderBox32' },
        { label: this.$t('border.border33'), value: 'borderBox33' },
        { label: this.$t('border.border34'), value: 'borderBox34' },
        { label: this.$t('border.border35'), value: 'borderBox35' },
      ],
    }
  },
  watch: {
    jsfragment: {
      handler(val, oldVal) {
        this.initChanged()
      },
      immediate: true,
      deep: true,
    },
  },
  created() {},
  computed: {},
  mounted() {},
  beforeDestroy() {},
  methods: {
    bgConfChange() {
      const noChangePanel = [
        'title',
        'cloudform',
        'cascadeTitle',
        'cloudappform',
      ]
      if (this.bgForm.bgGlobal === true) {
        setTimeout(() => {
          let dashIndex = Storage.getItem('activeDashboardIndex') || 0

          let panelLst = JSON.parse(this.dashboardList[dashIndex].content)
          let tempanelids = panelLst.map((e) => e.workSheetId)
          let len = tempanelids.length
          let temindex = 0
          tempanelids.forEach((e, i) => {
            let data = {
              id: e,
            }

            _worksheetInfo(data).then((res) => {
              let tem = JSON.parse(res.data.item.content)
              let panelType = tem.type

              if (this.bgForm.bgGlobal) {
                let tem2 = JSON.parse(JSON.stringify(this.bgForm))
                delete tem2.bgGlobal

                if (noChangePanel.find((e) => e === panelType)) {
                } else {
                  tem = Object.assign(tem, tem2)
                }
              }
              tem = JSON.stringify(tem)
              const data = {
                id: e,
                dashboardId: this.$route.query.dashboardId,
                content: tem,
              }
              _uodatesheetInfo(data).then((res) => {
                temindex++
                // 刷新当前组件
                if (temindex === len) {
                  this.curJsfragment.bgConfig = this.bgForm
                  this.$emit('titleConfigChangedEvent', this.curJsfragment)
                }
              })
            })
          })
        }, 1000)
      } else {
        this.curJsfragment.bgConfig = this.bgForm
        this.$emit('titleConfigChangedEvent', this.curJsfragment)
      }
    },
    titleConfChange() {
      const noChangePanel = [
        'title',
        'cloudform',
        'cascadeTitle',
        'cloudappform',
      ]
      if (this.styleForm.titleGlobal === true) {
        setTimeout(() => {
          let dashIndex = Storage.getItem('activeDashboardIndex') || 0
          let panelLst = JSON.parse(this.dashboardList[dashIndex].content)
          let tempanelids = panelLst.map((e) => e.workSheetId)
          let len = tempanelids.length
          let temindex = 0
          tempanelids.forEach((e, i) => {
            let data = {
              id: e,
            }

            _worksheetInfo(data).then((res) => {
              let tem = JSON.parse(res.data.item.content)
              let panelType = tem.type

              if (this.styleForm.titleGlobal) {
                let tem2 = JSON.parse(JSON.stringify(this.styleForm))
                delete tem2.titleGlobal

                if (noChangePanel.find((e) => e === panelType)) {
                } else {
                  tem = Object.assign(tem, tem2)
                }
              }
              tem = JSON.stringify(tem)
              const data = {
                id: e,
                dashboardId: this.$route.query.dashboardId,
                content: tem,
              }
              _uodatesheetInfo(data).then((res) => {
                temindex++
                // 刷新当前组件
                if (temindex === len) {
                  this.curJsfragment.titleConfig = this.styleForm
                  this.$emit('titleConfigChangedEvent', this.curJsfragment)
                }
              })
            })
          })
        }, 1000)
      } else {
        this.curJsfragment.titleConfig = this.styleForm
        this.$emit('titleConfigChangedEvent', this.curJsfragment)
      }
    },
    notifyTitleBoxChange() {
      // this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      // this.$emit('chartAttrsTitleBoxChangedEvent', this.styleForm)
    },
    notifyTitleChange() {
      // this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      // this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyTitleFontWeightChange(val) {
      if (!val) {
        this.styleForm.titlefontweight = 0
      }
      // this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      // this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyTitleColorChange(val) {
      if (!val) {
        this.styleForm.titleFontColor = '#333'
      }
    },
    handleTabClick(tab, e) {
      this.activeName = tab.name
    },
    initChanged() {
      if (this.curJsfragment === this.jsfragment) {
        return
      }
      if (this.jsfragment) {
        try {
          this.curJsfragment = JSON.parse(this.jsfragment)
        } catch (e) {}
      }

      if (this.curJsfragment && this.curJsfragment.titleConfig) {
        Object.keys(this.curJsfragment.titleConfig).forEach((e) => {
          this.$set(this.styleForm, e, this.curJsfragment.titleConfig[e])
        })
      } else if (this.curJsfragment && !this.curJsfragment.titleConfig) {
        this.$set(this.styleForm, 'titleGlobal', false)
        this.$set(this.styleForm, 'titlebg', '')
        this.$set(this.styleForm, 'titleshadow', '')
        this.$set(this.styleForm, 'titleName', 'titleBoxNone')
        this.$set(this.styleForm, 'titleFontColor', '#333')
        this.$set(this.styleForm, 'titleFontSize', 0)
        this.$set(this.styleForm, 'titlefontweight', 0)
        this.$set(this.styleForm, 'titleTop', 0)
        this.$set(this.styleForm, 'titleLeft', 0)
        this.$set(this.styleForm, 'titleRight', 0)
      }

      if (this.curJsfragment && this.curJsfragment.bgConfig) {
        Object.keys(this.curJsfragment.bgConfig).forEach((e) => {
          this.$set(this.bgForm, e, this.curJsfragment.bgConfig[e])
        })
      } else if (this.curJsfragment && !this.curJsfragment.bgConfig) {
        this.$set(this.bgForm, 'bgGlobal', false)
        this.$set(this.bgForm, 'authAble', false)
        this.$set(this.bgForm, 'dyGray', false)
        this.$set(this.bgForm, 'borderImage', '')
        this.$set(this.bgForm, 'bgVideoUrl', '')
        this.$set(this.bgForm, 'borderShadow', '')
        this.$set(this.bgForm, 'borderName', 'borderBoxNone')
        this.$set(this.bgForm, 'css', '')
        this.$set(this.bgForm, 'bgColor', 'rgba(0,0,0,0)')
        this.$set(this.bgForm, 'borderRadius', 0)
        this.$set(this.bgForm, 'padding', '')
        this.$set(this.bgForm, 'transform', '')
      }
      if (!this.curJsfragment) {
        this.curJsfragment = {
          bg: '',
          titleConfig: {},
          bgConfig: {},
          config: {
            ceilHeight: 30,
            videoUrl: '',
            iframeUrl: '',
            bgColor: '',
            bgVideoUrl: '',
            authAble: false,
            dyGray: false,
          },
        }
      }
      if (!this.curJsfragment.config) {
        this.curJsfragment.config = {
          ceilHeight: 30,
          videoUrl: '',
          iframeUrl: '',
          bgColor: '',
          bgVideoUrl: '',
          authAble: false,
          dyGray: false,
        }
      }
      this.bg = this.curJsfragment.bg || ''
      this.videoUrl = this.curJsfragment.config.videoUrl || ''
      this.iframeUrl = this.curJsfragment.config.iframeUrl || ''
      this.authAble = this.curJsfragment.config.authAble || false
      this.dyGray = this.curJsfragment.config.dyGray || false

      this.bgColor = this.curJsfragment.config.bgColor || ''
      this.bgVideoUrl = this.curJsfragment.config.bgVideoUrl || ''
      this.ceilHeight = this.curJsfragment.config.ceilHeight || 30
    },
    videoConfigChanged() {
      this.curJsfragment.config.videoUrl = this.videoUrl
      this.curJsfragment.config.iframeUrl = this.iframeUrl
      this.curJsfragment.config.bgColor = this.bgColor
      this.curJsfragment.config.authAble = this.authAble
      this.curJsfragment.config.dyGray = this.dyGray
      this.curJsfragment.config.bgVideoUrl = this.bgVideoUrl
      this.curJsfragment.config.ceilHeight = this.ceilHeight || 30
      this.curJsfragment.bg = this.bg
      this.$emit('videoConfigChangedEvent', this.curJsfragment)
      bus.$emit('iframeUrlChange', this.iframeUrl)
    },
    checkColorPanelIsExis(dom) {
      let popover = this.$refs.popover
      let pickerPanel = ''
      for (let i = 0; i < dom.length; i++) {
        pickerPanel = this.$refs[dom[i]]
        if (popover && pickerPanel.showPicker === true) {
          popover.doShow()
          break
        }
        popover.doClose()
      }
    },
    propStatus() {
      let pickerPanel = $('.el-color-picker__panel')
      if (pickerPanel && pickerPanel.length > 0) {
        for (let c = 0; c < pickerPanel.length; c++) {
          pickerPanel[c].style.zIndex = 9999999
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-tabs__item {
  padding: 0 20.5px;
}
::v-deep .el-form-item--medium .el-form-item__label {
  line-height: 35px;
}
::v-deep .el-form-item.el-form-item--medium {
  margin-bottom: 0px !important;
}
.dashboard-chart {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  fill: currentColor;
  overflow: hidden;
  color: #4b6eef;
  cursor: pointer;
  padding: 0 !important;
}
.dashboard-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
  h2 {
    font-size: 14px !important;
  }
}
.dashboard-panel-inner {
  padding: 5px 5px;
}
.dashboard-panel-flex {
  margin: 0;
  justify-content: flex-start;
  display: flex;
  flex-flow: row wrap;
}
.bg {
  margin: 5px 5px;
}
.btn {
  height: 32px;
  font-size: 14px;
}
</style>
