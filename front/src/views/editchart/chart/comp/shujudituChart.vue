<template>
  <div class="shujuditu-chart"
       :ref="ref">
    <div class="shujuditu-menu">
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.zhutiyu})`"></span>
          <span class="shujuditu-menu-name">主题域分组数</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.subjectCategoryCount || 0 }}</span>
          <span class="shujuditu-menu-unit">个</span>
        </div>
      </div>
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.zongshujuku})`"></span>
          <span class="shujuditu-menu-name">总数据库</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.databaseCount || 0}}</span>
          <span class="shujuditu-menu-unit">个</span>
        </div>
      </div>
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.zongkubiao})`"></span>
          <span class="shujuditu-menu-name">总库表</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.tableCount || 0 }}</span>
          <span class="shujuditu-menu-unit">张</span>
        </div>
      </div>
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.zongshuju})`"></span>
          <span class="shujuditu-menu-name">总数据</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.rowCount || 0 }}</span>
          <span class="shujuditu-menu-unit">{{ totalData.rowUnit }}</span>
        </div>
      </div>
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.zongcunchu})`"></span>
          <span class="shujuditu-menu-name">总存储</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.storageSpace || 0 }}</span>
          <span class="shujuditu-menu-unit">{{ totalData.storageUnit }}</span>
        </div>
      </div>
      <div class="shujuditu-menu-item">
        <div>
          <span class="shujuditu-menu-icon" :style="`background-image: url(${menuIcon.jinrixinzeng})`"></span>
          <span class="shujuditu-menu-name">今日新增数据</span>
        </div>
        <div>
          <span class="shujuditu-menu-value">{{ totalData.todayAddRowCount || 0 }}</span>
          <span class="shujuditu-menu-unit">{{ totalData.todayAddRowCountUnit }}</span>
        </div>
      </div>
    </div>
    <div class="shujuditu-wrap" :style="shujudituStyle">
      <div class="shujuditu-wrap" :style="lineStyle">
      <div style="width: 100%;height:100%">
     <!--   <vue-seamless-scroll
            class="system_box"
            :data="sysList"
            :class-option="defineScroll({ limitMoveNum: 5, singleWidth: 110 })">
          <div class="system_wrap">
            <div class="system_item" v-for="item in sysList" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'systemselect.png', 'sysitem')"
                  @hide="selectHide(item, 'sysitem.svg', 'sysitem')"
                  trigger="hover">
                <div>
                  <span class="item_name">调用次数：</span>
                  <span>{{ item.requestCount }} 次</span>
                </div>
                <div  slot="reference">
                  <div :style="systemItemStyle" :ref="item.id + 'sysitem'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
        <div class="system_box scrollbox">
          <div class="system_wrap" :style="sysList.length > 4 ? `animation-duration:${sysList.length * 2}s` : `animation-duration:${sysList.length * 0}s`">
            <div class="system_item"  v-for="item in sysList" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'systemselect.png', 'sysitem')"
                  @hide="selectHide(item.id, 'sysitem.svg', 'sysitem')"
                  trigger="hover">
                <div>
                  <span class="item_name">调用次数：</span>
                  <span>{{ item.requestCount }} 次</span>
                </div>
                <div  slot="reference">
                  <div :style="systemItemStyle" :ref="item.id + 'sysitem'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="system_item" v-if="sysList.length > 4" v-for="item in sysList" :key="item.id + 'copy'">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'systemselect.png', 'sysitem')"
                  @hide="selectHide(item.id + 'copy', 'sysitem.svg', 'sysitem')"
                  trigger="hover">
                <div>
                  <span class="item_name">调用次数：</span>
                  <span>{{ item.requestCount }} 次</span>
                </div>
                <div  slot="reference">
                  <div :style="systemItemStyle" :ref="item.id + 'copy' + 'sysitem'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <div class="data_box">
          <div class="data_wrap">
            <div class="data_item" v-for="item in dataList" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dataselect.png', 'dataService')"
                  @hide="selectHide(item, 'dataitem.png', 'dataService')"
                  placement="top"
                  trigger="hover">
                <div>
                  <div v-if="item.id === '12'">
                    <span class="item_name">接口服务：</span>
                    <span>{{ dataService.apiServiceCount }} 个</span>
                  </div>
                  <div v-if="item.id === '12'">
                    <span class="item_name">被调用总次数：</span>
                    <span>{{ dataService.requestCount }} 次</span>
                  </div>
                  <div v-if="item.id === '22'">
                    <span class="item_name">文件服务：</span>
                    <span>{{ dataService.fileServiceCount }} 个</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dataItemStyle" :ref="item.id + 'dataService'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
          <div class="data_wrap">
            <div class="data_item" v-for="item in kpiList" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dataselect.png', 'dataitem')"
                  @hide="selectHide(item, 'dataitem.png', 'dataitem')"
                  trigger="hover">
                <div>
                  <div v-if="item.id === '13'">
                    <span class="item_name">原子指标：</span>
                    <span>{{ indicator.atomicCount }} 个</span>
                  </div>
                  <div v-if="item.id === '23'">
                    <span class="item_name">派生指标：</span>
                    <span>{{ indicator.deriveCount }} 个</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dataItemStyle" :ref="item.id + 'dataitem'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <!--<vue-seamless-scroll
            class="dws_box"
            :data="dwsList"
            :class-option="defineScroll({ limitMoveNum: 7, singleWidth: 88 })">
          <div class="dws_wrap">
            <div class="dws_item" v-for="item in dwsList" :key="item.id" @click="interaction(item,i,$event)"> 
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dwsselect.png', 'dws')"
                  @hide="selectHide(item, 'dws.png', 'dws')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwsItemStyle" :ref="item.id + 'dws'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
        <el-popover
            ref="adsPopover"
            popper-class="tooltip_wrap"
            placement="top"
            :visible-arrow="false"
            trigger="hover"
            width="150">
          <div>
            <span class="item_name">模型数：</span>
            <span>{{ adsModelCount }} 个</span>
          </div>
        </el-popover>
        <div class="ads_box scrollbox">
          <div class="ads_wrap" :style="calcStyle(adsList.length)">
            <div class="ads_item"  v-for="item in adsList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'adsselect.png', 'ads')"
                  @hide="selectHide(item.id, 'ads.png', 'ads')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="adsItemStyle" :ref="item.id + 'ads'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="ads_item" v-if="adsList.length > 4" v-for="item in adsList" :key="item.id + 'copy'" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy' , 'adsselect.png', 'ads')"
                  @hide="selectHide(item.id + 'copy', 'ads.png', 'ads')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="adsItemStyle" :ref="item.id + 'copy'  + 'ads'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <span style="position:absolute;left:calc(68%);top:calc(59%);color:#fff;font-size:16px;padding:20px 40px;line-height:24px;transform:rotate(40deg);" v-popover:adsPopover></span>
        <el-popover
            ref="dwsPopover"
            popper-class="tooltip_wrap"
            placement="top"
            :visible-arrow="false"
            trigger="hover"
            width="150">
          <div>
            <span class="item_name">模型数：</span>
            <span>{{ dwsModelCount }} 个</span> 
          </div>
        </el-popover>
        <div class="dws_box scrollbox">
          <div class="dws_wrap" :style="calcStyle(dwsList.length)">
            <div class="dws_item"  v-for="item in dwsList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'dwsselect.png', 'dws')"
                  @hide="selectHide(item.id, 'dws.png', 'dws')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwsItemStyle" :ref="item.id + 'dws'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="dws_item" v-if="dwsList.length > 4" v-for="item in dwsList" :key="item.id + 'copy'" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy' , 'dwsselect.png', 'dws')"
                  @hide="selectHide(item.id + 'copy', 'dws.png', 'dws')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwsItemStyle" :ref="item.id + 'copy'  + 'dws'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <span style="position:absolute;left:calc(63%);top:calc(66%);font-size:16px;padding:20px 40px;line-height:24px;transform:rotate(40deg);" v-popover:dwsPopover></span>

        <!--<vue-seamless-scroll
            class="dwd_box"
            :data="dwdList"
            :class-option="defineScroll({ limitMoveNum: 7, singleWidth: 88 })">
          <div class="dwd_wrap">
            <div class="dwd_item" v-for="(item, i) in dwdList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dwdselect.png', 'dwd')"
                  @hide="selectHide(item, 'dwd.png', 'dwd')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwdItemStyle" :ref="item.id + 'dwd'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
   <!--     <vue-seamless-scroll
            class="ods_box"
            :data="odsList"
            :class-option="defineScroll({ limitMoveNum: 7, singleWidth: 88 })">
          <div class="ods_wrap">
            <div class="ods_item" v-for="item in odsList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'odsselect.png', 'ods')"
                  @hide="selectHide(item, 'ods.png', 'ods')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="odsItemStyle" :ref="item.id + 'ods'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
        <el-popover
            ref="odsPopover"
            popper-class="tooltip_wrap"
            placement="top"
            :visible-arrow="false"
            trigger="hover"
            width="150">
          <div>
            <span class="item_name">模型数：</span>
            <span>{{ odsModelCount }} 个</span>
          </div>
        </el-popover>
        <div class="ods_box scrollbox">
          <div class="ods_wrap" :style="calcStyle(odsList.length)">
            <div class="ods_item"  v-for="item in odsList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'odsselect.png', 'ods')"
                  @hide="selectHide(item.id, 'ods.png', 'ods')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="odsItemStyle" :ref="item.id + 'ods'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="ods_item" v-if="odsList.length > 4" v-for="item in odsList" :key="item.id + 'copy'" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'odsselect.png', 'ods')"
                  @hide="selectHide(item.id + 'copy', 'ods.png', 'ods')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="odsItemStyle" :ref="item.id + 'copy' + 'ods'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <span style="position:absolute;left:calc(51%);top:calc(80%);z-index:9999;font-size:16px;padding:20px 40px;line-height:24px;transform:rotate(40deg);" v-popover:odsPopover></span>

        <el-popover
            ref="dwdPopover"
            popper-class="tooltip_wrap"
            placement="top"
            :visible-arrow="false"
            trigger="hover"
            width="150">
          <div>
            <span class="item_name">模型数：</span>
            <span>{{ dwdModelCount }} 个</span>
          </div>
        </el-popover>
        <div class="dwd_box scrollbox">
          <div class="dwd_wrap" :style="calcStyle(dwdList.length)">
            <div class="dwd_item"  v-for="item in dwdList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'dwdselect.png', 'dwd')"
                  @hide="selectHide(item.id, 'dwd.png', 'dwd')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwdItemStyle" :ref="item.id + 'dwd'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="dwd_item" v-if="dwdList.length > 4" v-for="item in dwdList" :key="item.id + 'copy'" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'dwdselect.png', 'dwd')"
                  @hide="selectHide(item.id + 'copy', 'dwd.png', 'dwd')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dwdItemStyle" :ref="item.id + 'copy' + 'dwd'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <span style="position:absolute;left:calc(56%);top:calc(73%);z-index:9999;font-size:16px;padding:20px 40px;line-height:24px;transform:rotate(40deg);" v-popover:dwdPopover></span>

        <el-popover
            ref="dimPopover"
            popper-class="tooltip_wrap"
            placement="top"
            :visible-arrow="false"
            trigger="hover"
            width="150">
          <div>
            <span class="item_name">模型数：</span>
            <span>{{ dimModelCount }} 个</span>
          </div>
        </el-popover>
        <div class="dim_box scrollbox">
          <div class="dim_wrap" :style="dimcalcStyle(dimList.length)">
            <div class="dim_item"  v-for="item in dimList" :key="item.id" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'dimselect.png', 'dim')"
                  @hide="selectHide(item.id, 'dim.png', 'dim')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dimItemStyle" :ref="item.id + 'dim'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="dim_item" v-if="dimList.length > 3" v-for="item in dimList" :key="item.id + 'copy'" @click="interaction(item,i,$event)">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'dimselect.png', 'dim')"
                  @hide="selectHide(item.id + 'copy', 'dim.png', 'dim')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">库表：</span>
                    <span>{{ item.tableCount }} 张</span>
                  </div>
                  <div>
                    <span class="item_name">数据量：</span>
                    <span>{{ item.rowCount }} {{ item.rowUnit }}</span>
                  </div>
                  <div>
                    <span class="item_name">存储量：</span>
                    <span>{{ item.storageSpace }} {{ item.storageUnit }}</span>
                  </div>
                </div>
                <div  slot="reference">
                  <div :style="dimItemStyle" :ref="item.id + 'copy' + 'dim'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <span style="position:absolute;left:calc(39%);top:calc(27%);z-index:9999;font-size:16px;padding:20px 40px;line-height:24px;transform:rotate(40deg);" v-popover:dimPopover></span>
        <div class="datasource_box">
          <div class="datasource_wrap">
            <div class="datasource_item">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">业务系统：</span>
                    <span>{{ dataAccess.businessSystemCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ dataAccess.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ dataAccess.apiSourceCount }} 个</span>
                  </div>
                </div>
                <div  slot="reference" style="height: 100%;width: 100%">
                  <div style=""></div>
                  <div class="item_name"></div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
 <!--       <vue-seamless-scroll
            class="dataput_box"
            :data="dataputList1"
            :class-option="defineScroll({ limitMoveNum: 6, singleWidth: 88 })">
          <div class="dataput_wrap">
            <div class="dataput_item" v-for="item in dataputList1" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item, 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  &lt;!&ndash;<div>&ndash;&gt;
                    &lt;!&ndash;<span class="item_name">数据总量：</span>&ndash;&gt;
                    &lt;!&ndash;<span>{{ item.tableCount }} 张</span>&ndash;&gt;
                  &lt;!&ndash;</div>&ndash;&gt;
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'dataput'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
        <div class="dataput_box scrollbox">
          <div class="dataput_wrap" :style="dataputListcalcStyle(dataputList1.length)">
            <div class="dataput_item"  v-for="item in dataputList1" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item.id, 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  <!--<div>-->
                  <!--<span class="item_name">数据总量：</span>-->
                  <!--<span>{{ item.tableCount }} 张</span>-->
                  <!--</div>-->
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'dataput'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="dataput_item" v-if="dataputList1.length > 5" v-for="item in dataputList1" :key="item.id + 'copy'">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item.id + 'copy', 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  <!--<div>-->
                  <!--<span class="item_name">数据总量：</span>-->
                  <!--<span>{{ item.tableCount }} 张</span>-->
                  <!--</div>-->
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'copy' + 'dataput'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
        <!--<vue-seamless-scroll
            class="dataput_box1"
            :data="dataputList2"
            :class-option="defineScroll({ limitMoveNum: 6, singleWidth: 88 })">
          <div class="dataput_wrap">
            <div class="dataput_item" v-for="item in dataputList2" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item, 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item, 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  &lt;!&ndash;<div>&ndash;&gt;
                  &lt;!&ndash;<span class="item_name">数据总量：</span>&ndash;&gt;
                  &lt;!&ndash;<span>{{ item.tableCount }} 张</span>&ndash;&gt;
                  &lt;!&ndash;</div>&ndash;&gt;
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'dataput'"></div>
                  <div class="item_name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </vue-seamless-scroll>-->
        <div class="dataput_box1 scrollbox">
          <div class="dataput_wrap" :style="dataputListcalcStyle(dataputList2.length)">
            <div class="dataput_item"  v-for="item in dataputList2" :key="item.id">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id, 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item.id, 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  <!--<div>-->
                  <!--<span class="item_name">数据总量：</span>-->
                  <!--<span>{{ item.tableCount }} 张</span>-->
                  <!--</div>-->
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'dataput'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
            <!-- 需要写渲染两份li的试图这样可以实现无缝滚动 注意key不能重复-->
            <div class="dataput_item" v-if="dataputList2.length > 5" v-for="item in dataputList2" :key="item.id + 'copy'">
              <el-popover
                  popper-class="tooltip_wrap"
                  placement="top"
                  :visible-arrow="false"
                  @show="selectShow(item.id + 'copy', 'dataputselect.png', 'dataput')"
                  @hide="selectHide(item.id + 'copy', 'dataput.png', 'dataput')"
                  widtn="150"
                  trigger="hover">
                <div>
                  <div>
                    <span class="item_name">数据源：</span>
                    <span>{{ item.dataSourceCount }} 个</span>
                  </div>
                  <div>
                    <span class="item_name">接口资源：</span>
                    <span>{{ item.apiCount }} 个</span>
                  </div>
                  <!--<div>-->
                  <!--<span class="item_name">数据总量：</span>-->
                  <!--<span>{{ item.tableCount }} 张</span>-->
                  <!--</div>-->
                </div>
                <div  slot="reference">
                  <div :style="dataputItemStyle" :ref="item.id + 'copy' + 'dataput'"></div>
                  <div class="item_name" :title="item.name">{{ item.name }}</div>
                </div>
              </el-popover>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  </div>
</template>

<script>
/*eslint-disable */
import { deepMerge, deepClone } from '@/utils/index'
import autoResize from '@/mixin/autoResize'

export default {
  name: 'shujudituChart',
  props: {
    mode: {
      type: String,
      default: function () {
        return 'preview'
      }
    }
  },
  mixins: [autoResize],
  data () {
    return {
      ref: 'shujuditu',
      defaultConfig: {
        data: []
      },
      menuIcon: {
        zhutiyu: `${window.g.vue_app_media_api}/global/img/dgp/zhutiyu.svg`,
        zongshujuku: `${window.g.vue_app_media_api}/global/img/dgp/zongshujuku.svg`,
        zongkubiao: `${window.g.vue_app_media_api}/global/img/dgp/zongkubiao.svg`,
        zongshuju: `${window.g.vue_app_media_api}/global/img/dgp/zongshuju.svg`,
        zongcunchu: `${window.g.vue_app_media_api}/global/img/dgp/zongcunchu.svg`,
        jinrixinzeng: `${window.g.vue_app_media_api}/global/img/dgp/jinrixinzeng.svg`
      },
      mergedConfig: null,
      dataParam: {},
      totalData: {},
      indicator: {},
      dataService: {},
      dataAccess: {},
      sysList: [
      ],
      dataList: [
        {
          id: '12',
          name: '接口服务'
        },
        {
          id: '22',
          name: '文件服务'
        },
      ],
      kpiList: [
        {
          id: '13',
          name: '原子指标'
        },
        {
          id: '23',
          name: '派生指标'
        },
      ],
      adsList:[
      ],
      dwsList: [
      ],
      dwdList: [
      ],
      dimList: [
      ],
      odsList: [
      ],
      adsModelCount: 0,
      dwsModelCount: 0,
      dwdModelCount: 0,
      odsModelCount: 0,
      dimModelCount: 0,
      dataputList1: [
      ],
      dataputList2: [
      ],
      deep: 0,
      animate: false,
    }
  },
  updated () {},
  computed: {
    shujudituStyle () {
      let style = {}
      style['background-image'] = `url(${window.g.vue_app_media_api}/global/img/dgp/shujuditubg.png)`
      return style
    },
    lineStyle() {
      let style = {}
      style['background-image'] = `url(${window.g.vue_app_media_api}/global/img/dgp/linebg.png)`
      return style
    },
    systemItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/sysitem.svg) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['margin'] = '0 auto'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    dataItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dataitem.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    adsItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/ads.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    dwsItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dws.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    dwdItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dwd.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    dimItemStyle () {
      let style = {} 
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dim.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(35deg) rotate(-27deg)'
      return style
    },
    odsItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/ods.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '60px'
      style['height'] = '60px'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    },
    dataputItemStyle () {
      let style = {}
      style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/dataput.png) center`
      style['background-size'] = '120% 120%'
      style['width'] = '50px'
      style['height'] = '50px'
      style['margin'] = '0 auto'
      style['transform'] = 'skew(30deg) rotate(-30deg)'
      return style
    }
  },
  watch: {},
  components: {
  },
  created () {},
  mounted () {
  },
  methods: {
    calcStyle(length){
      const style = {}
      if(length !== undefined){
        style['animation-duration'] = `${length > 4 ? length * 4 : 0}s`
        style['width'] = `${(length * 2) * 88}px`
      }
      return style
    },
    dimcalcStyle(length){
      const style = {}
      if(length !== undefined){
        style['animation-duration'] = `${length > 3 ? length * 4 : 0}s`
        style['width'] = `${(length * 2) * 88}px`
      }
      return style
    },
    dataputListcalcStyle(length){
      const style = {}
      if(length !== undefined){
        style['animation-duration'] = `${length > 5 ? length * 4 : 0}s`
        style['width'] = `${(length * 2) * 88}px`
      }
      return style
    },
    selectShow (id, type, domType) {
      this.$refs[id + domType][0].style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/${type}) center`
      if (domType === 'sysitem') {
        this.$refs[id + domType][0].style['background-size'] = '90% 90%'
        this.$refs[id + domType][0].style['background-position'] = '50% 150%'
      } else {
        this.$refs[id + domType][0].style['background-size'] = '120% 120%'
      }
    },
    selectHide (id, type, domType) {
      this.$refs[id + domType][0].style['background'] = `url(${window.g.vue_app_media_api}/global/img/dgp/${type}) center`
      this.$refs[id + domType][0].style['background-size'] = '120% 120%'
    },
    defineScroll(data) {
      return {
        step: 0.5, // 数值越大速度滚动越快
        limitMoveNum: data.limitMoveNum, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 2, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: data.singleWidth, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 5000 // 单步运动停止的时间(默认值1000ms)
      }
    },
    loadChart (dataParam) {
      this.dataParam = dataParam
      this.calcData()
    },
    onResize () {
    },
    calcData () {
      const { mergeConfig } = this
      mergeConfig()
    },
    mergeConfig () {
      let { dataParam, defaultConfig } = this
      this.mergedConfig = deepMerge(
        deepClone(defaultConfig, true),
        dataParam.config || {}
      )
      if (dataParam.srcdata) {
        let data = dataParam.srcdata[0]
        if (data) {
          this.totalData = data.total
          this.sysList = data.businessSystems
          this.dataAccess = data.dataAccess
          this.dataService = data.dataService
          this.indicator = data.indicator
          data.dataLayers.forEach(item => {
            if (item.name === 'DWS') {
              this.dwsList = item.categories
              this.dwsModelCount = item.modelCount
            } else if (item.name === 'DWD') {
              this.dwdList = item.categories
              this.dwdModelCount = item.modelCount
            } else if (item.name === 'ODS') {
              this.odsList = item.categories
              this.odsModelCount = item.modelCount
            } else if (item.name === 'ADS') {
              this.adsList = item.categories
              this.adsModelCount = item.modelCount
            } else if (item.name === 'DIM') {
              this.dimList = item.categories
              this.dimModelCount = item.modelCount
            }
          })
          if (data.dataAccess.businessSystemCount < 6) {
            this.dataputList1 = data.dataAccess.businessSystems
            this.dataputList2 = []
          } else if (data.dataAccess.businessSystemCount <= 10) {
            this.dataputList1 = data.dataAccess.businessSystems.slice(0, 5)
            this.dataputList2 = data.dataAccess.businessSystems.slice(5, 10)
          } else {
            let num = Math.floor(data.dataAccess.businessSystems.length / 2)
            this.dataputList1 = data.dataAccess.businessSystems.slice(0, num)
            this.dataputList2 = data.dataAccess.businessSystems.slice(num)
          }
        }
      }
    },
    emitEvent (ri, ci, row, ceil, event) {
      let label = ''
      let value = ceil
      let data = {
        row: row,
        value: ceil,
        rowIndex: ri,
        columnIndex: ci
      }

      try {
        if (!event) {
          event = window.event
        }
      } catch (e) {}
      if (!event) {
        event = { offsetX: 0, offsetY: 0, clientX: 0, clientY: 0 }
      }
      let pos = {
        x:
          event.clientX -
          this.$refs[this.ref].getBoundingClientRect().left +
          10,
        y: event.clientY - this.$refs[this.ref].getBoundingClientRect().top
      }

      this.rightMenu(label, value, pos, data)
    },
    beforerightMenu (item) {
      if (this.dataParam) {
        if (this.dataParam.beforerightMenu) {
          this.dataParam.beforerightMenu(this.$refs.commonElement, item)
        }
      }
    },
    interaction (item, i, event, type) {
      let label = 'name'
      let value = item.name
      let data = { label, value, item }
      let pos = {
        type
      }
      this.rightMenu(label, value, pos, data)
    },
    rightMenu (label, value, pos, data) {
      this.$emit('rightmenuevent', { label, value, pos, data })
    },
    updateStyle (themeId) {
      this.dataParam['themeId'] = themeId
      this.loadChart(this.dataParam)
    },
    resizeWin () {
      this.initWH(true)
    }
  },
  beforeDestroy () {
    this.dataParam = {}
    if (this.$refs[this.ref]) {
      this.$refs[this.ref].innerHTML = ''
    }
  }
}
</script>

<style lang="scss" scoped>
  ::-webkit-scrollbar {
    width: 8px;
    background: transparent;
  }
  .shujuditu-chart {
    overflow: hidden;
    z-index: 1;
    position: relative;
    .shujuditu-menu{
      width: 279px;
      position: absolute;
      left: 15px;
      top: 10px;
      .shujuditu-menu-item{
        border-bottom: 2px solid;
        border-image: linear-gradient(270deg, rgba(69,107,179,0.00) 0%, #456BB3 100%) 4;
        padding: 15px 0 10px 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        white-space: nowrap;
        .shujuditu-menu-icon{
          display: inline-block;
          width: 30px;
          height: 32px;
          vertical-align: middle;
          margin-right: 10px;
          background-position: -7px -12px;
        }
        .shujuditu-menu-name{
          display: inline-block;
          font-size: 16px;
          color: #C0D2E6;
          letter-spacing: 0.8px;
          font-weight: 500;
          vertical-align: middle;
          width: 106px;
        }
        .shujuditu-menu-value{
          font-size: 22px;
          color: #fff;
          background-image: -webkit-linear-gradient(top, rgba(255,255,255,1), rgba(0,134,255,1));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-align: left;
          padding-top: 10px;
          text-shadow: 0 0 10px #118DFF;
          font-weight: 700;
          vertical-align: middle;
          margin: 0 10px;
        }
        .shujuditu-menu-unit{
          font-size: 14px;
          color: #C0D2E6;
          font-weight: 500;
          vertical-align: middle;
        }
      }
    }
    .shujuditu-wrap{
      width: 1655px;
      height: 930px;
      background-size: 100% 100%;
      overflow: hidden;
      position: relative;
      margin: 0 auto;
      .system_box{
        transition: all 0.5s;
        overflow: hidden;
        width: 440px;
        height: 86px;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 65%;
        top: 19%;
        .system_wrap{
/*          background-image: linear-gradient(-43deg, #0B3579 0%, rgba(18,38,91,0.69) 100%);*/
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .system_item{
            text-align: center;
            width: 110px;
            flex-shrink: 0;
            cursor: pointer;
            .item_name{
              font-size: 16px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              display: inline-block;
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .data_box{
        transition: all 0.5s;
        width: 42%;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        height: 86px;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 46%;
        top: 33%;
        .data_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          transition: none;
          margin-right: 20%;
          .data_item{
            text-align: center;
            margin-right: 16%;
            width: 125px;
            cursor: pointer;
            .item_name{
              font-size: 16px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .dws_box{
        overflow: hidden;
        transition: all 0.5s;
        width: 23%;
        height: 86px;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 40%;
        top: 51%;
        .dws_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .dws_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .ads_box{
        overflow: hidden;
        transition: all 0.5s;
        width: 23%;
        height: 86px;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 46%;
        top: 44%;
        .ads_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .ads_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .dwd_box{
        overflow: hidden;
        transition: all 0.5s;
        width: 23%;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 35%;
        top: 57%;
        height: 86px;
        .dwd_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .dwd_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }

      .dim_box{
        overflow: hidden;
        transition: all 0.5s;
        width: 20%;
        transform: rotate(148deg) skew(20deg) translateZ(0);
        position: absolute;
        left: 21%;
        top: 37%;
        height: 86px;
        .dim_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .dim_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;
            transform: skew(15deg) rotate(-86deg);
            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .ods_box{
        overflow: hidden;
        transition: all 0.5s;
        width: 23%;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 29%;
        top: 63%;
        height: 86px;

        .ods_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .ods_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .datasource_box{
        width: 110px;
        overflow: hidden;

        position: absolute;
        left: 28%;
        top: 66%;
        height: 90px;
        .datasource_wrap{
          width: 100%;
          height: 100%;
          .datasource_item{
            width: 100%;
            height: 100%;
            cursor: pointer;

          }
        }
      }
      .dataput_box{
        transition: all 0.5s;
        width: 27%;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        overflow: hidden;

        left: 11%;
        top: 75%;
        .dataput_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .dataput_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
      .dataput_box1{
        transition: all 0.5s;
        overflow: hidden;

        width: 27%;
        transform: rotate(31deg) skew(-30deg) translateZ(0);
        position: absolute;
        left: 8%;
        top: 79%;
        .dataput_wrap{
          display: flex;
          justify-content: flex-start;
          align-items: center;
          animation-name: seamscss-scrolling;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          &:hover {
            // 暂停动画  主要是鼠标放上去实现暂停滚动的效果
            animation-play-state: paused;
          }
          .dataput_item{
            text-align: center;
            width: 88px;
            flex-shrink: 0;
            cursor: pointer;

            .item_name{
              font-size: 12px;
              color: #7AE1FF;
              letter-spacing: 0px;
              text-align: center;
              font-weight: 400;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
            }
          }
        }
      }
    }
  }
  @keyframes seamscss-scrolling {
    0% {
      transform: translateX(0px);
    }
    100% {
      transform: translateX(-20%);
    }
  }
</style>
<style>
  .tooltip_wrap{
    background: #081641;
    border: 1px solid #00E3E4;
    box-shadow: 0px 4px 12px 0px rgba(0,225,228,0.2);
    border-radius: 4px;
    font-size: 12px;
    color: #FFFFFF;
    line-height: 22px;
    font-weight: 400;
  }
</style>
