<template>
  <div class="po_collapse">
    <el-form :model="styleForm"
             :label-position="labelposition"
             label-width="60px"
             style="height: 100%;"
             class="attrs">
      <el-tabs tab-position="left" v-model="attrTabName" class="style-tabs">
        <el-tab-pane :label="$t('common.biaoti')"
                     name="0">
          <el-form-item :label="$t('common.title')">
            <el-input v-model="styleForm.title"
                      size="mini"
                      @input="notifyTitleChange"
                      :placeholder="$t('common.title')"
                      maxlength="64"></el-input>
          </el-form-item>
          <el-form-item :label="$t('common.titlecolor')" class="color-picker">
            <el-color-picker v-model="styleForm.titleFontColor"
                             size="mini"
                             @change="notifyTitleColorChange"
                             show-alpha>
            </el-color-picker>
          </el-form-item>
          <el-form-item :label="$t('common.titlefontweight')">
            <el-input-number v-model="styleForm.titlefontweight"
                             size="mini"
                             @change="notifyTitleFontWeightChange"
                             :step="100"
                             :min="0"
                             :max="900">
            </el-input-number>
          </el-form-item>
          <el-form-item :label="$t('common.titlesize')">
            <el-input-number v-model="styleForm.titleFontSize"
                             size="mini"
                             @change="notifyTitleChange"
                             :step="1"
                             :min="12"
                             :max="100">
            </el-input-number>
          </el-form-item>
          <el-form-item :label="$t('common.more')">
            <el-input v-model="styleForm.more"
                      size="mini"
                      @input="notifyTitleChange"
                      :placeholder="$t('common.more')"
                      maxlength="32"></el-input>
          </el-form-item>
          <el-form-item :label="$t('common.moreurl')">
            <el-input v-model="styleForm.moreurl"
                      size="mini"
                      @input="notifyTitleChange"
                      :placeholder="$t('common.moreurl')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('common.moreEvents')">
            <el-input v-model="styleForm.moreEvents"
                      type="textarea"
                      @input="notifyTitleChange"
                      :placeholder="$t('common.moreEvents')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('common.titlebox')"
                        v-if="dataJson.type !== 'title'">
            <el-select v-model="styleForm.titleName"
                       size="mini"
                       @change="notifyTitleBoxChange">
              <el-option v-for="(option, index) in titleBoxLst"
                         :key="index"
                         :label="option.label"
                         :value="option.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('common.titlebg')"
                        v-if="dataJson.type !== 'title'">
            <el-input v-model="styleForm.titlebg"
                      size="mini"
                      type="textarea"
                      rows="2"
                      @change="notifyTitleBoxChange">
            </el-input>
          </el-form-item>
          <el-form-item :label="$t('common.titleshadow')"
                        v-if="dataJson.type !== 'title'">
            <el-input v-model="styleForm.titleshadow"
                      size="mini"
                      type="textarea"
                      rows="2"
                      @change="notifyTitleBoxChange">
            </el-input>
          </el-form-item>
          <el-form-item :label="$t('common.titleTop')">
            <el-input-number v-model="styleForm.titleTop"
                             size="mini"
                             @change="notifyTitleChange"
                             :step="1"
                             :min="0"
                             :max="100">
            </el-input-number>
          </el-form-item>
          <el-form-item :label="$t('common.titleLeft')">
            <el-input-number v-model="styleForm.titleLeft"
                             size="mini"
                             @change="notifyTitleChange"
                             :step="1"
                             :min="0"
                             :max="100">
            </el-input-number>
          </el-form-item>
          <el-form-item :label="$t('common.titleRight')">
            <el-input-number v-model="styleForm.titleRight"
                             size="mini"
                             @change="notifyTitleChange"
                             :step="1"
                             :min="0"
                             :max="100">
            </el-input-number>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane :label="$t('common.bg')"
                     name="1">
          <el-form-item :label="$t('charts.attrs.css')">
            <el-input v-model="styleForm.css"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyBorderChange"
                      :placeholder="$t('charts.attrs.css')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('common.border')">
            <el-select v-model="styleForm.borderName"
                       size="mini"
                       @change="notifyBorderChange">
              <el-option v-for="(option, index) in borderLst"
                         :key="index"
                         :label="option.label"
                         :value="option.value">
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.titleBorderStartColor')" class="color-picker">
            <el-color-picker v-model="styleForm.titleBorderStartColor"
                             size="mini"
                             @change="notifyTitleBorderStartColorChange"
                             show-alpha>
            </el-color-picker>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.titleBorderEndColor')" class="color-picker">
            <el-color-picker v-model="styleForm.titleBorderEndColor"
                             size="mini"
                             @change="notifyTitleBorderEndColorChange"
                             show-alpha>
            </el-color-picker>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.bgColor')" class="color-picker">
            <el-color-picker v-model="styleForm.bgColor"
                             size="mini"
                             @change="notifyBorderChange"
                             show-alpha>
            </el-color-picker>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.bgFullColor')" class="color-picker">
            <el-color-picker v-model="styleForm.bgFullColor"
                             size="mini"
                             @change="notifyBorderChange"
                             show-alpha>
            </el-color-picker>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.borderRadius')">
            <el-input-number v-model="styleForm.borderRadius"
                             size="mini"
                             @change="notifyBorderChange"
                             :step="1"
                             :min="0"
                             :max="50">
            </el-input-number>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.borderImage')">
            <el-input v-model="styleForm.borderImage"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyBorderChange"
                      :placeholder="$t('charts.attrs.borderImage')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.bgVideoUrl')">
            <el-input v-model="styleForm.bgVideoUrl"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyBorderChange"
                      :placeholder="$t('charts.attrs.bgVideoUrl')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.borderShadow')">
            <el-input v-model="styleForm.borderShadow"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyBorderChange"
                      :placeholder="$t('charts.attrs.borderShadow')"></el-input>
          </el-form-item>

          <el-form-item :label="$t('charts.attrs.padding')">
            <el-input v-model="styleForm.padding"
                      type="text"
                      size="mini"
                      @input="notifyPaddingChange"
                      :placeholder="$t('charts.attrs.padding')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.transform')">
            <el-input v-model="styleForm.transform"
                      type="textarea"
                      size="mini"
                      :rows="5"
                      @input="notifyTransformChange"
                      :placeholder="$t('charts.attrs.transform')"></el-input>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane :label="$t('common.mapping')"
                     name="2"
                     v-if="showFieldMapping">
          <el-form-item :label="$t('charts.attrs.fieldMap')">
            <el-input v-model="styleForm.fieldMap"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyfieldMapChange"
                      :placeholder="$t('charts.attrs.fieldMap')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.sortFields')">
            <el-input v-model="styleForm.sortFields"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifysortFieldsChange"
                      :placeholder="$t('charts.attrs.sortFields')"></el-input>
          </el-form-item>
        </el-tab-pane>
        <el-tab-pane :label="$t('common.param')"
                     name="3"
                     v-if="isNeedData">
          <el-form-item :label="$t('charts.attrs.requestParam')">
            <el-input v-model="styleForm.requestParam"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifyrequestParamChange"
                      :placeholder="$t('charts.attrs.requestParam')"></el-input>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.autoc')"
                        v-if="showautoc">
            <el-switch v-model="styleForm.autoc"
                       size="mini"
                       @change="notifyrequestParamChange"
                       :placeholder="$t('charts.attrs.autoc')">
            </el-switch>
          </el-form-item>

          <el-form-item :label="$t('charts.attrs.autom')"
                        v-if="showautom">
            <el-switch v-model="styleForm.autom"
                       size="mini"
                       @change="notifyrequestParamChange"
                       :placeholder="$t('charts.attrs.autom')">
            </el-switch>
          </el-form-item>

          <el-form-item :label="$t('charts.attrs.autoPolyModel')"
                        v-if="showautom && showautoPolyModel">
            <el-select v-model="styleForm.autoPolyModel"
                       size="mini"
                       :disabled="!styleForm.autom"
                       @change="notifyrequestParamChange">
              <el-option v-for="(option, index) in polyModels"
                         :key="index"
                         :label="option.name"
                         :value="option.value">
              </el-option>
            </el-select>
          </el-form-item>

          <el-form-item :label="$t('charts.attrs.beforeRequestJs')">
            <el-input v-model="styleForm.beforeRequestJs"
                      type="textarea"
                      :rows="5"
                      size="mini"
                      @input="notifybeforeRequestJsChange"
                      :placeholder="$t('charts.attrs.beforeRequestJs')"></el-input>
          </el-form-item>
        </el-tab-pane>
        <template v-for="t in tmpAttrs">
          <!--常规 -->
          <el-tab-pane :key="t.groupname"
                       :label="$t('charts.attrs.' + t.groupname)"
                       :name="t.groupname"
                       v-if="showTab(t.groupname)">
            <el-form-item v-for="item in t.items"
                          :key="item.key"
                          :hidden="item.key === 'titlehidden'">
              <template v-if="!item.noDisplay">
                <span slot="label"
                      v-if="item.valuetype !== 'hidden'">
                  <span>
                    <span>{{ $t('charts.attrs.' + item.label) }}</span>

                    <span v-if="item.tooltip"
                          style="padding-left: 5px">
                      <el-tooltip placement="right"
                                  effect="dark"
                                  :content="$t('charts.attrs.' + item.tooltip)">
                        <i class="el-icon-question"></i>
                      </el-tooltip>
                    </span>
                  </span>
                </span>
                <template v-if="item.valuetype === 'number'">
                  <el-slider v-model="item.value"
                             v-if="item.max < 100"
                             class="slider"
                             size="mini"
                             @input="notifyChange(item, $event)"
                             :step="item.step"
                             :min="item.min"
                             :max="item.max"
                             :disabled="item.disabled"
                             :placeholder="$t('charts.attrs.' + item.label)">
                  </el-slider>
                  <el-input-number v-model="item.value"
                                   v-else
                                   size="mini"
                                   @change="notifyChange(item, $event)"
                                   :step="item.step"
                                   :min="item.min"
                                   :max="item.max"
                                   :disabled="item.disabled"
                                   :format-tooltip="formatTooltip"
                                   :placeholder="$t('charts.attrs.' + item.label)">
                  </el-input-number>
                </template>

                <template v-if="item.valuetype === 'numbertime'">
                  <el-slider v-model="item.value"
                             v-if="item.max < 100"
                             size="mini"
                             class="slider"
                             @change="notifyChange(item, $event)"
                             :step="item.step"
                             :min="item.min"
                             :max="item.max"
                             :disabled="item.disabled"
                             :format-tooltip="formatTooltip"
                             :placeholder="$t('charts.attrs.' + item.label)">
                  </el-slider>
                  <el-input-number v-model="item.value"
                                   v-else
                                   size="mini"
                                   @change="notifyChange(item, $event)"
                                   :step="item.step"
                                   :min="item.min"
                                   :max="item.max"
                                   :disabled="item.disabled"
                                   :format-tooltip="formatTooltip"
                                   :placeholder="$t('charts.attrs.' + item.label)">
                  </el-input-number>
                </template>
                <template v-if="item.valuetype === 'color'" class="color-picker">
                  <el-color-picker v-model="item.value"
                                   size="mini"
                                   :disabled="item.disabled"
                                   @change="notifyChange(item, $event)"
                                   :color-format="
                      item.colorformate ? item.colorformate : 'rgb'
                    "
                                   show-alpha
                                   :placeholder="$t('charts.attrs.' + item.label)">
                  </el-color-picker>
                </template>

                <template v-if="item.valuetype === 'boolean'">
                  <el-switch v-model="item.value"
                             size="mini"
                             :disabled="item.disabled"
                             @change="notifyChange(item, $event)"
                             :placeholder="$t('charts.attrs.' + item.label)"
                             active-color="#4b6eef">
                  </el-switch>
                </template>

                <template v-if="item.valuetype === 'select'">
                  <template v-if="item.allowCreate === true">
                    <el-select v-model="item.value"
                               size="mini"
                               :allow-create="true"
                               :filterable="true"
                               :disabled="item.disabled"
                               @change="notifyChange(item, $event)">
                      <el-option v-for="(option, index) in item.options"
                                 :key="index"
                                 :label="bundleLabel(item, option.label)"
                                 :value="option.value">
                      </el-option>
                    </el-select>
                  </template>
                  <template v-else>
                    <el-select v-model="item.value"
                               size="small"
                               :disabled="item.disabled"
                               @change="notifyChange(item, $event)">
                      <el-option v-for="(option, index) in item.options"
                                 :key="index"
                                 :label="bundleLabel(item, option.label)"
                                 :value="option.value">
                      </el-option>
                    </el-select>
                  </template>
                </template>
                <template v-if="item.valuetype === 'iconselect'">
                  <el-select v-model="item.value"
                             size="mini"
                             :disabled="item.disabled"
                             @change="notifyChange(item, $event)">
                    <el-option v-for="(option, index) in item.options"
                               :key="index"
                               :label="bundleLabel(item, option.label)"
                               :value="option.value">
                      <i :class="iconselectClass(option.value)"></i>&nbsp;<span v-html="option.label"></span>
                    </el-option>
                  </el-select>
                </template>
                <template v-if="item.valuetype === 'dselect'">
                  <el-select v-model="item.value"
                             size="mini"
                             :multiple="item.multi"
                             value-key="fieldName"
                             :filterable="true"
                             :disabled="item.disabled"
                             @change="notifyChange(item, $event)">
                    <el-option v-for="(option, index) in dimention"
                               :key="index + option"
                               :label="option.fieldName"
                               :value="option">
                    </el-option>
                  </el-select>
                </template>
                <template v-if="item.valuetype === 'mselect'">
                  <el-select v-model="item.value"
                             size="mini"
                             :multiple="item.multi"
                             value-key="fieldName"
                             :filterable="true"
                             :disabled="item.disabled"
                             @change="notifyChange(item, $event)">
                    <el-option v-for="(option, index) in dataJson.ds.m"
                               :key="index + option"
                               :label="option.fieldName"
                               :value="option">
                    </el-option>
                  </el-select>
                </template>
                <template v-if="item.valuetype === 'linktable'">
                  <linkage-form :item="item"
                                :dataJson="dataJson"
                                @linkageConfigChanged="linkageConfigChanged"></linkage-form>
                </template>

                <template v-if="item.valuetype === 'table'">
                  <jump-form :item="item"
                             @jumpConfigChanged="jumpConfigChanged"></jump-form>
                </template>

                <template v-if="item.valuetype === 'textarea'">
                  <el-input v-model="item.value"
                            type="textarea"
                            :rows="5"
                            size="mini"
                            :disabled="item.disabled"
                            @input="notifyChange(item, $event)"
                            :placeholder="$t('charts.attrs.' + item.label)"></el-input>
                </template>

                <template v-if="
                    (item.valuetype === '' ||
                      item.valuetype === 'string' ||
                      item.valuetype === 'text') &&
                    !Array.isArray(item.value)
                  ">
                  <el-input v-model="item.value"
                            size="mini"
                            :disabled="item.disabled"
                            @input="notifyChange(item, $event)"
                            :placeholder="$t('charts.attrs.' + item.label)"></el-input>
                </template>

                <template v-if="item.valuetype === 'inputnumber'">
                  <el-input-number v-model="item.value"
                                   size="mini"
                                   :disabled="item.disabled"
                                   @change="notifyChange(item, $event)"
                                   :min="item.min"
                                   :max="item.max"
                                   :placeholder="$t('charts.attrs.' + item.label)">
                  </el-input-number>
                </template>

                <template v-if="item.valuetype === 'maptree'">
                  <map-tree :item="item"
                            @mapTreeChanged="mapTreeChanged">
                  </map-tree>
                </template>

                <template v-if="item.valuetype === 'numf'">
                  <numf :item="item"
                        @numfChanged="numfChanged(item)"> </numf>
                </template>

                <template v-if="item.valuetype === 'cardset'">
                  <card-set :item="item"
                            @cardsetChanged="cardsetChanged">
                  </card-set>
                </template>

                <template v-if="item.valuetype === 'stcolorset'">
                  <stcolor-set :item="item"
                               @stcolorsetChanged="stcolorsetChanged">
                  </stcolor-set>
                </template>

                <template v-if="item.valuetype === 'kaoheset'">
                  <kaohe-set :item="item"
                             @kaohesetChanged="kaohesetChanged">
                  </kaohe-set>
                </template>
                <template v-if="item.valuetype === 'kaoherowset'">
                  <kaoherowset :item="item"
                               @KaoherowSetChanged="KaoherowSetChanged">
                  </kaoherowset>
                </template>

                <template v-if="item.valuetype === 'filterConfig' && cchange">
                  <filter-config :dataJson="dataJson"
                                 @filterConfigChanged="filterConfigChanged">
                  </filter-config>
                </template>

                <template v-if="item.valuetype === 'nodeset'">
                  <node-set :item="item"
                            @nodesetChanged="nodesetChanged">
                  </node-set>
                </template>
                <template v-if="item.valuetype === 'keyset'">
                  <key-set :item="item"
                           @keysetChanged="keysetChanged">
                  </key-set>
                </template>
                <template v-if="item.valuetype === 'keysset'">
                  <KeySetColors :item="item"
                                @keysetChanged="keysetChanged">
                  </KeySetColors>
                </template>
                <template v-if="item.valuetype === 'keyssetbg'">
                  <KeySetBgColors :item="item"
                                  @keysetChanged="keysetChanged">
                  </KeySetBgColors>
                </template>
                <template v-if="item.valuetype === 'tustateset'">
                  <tustate-set :item="item"
                               @tustatesetChanged="tustatesetChanged">
                  </tustate-set>
                </template>
                <template v-if="item.valuetype === 'formulaset'">
                  <formulaset :item="item"
                              @formulasetChanged="formulasetChanged">
                  </formulaset>
                </template>
                <template v-if="item.valuetype === 'formulavalueset'">
                  <formulavalueset :item="item"
                                   @formulasetChanged="formulasetChanged">
                  </formulavalueset>
                </template>
                <template v-if="item.valuetype === 'formulasimpleset'">
                  <formulasimpleset :item="item"
                                    @formulasetChanged="formulasetChanged">
                  </formulasimpleset>
                </template>

                <template v-if="item.valuetype === 'formulabgset'">
                  <formulabgset :item="item"
                                @formulabgsetChanged="formulabgsetChanged">
                  </formulabgset>
                </template>

                <template v-if="item.valuetype === 'dialoginput'">
                  <dialoginput :item="item"
                               @dialoginputChanged="dialoginputChanged">
                  </dialoginput>
                </template>

                <template v-if="item.valuetype === 'rybset'">
                  <ryb-set :item="item"
                           @rybsetChanged="rybsetChanged">
                  </ryb-set>
                </template>
                <template v-if="item.valuetype === 'fromtoset'">
                  <fromto-set :item="item"
                              @fromtosetChanged="fromtosetChanged">
                  </fromto-set>
                </template>
                <template v-if="item.valuetype === 'freereportchartset'">
                  <FreeReportChartSet :item="item"
                                      @freereportchartsetChanged="freereportchartsetChanged">
                  </FreeReportChartSet>
                </template>

                <template v-if="item.valuetype === 'hidden'"> </template>

                <template v-if="item.valuetype === 'setImage'">
                  <image-set :item="item"
                             :setFieldImage="setFieldImage"
                             @imagesetChanged="imagesetChanged">
                  </image-set>
                </template>

                <template v-if="item.valuetype === 'imageSource'">
                  <ImageSource :item="item"
                               @sourceChange="imageSourceChange" />
                </template>
              </template>
            </el-form-item>
            <el-form-item v-if="dataJson.type === 'openUIChat' && t.groupname === 'basic'"
                          :label="$t('charts.attrs.apikey')">
              <el-input v-model="chatApiKey" type="password" autocomplete="new-password"
                        size="mini" :disabled="!chatBaseUrl" :placeholder="$t('charts.attrs.chatKeyHint')" />
            </el-form-item>
          </el-tab-pane>
        </template>
        <el-tab-pane :label="$t('common.algorithm')"
        v-if="isNeedAlgorithm"
        >
          <slot></slot>
        </el-tab-pane>
        <el-tab-pane :label="$t('common.refresh')"
                     name="autorr">
          <el-form-item :label="$t('charts.attrs.autorr')">
            <el-switch v-model="styleForm.autorr"
                       size="mini"
                       @change="notifyAutorrChange"
                       :placeholder="$t('charts.attrs.autorr')"
                       active-color="#4b6eef">
            </el-switch>
          </el-form-item>
          <el-form-item :label="$t('charts.attrs.autorrinterval')">
            <el-input-number v-model="styleForm.autorrinterval"
                             size="mini"
                             :disabled="!styleForm.autorr"
                             @change="notifyAutorrChange"
                             :step="1"
                             :min="5"
                             :max="60">
            </el-input-number>
          </el-form-item>
        </el-tab-pane>
      </el-tabs>
    </el-form>
  </div>
