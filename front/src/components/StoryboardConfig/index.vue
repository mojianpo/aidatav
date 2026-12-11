<template>
  <el-popover ref="popover"
              placement="bottom"
              width="300"
              trigger="click">
    <div class="dashboard-panel">
      <h2>{{title}}</h2>
      <div class="bg">
         <p>{{$t('dashboardconfig.unifyStyle')}}</p>
        <el-switch
        size="mini"
                  v-model="unifyStyle"
                  @change="videoConfigChanged">
          </el-switch>
        <p>{{$t('dashboardconfig.bgColor')}}</p>
         <el-color-picker v-model="bgColor"
                           @change="videoConfigChanged"
                           show-alpha
                           size="mini"
                           :disabled="!unifyStyle"
                           v-focus />
         <p>{{$t('dashboardconfig.bg')}}</p>
         <el-select v-model="bg"
                           size="mini"
                           :allow-create="true"
                           :filterable="true"
                           :clearable="true"
                           :disabled="!unifyStyle"
                           @change="videoConfigChanged">
                  <el-option v-for="(option,index) in bgs"
                             :key="index"
                             :label="option"
                             :value="option">
                  </el-option>
                </el-select>
        <p>{{$t('dashboardconfig.bgVideoUrl')}}</p>
        <el-select
                           v-model="bgVideoUrl"
                           size="mini"
                           :allow-create="true"
                           :filterable="true"
                           :clearable="true"
                           :disabled="!unifyStyle"
                           @change="videoConfigChanged">
                  <el-option v-for="(option,index) in bgurls"
                             :key="index"
                             :label="option"
                             :value="option">
                  </el-option>
          </el-select>
        <p>{{$t('dashboardconfig.videoUrl')}}</p>
        <el-select
                           v-model="videoUrl"
                           size="mini"
                           :allow-create="true"
                           :filterable="true"
                           :clearable="true"
                           :disabled="!unifyStyle"
                           @change="videoConfigChanged">
                  <el-option v-for="(option,index) in urls"
                             :key="index"
                             :label="option"
                             :value="option">
                  </el-option>
          </el-select>
      </div>
      <div class="dashboard-panel-inner">
      </div>
    </div>

    <span slot="reference"
          style="align-self: center;">
      <el-button class="btn iconfont bes-peizhi"></el-button>
    </span>

  </el-popover>
</template>

<script>

export default {
  name: 'dashboard',
  props: {
    jsfragment: {
      type: String,
      default: function () {
        return '{}'
      }
    },
    title: {
      type: String,
      default: function () {
        return ''
      }
    }
  },
  data () {
    return {
      videoUrl: '',
      bgColor: '',
      bgVideoUrl: '',
      bg: '',
      unifyStyle: false,
      curJsfragment: {
        bg: '',
        unifyStyle: false,
        config: {
          videoUrl: '',
          bgColor: '',
          bgVideoUrl: ''
        }
      },
      urls: [''],
      bgurls: [''],
      bgs: ['', 'bg.png', 'bg0.png', 'bg1.png', 'bg2.png', 'bg3.png', 'bg4.png', 'bg5.png', 'bg6.png', 'bg7.png', 'bg8.png', 'bg9.png', 'bg10.png', 'bg11.jpg', 'bg12.jpg', 'bg13.png', 'bg14.jpg', 'bg15.png', 'bg16.png']
    }
  },
  watch: {
    jsfragment: {
      handler (val, oldVal) {
        this.initChanged()
      },
      immediate: true,
      deep: true
    }
  },
  created () {
  },
  computed: {
  },
  mounted () {},
  beforeDestroy () {},
  methods: {
    initChanged () {
      if (this.curJsfragment === this.jsfragment) {
        return
      }
      if (this.jsfragment) {
        try {
          this.curJsfragment = JSON.parse(this.jsfragment)
        } catch (e) {}
      }
      if (!this.curJsfragment) {
        this.curJsfragment = {
          bg: '',
          unifyStyle: false,
          config: {
            videoUrl: '',
            bgColor: '',
            bgVideoUrl: ''
          }
        }
      }
      if (!this.curJsfragment.config) {
        this.curJsfragment.config = {
          videoUrl: '',
          bgColor: '',
          bgVideoUrl: '' }
      }
      this.bg = this.curJsfragment.bg || ''
      this.videoUrl = this.curJsfragment.config.videoUrl || ''
      this.bgColor = this.curJsfragment.config.bgColor || ''
      this.bgVideoUrl = this.curJsfragment.config.bgVideoUrl || ''
      this.unifyStyle = this.curJsfragment.unifyStyle || false
    },
    videoConfigChanged () {
      this.curJsfragment.config.videoUrl = this.videoUrl
      this.curJsfragment.config.bgColor = this.bgColor
      this.curJsfragment.config.bgVideoUrl = this.bgVideoUrl
      this.curJsfragment.bg = this.bg
      this.curJsfragment.unifyStyle = this.unifyStyle
      this.$emit('videoConfigChangedEvent', this.curJsfragment)
    }
  }
}
</script>

<style lang="scss" scoped>
.dashboard-chart {
  width: 20px;
  height: 20px;
  vertical-align: middle;
  fill: currentColor;
  overflow: hidden;
  color: #4B6EEF;
  cursor: pointer;
  padding: 0 !important;
}
.dashboard-panel {
  margin: 0;
  padding: 0;
  display: block;
  font-size: 12px;
  h2 {
    font-size: 14px!important;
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
.bg{
  margin: 5px 5px;
}
.btn {
  height: 32px;
  font-size: 14px;
}
</style>
