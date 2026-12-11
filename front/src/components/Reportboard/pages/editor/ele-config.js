import $config from '../../config'

export const panelWidth = 450
export const panelHeight = 270

export default [
  {
    title: '基础组件',
    components: [
      {
        elName: 'qk-text',
        title: '文字',
        name: '文字',
        icon: 'iconfont iconwenben',
        // 每个组件设置props来展示哪些显示哪些编辑项
        valueType: '', // 标识数据类型，用于表单组件
        defaultStyle: {
          width: panelWidth,
          height: panelHeight
        }
      },
      {
        elName: 'qk-image',
        title: '图片',
        icon: 'iconfont icontupian',
        valueType: '', // 标识数据类型，用于表单组件,
        defaultStyle: {
          width: panelWidth,
          height: panelHeight
        }
      },
      {
        elName: 'qk-rectangle-border',
        title: '矩形边框',
        icon: 'iconfont iconjuxing',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: panelHeight,
          borderColor: '#999999',
          borderStyle: 'solid',
          borderWidth: 2
        }
      },
      {
        elName: 'qk-rectangle-border',
        title: '分割线',
        icon: 'iconfont icon758bianjiqi_fengexian',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: panelHeight,
          backgroundColor: '#999999'
        }
      },

      {
        elName: 'qk-iframe',
        title: '内嵌iframe',
        icon: 'iconfont iconiframetianjia',
        valueType: '',
        defaultStyle: {
          width: $config.canvasH5Width,
          height: panelHeight,
          paddingTop: 10,
          paddingBottom: 10,
          borderColor: '#999999',
          borderStyle: 'solid',
          borderWidth: 1
        }
      },
      {
        elName: 'qk-yibiaoban',
        title: '仪表板',
        icon: 'iconfont iconshipin',
        valueType: '',
        defaultStyle: {
          width: $config.canvasH5Width,
          height: panelHeight,
          paddingTop: 10,
          paddingBottom: 10
        }
      },
      {
        elName: 'qk-svg',
        title: 'SVG',
        icon: 'iconfont bes-svgtu',
        valueType: '', // 标识数据类型，用于表单组件,
        defaultStyle: {
          width: panelWidth,
          height: panelHeight
        }
      },
      {
        elName: 'qk-titlebg',
        title: '标题背景',
        icon: 'iconfont bes-biaotibeijingtu',
        valueType: '', // 标识数据类型，用于表单组件,
        defaultStyle: {
          width: $config.canvasH5Width,
          height: 70
        }
      },
      {
        elName: 'qk-tianqitu',
        title: '天气图',
        icon: 'iconfont bes-tianqitu',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: panelHeight
        }
      },
      {
        elName: 'qk-daojishi',
        title: '倒计时图',
        icon: 'iconfont bes-daojishitu',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: panelHeight
        }
      },
      {
        elName: 'qk-clock',
        title: '时间图',
        icon: 'iconfont bes-shijiantu',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: 60
        }
      },
      {
        elName: 'qk-frameimg',
        title: '标题边框图',
        icon: 'iconfont bes-biaotibiankuangtu',
        valueType: '',
        defaultStyle: {
          width: panelWidth,
          height: 50
        }
      }
    ]
  }
]