</template>

<script>
/*eslint-disable */
import MapTree from '@/components/MapTree/index.vue'
import CardSet from '@/components/CardSet/index.vue'
import StcolorSet from '@/components/StcolorSet/index.vue'
import TustateSet from '@/components/TustateSet/index.vue'
import KaoheSet from '@/components/KaoheSet/index.vue'
import kaoherowset from '@/components/KaoherowSet/index.vue'
import Formulaset from '@/components/Formulaset/index.vue'
import Formulavalueset from '@/components/Formulavalueset/index.vue'
import Formulasimpleset from '@/components/Formulasimpleset/index.vue'
import Formulabgset from '@/components/Formulabgset/index.vue'
import Dialoginput from '@/components/DialogInput/index.vue'
import filterConfig from '@/components/filterConfig/index.vue'
import NodeSet from '@/components/NodeSet/index.vue'
import KeySet from '@/components/KeySet/index.vue'
import KeySetColors from '@/components/KeySetColors/index.vue'
import KeySetBgColors from '@/components/KeySetBgColors/index.vue'
import RybSet from '@/components/RybSet/index.vue'
import FromtoSet from '@/components/FromtoSet/index.vue'
import FreeReportChartSet from '@/components/FreeReportChartSet/index.vue'
import ImageSet from '@/components/ImageSet/index.vue'
import chartSrv from '@/components/ChartList/charts.js'
import { chatKey } from '@/components/OpenUIChat/session'
import Numf from '@/components/Numf/index.vue'
import bus from '@/utils/bus.js'
import jumpForm from '@/views/components/jumpForm'
import linkageForm from '@/views/components/linkageForm'
import dataService from '@/api/data'
import ImageSource from '@/components/ImageSource/index.vue'

// import { calcPoly } from '@/utils/index'

export default {
  name: 'chartstyle',
  components: {
    MapTree,
    Numf,
    CardSet,
    StcolorSet,
    ImageSet,
    NodeSet,
    KeySet,
    KeySetColors,
    KeySetBgColors,
    RybSet,
    FromtoSet,
    filterConfig,
    jumpForm,
    linkageForm,
    KaoheSet,
    kaoherowset,
    Formulaset,
    Formulavalueset,
    Formulasimpleset,
    Formulabgset,
    TustateSet,
    Dialoginput,
    ImageSource,
    FreeReportChartSet,
  },
  props: {
    dataJson: {
      type: Object,
      default: function () {
        return {}
      },
    },
    ignoreNames: {
      type: Array,
      default: function () {
        return []
      },
    },
  },
  data() {
    return {
      event: null,
      srcdimention: [],
      dimention: [],
      measure: [],
      cchange: false,
      labelposition: 'top',
      setFieldImage: [],
      polyModels: [],
      styleForm: {
        more: '更多',
        moreurl: '',
        moreEvents: '',
        title: '',
        titlebg: '',
        titleshadow: '',
        borderImage: '',
        bgVideoUrl: '',
        borderShadow: '',
        borderName: 'borderBoxNone',
        css: '',
        autorrinterval: 5,
        autorr: false,
        titleName: 'titleBoxNone',
        titleFontColor: '#333',
        titleFontSize: 0,
        titlefontweight: 0,
        titleBorderStartColor: '#00b7ff',
        titleBorderEndColor: '#0e2b7c',
        bgColor: 'rgba(0,0,0,0)',
        bgFullColor: 'rgba(0,0,0,0)',
        borderRadius: 0,
        attrs: [],
        padding: '',
        transform: '',
        titleTop: 0,
        titleLeft: 0,
        titleRight: 0,
        fieldMap: '{}',
        sortFields: '[]',
        requestParam: '{}',
        beforeRequestJs: '',
        autom: false,
        autoc: false,
        autoPolyModel: '总和',
      },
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
        { label: this.$t('border.border36'), value: 'borderBox36' },
        { label: this.$t('border.border37'), value: 'borderBox37' },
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
        { label: this.$t('titlebox.titleBox24'), value: 'titleBox24' },
      ],
      tmpAttrs: [],
      attrTabName: '',
    }
  },
  watch: {
    dataJson: {
      handler(val, oldVal) {
        this.init()
      },
      deep: true,
      immediate: true,
    },
    'dataJson.ds.c': {
      handler(val, oldVal) {
        if (val.length > 0) {
          this.cchange = true
        } else {
          this.cchange = false
        }
      },
    },
  },
  computed: {
    chatBaseUrl() {
      return chartSrv.mergeAttrs(this.dataJson.type, this.dataJson.attrs).baseurl
    },
    chatApiKey: {
      get() {
        return chatKey(this.chatBaseUrl)
      },
      set(value) {
        chatKey(this.chatBaseUrl, value)
      }
    },
    showautoPolyModel() {
      if (!this.dataJson || !this.dataJson.type) {
        return false
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (
          this.dataJson.type === 'lunbobiaoge' ||
          this.dataJson.type === 'fenyelunbobiaoge'
        ) {
          return false
        } else {
          return true
        }
      } else {
        return false
      }
    },
    isNeedAlgorithm() {
      if (!this.dataJson || !this.dataJson.type) {
        return false
      }
      if (this.dataJson.algorithms && this.dataJson.algorithms.length > 0) {
        return true
      } else {
        return false
      }
    },
    showautom() {
      if (!this.dataJson || !this.dataJson.type) {
        return false
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (
          cc.mMax === 0 &&
          this.dataJson.type !== 'table' &&
          this.dataJson.type !== 'lunbobiaoge' &&
          this.dataJson.type !== 'fenyelunbobiaoge'
        ) {
          return false
        } else {
          return true
        }
      } else {
        return false
      }
    },
    isNeedData() {
      if (!this.dataJson || !this.dataJson.type) {
        return true
      }
      let cc = chartSrv.paneByType(this.dataJson.type)
      if (cc) {
        if (cc.dMax === 0 && cc.mMax === 0 && cc.cMax === 0) {
          if (cc.needdata) {
            return true
          }
          return false
        } else {
          return true
        }
      }
    },
    showautoc() {
      if (
        this.dataJson &&
        (this.dataJson.type === 'table' ||
          this.dataJson.type === 'lunbobiaoge' ||
          this.dataJson.type === 'fenyelunbobiaoge')
      ) {
        return true
      } else {
        return false
      }
    },
    showFieldMapping() {
      let flag = false
      if (this.dataJson && this.dataJson.type) {
        flag = chartSrv.showFieldMapping(this.dataJson.type)
      }
      return flag
    },
    showTab() {
      return function (str) {
        if (!this.ignoreNames || this.ignoreNames.length === 0) {
          return true
        } else {
          let v = this.ignoreNames.indexOf(str)
          if (v === -1) {
            return true
          } else {
            return false
          }
        }
      }
    },
    iconselectClass() {
      return function (value) {
        return 'iconfont opt bes-' + value
      }
    },
  },
  created() {
    bus.$on('initAttrTab', (data) => {
      this.attrTabName = data
    })
    bus.$on('paddingDM', (data) => {
      this.dataid = data[2]
      const tem1 = data[0].map((e) => {
        return Object.assign(e, { dataid: this.dataid })
      })
      const tem2 = data[1].map((e) => {
        return Object.assign(e, { dataid: this.dataid })
      })
      let tm = this.dataJson.ds.d || []
      this.dimention = this.srcdimention = tem1 || []
      this.dimention = this.dimention.filter((e) => {
        let flag = true
        tm.forEach((t) => {
          if (t.fieldName === e.fieldName) {
            flag = false
          }
        })
        return flag
      })
      this.measure = this.srcmeasure = tem2 || []
    })

    bus.$on('dropdownjsondata', (data) => {
      if (data.type === 'dimention') {
        this.dimention = this.srcdimention.filter(function (e) {
          return e.fieldName !== data.data.fieldName
        })
        this.autoFilterDselectvalue(data.data.fieldName)
      }
    })
    bus.$on('markvalue', (data) => {
      this.tmpAttrs[1].items[3].value = data
    })

    dataService._getScalesFn().then((res) => {
      this.polyModels = res.data.items
    })
  },
  beforeDestroy() {
    bus.$off('initAttrTab')
    bus.$off('paddingDM')
    bus.$off('dropdownjsondata')
    bus.$off('markvalue')
  },
  mounted() {},
  methods: {
    autoFilterDselectvalue(fieldName) {
      if (this.tmpAttrs) {
        for (let t of this.tmpAttrs) {
          if (!t.items) {
            continue
          }
          for (let item of t.items) {
            if (item.valuetype === 'dselect') {
              let vs = item.value
              if (vs && vs.length > 0) {
                vs = vs.filter((e) => {
                  return e.fieldName !== fieldName
                })

                if (vs.length !== item.value.length) {
                  item.value = vs
                  this.notifyChange(item)
                }
              }
            }
          }
        }
      }
    },
    formatTooltip(val) {
      return val / 1000
    },
    bundleLabel(item, label) {
      if (item.bundleAble) {
        return this.$t('charts.attr.' + label)
      } else {
        return label
      }
    },
    init() {
      function filterValue(key, attrs) {
        for (let attr of attrs) {
          if (attr.key === key) {
            return attr.value
          }
        }
        return null
      }
      this.tmpAttrs = []
      if (this.dataJson) {
        this.styleForm.title = this.dataJson.title || ''
        this.styleForm.more = this.dataJson.more || ''
        this.styleForm.moreurl = this.dataJson.moreurl || ''
        this.styleForm.moreEvents = this.dataJson.moreEvents || ''
        this.styleForm.borderName = this.dataJson.borderName || 'borderBoxNone'
        this.styleForm.css = this.dataJson.css || ''

        this.styleForm.borderImage = this.dataJson.borderImage || ''
        this.styleForm.bgVideoUrl = this.dataJson.bgVideoUrl || ''

        this.styleForm.borderShadow = this.dataJson.borderShadow || ''
        this.styleForm.fieldMap = this.dataJson.ds.fieldMap || '{}'
        this.styleForm.sortFields = this.dataJson.ds.sortFields || '[]'

        this.styleForm.requestParam = this.dataJson.ds.requestParam || '{}'
        this.styleForm.beforeRequestJs = this.dataJson.ds.beforeRequestJs || ''

        this.styleForm.autoc = this.dataJson.ds.autoc || false
        this.styleForm.autom = this.dataJson.ds.autom || false
        this.styleForm.autoPolyModel = this.dataJson.ds.autoPolyModel || '总和'

        this.styleForm.titleName = this.dataJson.titleName || 'titleBoxNone'
        this.styleForm.titleFontColor = this.dataJson.titleFontColor || '#333'
        this.styleForm.padding = this.dataJson.padding || ''
        this.styleForm.transform = this.dataJson.transform || ''

        this.styleForm.titlebg = this.dataJson.titlebg || ''
        this.styleForm.titleshadow = this.dataJson.titleshadow || ''

        this.styleForm.titleBorderStartColor =
          this.dataJson.titleBorderStartColor || '#00b7ff'
        this.styleForm.titleBorderEndColor =
          this.dataJson.titleBorderEndColor || '#0e2b7c'
        this.styleForm.bgColor = this.dataJson.bgColor || 'rgba(0,0,0,0)'
        this.styleForm.bgFullColor =
          this.dataJson.bgFullColor || 'rgba(0,0,0,0)'
        this.styleForm.borderRadius = this.dataJson.borderRadius || 0
        if (
          this.styleForm.borderRadius === undefined ||
          this.styleForm.borderRadius === null
        ) {
          this.styleForm.borderRadius = 0
        } else {
          this.styleForm.borderRadius = parseInt(this.styleForm.borderRadius)
        }
        this.styleForm.titleFontSize = this.dataJson.titleFontSize || 12
        this.styleForm.titlefontweight = this.dataJson.titlefontweight || 0
        this.styleForm.animateOption = this.dataJson.animateOption || {}
        this.styleForm.titleTop = this.dataJson.titleTop || 0
        this.styleForm.titleLeft = this.dataJson.titleLeft || 0
        this.styleForm.titleRight = this.dataJson.titleRight || 0
        this.styleForm.autorr = this.dataJson.autorr || false
        this.styleForm.autorrinterval = this.dataJson.autorrinterval || 5

        const panelJson = chartSrv.paneByType(this.dataJson.type)
        let attrs = []
        if (panelJson) {
          this.tmpAttrs = chartSrv.formatAttrs(panelJson.attrs())
          for (let attr of this.tmpAttrs) {
            for (let t of attr.items) {
              let key = t.key
              let v = filterValue(key, this.dataJson.attrs || [])
              if (v !== null && v !== undefined) {
                t.value = v
              }
              attrs.push(t)
            }
          }
        }
        attrs = JSON.parse(JSON.stringify(attrs))
        this.styleForm.attrs = attrs
        let setFieldImage = []
        let c = null
        let d = null
        if (this.dataJson.ds) {
          c = this.dataJson.ds.c
          d = this.dataJson.ds.d
        }
        if (c) {
          c.forEach((item) => {
            setFieldImage.push({
              fieldName: item.fieldName,
              type: 'text',
            })
          })
        }
        if (d && this.srcdimention && this.srcdimention.length > 0) {
          this.dimention = this.srcdimention.filter((e) => {
            let flag = true
            d.forEach((sd) => {
              if (sd.fieldName === e.fieldName) {
                flag = false
              }
            })
            return flag
          })
        }
        // let attrs1 = cloneDeep(this.styleForm.attrs)

        attrs.forEach((item) => {
          if (item.key === 'setFieldImage') {
            // item.value = item.value.concat(setFieldImage)
            setFieldImage.forEach((c, index) => {
              for (let i = 0; i < item.value.length; i++) {
                let v = item.value[i]
                if (c.fieldName === v.fieldName) {
                  c.type = v.type
                  item.value.splice(i, 1)
                }
              }
            })
            setFieldImage.forEach((i) => {
              item.value.push(i)
            })
          }
        })
        this.setFieldImage = setFieldImage

        this.initChanged()
      }
    },
    getAttrValue(key) {
      if (this.styleForm.attrs) {
        for (let item of this.styleForm.attrs) {
          if (item.key === key) {
            return item.value
          }
        }
      }
      return ''
    },
    initChanged() {
      if (this.styleForm.attrs) {
        for (let a of this.styleForm.attrs) {
          if (a && a.changed && a.changed.length > 0) {
            this.autoAttrChanged(a, null)
          }
        }
      }
    },
    clearCfEvent() {
      if (this.event) {
        this.$emit('chartCfChangedEvent', [])
      }
      this.event = null
    },
    autoAttrChanged(item, event) {
      function byKey(attrs, key) {
        attrs = chartSrv.formatAttrs(attrs)
        if (attrs) {
          for (let attr of attrs) {
            for (let a of attr.items) {
              if (a.key === key) {
                return a
              }
            }
          }
        }
        return null
      }
      this.$nextTick(() => {
        if (item && item.changed) {
          let changed = item.changed
          let nowvalue = item.value
          for (let tmp of changed) {
            if (tmp.value === null || tmp.value === undefined) {
              // 通过表达式
              let functionJs = tmp.functionJs || ''
              if (functionJs) {
                let func = null
                let result = false
                try {
                  // eslint-disable-next-line no-new-func
                  func = new Function('value', 'context', functionJs)
                  result = func(nowvalue, this)
                } catch (e) {}
                if (result) {
                  let keys = tmp.keys || []
                  let attr = tmp.attr || {}
                  for (let key of keys) {
                    let obj = byKey(this.tmpAttrs, key)
                    if (obj) {
                      for (let name in attr) {
                        obj[name] = attr[name]
                      }
                    }
                  }
                }
              }
            } else if (tmp.value === nowvalue) {
              let keys = tmp.keys || []
              let attr = tmp.attr || {}
              for (let key of keys) {
                let obj = byKey(this.tmpAttrs, key)
                if (obj) {
                  for (let name in attr) {
                    obj[name] = attr[name]
                  }
                }
              }
            }
          }
        }
      })
    },
    notifyChange(newitem, event) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.event = event
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    jumpConfigChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    linkageConfigChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    notifyTitleColorChange(val) {
      if (!val) {
        this.styleForm.titleFontColor = '#333'
      }
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyTitleFontWeightChange(val) {
      if (!val) {
        this.styleForm.titlefontweight = 0
      }
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },

    notifyTitleBorderStartColorChange(val) {
      if (!val) {
        this.styleForm.titleBorderStartColor = '#00b7ff'
      }
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyTitleBorderEndColorChange(val) {
      if (!val) {
        this.styleForm.titleBorderEndColor = '#0e2b7c'
      }
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyTitleChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleChangedEvent', this.styleForm)
    },
    notifyBorderChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsBorderChangedEvent', this.styleForm)
    },
    notifyfieldMapChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsfieldMapChangedEvent', this.styleForm)
    },
    notifysortFieldsChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrssortFieldsChangedEvent', this.styleForm)
    },
    notifyrequestParamChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsrequestParamChangedEvent', this.styleForm)
    },
    notifybeforeRequestJsChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsrequestParamChangedEvent', this.styleForm)
    },
    notifyPaddingChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsPaddingChangedEvent', this.styleForm)
    },
    notifyTransformChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTransformChangedEvent', this.styleForm)
    },
    notifyTitleBoxChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsTitleBoxChangedEvent', this.styleForm)
    },
    mapTreeChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    notifyAutorrChange() {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      this.$emit('chartAttrsAutorrChangedEvent', this.styleForm)
    },
    cardsetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    stcolorsetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    imageSourceChange(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    kaohesetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    KaoherowSetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    filterConfigChanged(newitem) {
      let clearValue = false
      if (newitem.value && newitem.value.clearValue) {
        clearValue = newitem.value.clearValue
      }
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
        } else if (clearValue && item.key === 'filterValue') {
          item.value = '{}'
        }
      }
      this.$emit('chartAttrsChangedEvent', this.styleForm)
    },
    imagesetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    nodesetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    keysetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    tustatesetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    formulasetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    formulabgsetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    dialoginputChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value

          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    rybsetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    fromtosetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    freereportchartsetChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
    numfChanged(newitem) {
      this.styleForm.attrs = chartSrv.convertAttr(this.tmpAttrs)
      for (let item of this.styleForm.attrs) {
        if (item.key === newitem.key) {
          item.value = newitem.value
          this.$emit('chartAttrsChangedEvent', this.styleForm)
          break
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep .el-form-item {
  margin-bottom: 10px !important;
  .el-input__inner {
    height: 32px;
    line-height: 32px;
  }
}
::v-deep .el-form-item__label {
  line-height: 17px;
  padding: 0 0;
  font-size: 12px !important;
  color: #262626;
}
::v-deep .el-form-item__content {
  .el-input-number__decrease, .el-input-number__increase {
    height: 30px;
    .el-icon-minus, .el-icon-plus {
      line-height: 30px;
    }
  }
}

::v-deep .el-input-number--mini {
  width: 100%;
}
.opt {
  font-size: 16px;
  color: #333;
}
.po_collapse {
  // max-height: 500px;
  overflow: auto;
  height: 100%;
}

.nest {
  .style-tabs {
    ::v-deep {
      .el-tabs__content {
        height: calc(100% - 50px);
      }
    }
  }
}

.style-tabs {
  height:100%;
  ::v-deep .el-tabs__content {
    width: calc(100% - (48px + 26px));
    overflow: auto;
    height: 100%;
    padding-right: 4px;
  }
  ::v-deep {
    .el-tabs__nav-wrap {
      margin-right: 0;
    }
    .el-tabs__header {
      width: 48px;
      margin-right: 26px
    }

    .el-tabs__active-bar {
      height: 22px !important;
    }
    .el-tabs__item {
      height: 34px;
      line-height: 24px;
      padding: 0;
      text-align: left;
      font-size: 14px;
      color: #595959;
    }
    .el-tabs__item:last-child {
      height: 22px;
    }
    .is-active {
      color: #4b6eef;
    }
  }
}

.color-picker {
  ::v-deep .el-form-item__content {
    height: 22px;
    line-height: 22px;
    .el-color-picker {
      height: 22px;
      .el-color-picker__trigger {
        height: 22px;
        width: 22px;
        padding: 0;
      }
    }
  }
}

.slider {
  ::v-deep .el-slider__runway{
    width: 91%;
    margin-left: 10px;
  }
}
</style>
