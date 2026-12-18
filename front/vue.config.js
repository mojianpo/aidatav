// vue.config.js
const path = require('path')
function resolve(dir) {
  return path.join(__dirname, dir)
}
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin
const HtmlWebpackSkipAssetsPlugin =
  require('html-webpack-skip-assets-plugin').HtmlWebpackSkipAssetsPlugin

module.exports = {
  publicPath: process.env.NODE_ENV === 'production' ? './' : '/',
  transpileDependencies: ['watermark-bes'],
  outputDir: './dist',
  assetsDir: 'assets',
  indexPath: 'index.html',
  productionSourceMap: false,
  devServer: {
    overlay: {
      warnings: true,
      errors: true,
    },
  },
  pluginOptions: {
    dll: {
      entry: {
        vue: ['vuedraggable', 'vue', 'vue-router'],
        plugin: ['xlsx', 'jspdf', 'dom-to-image'],
        ui: ['element-ui', 'echarts', 'vue-grid-layout', 'pinyin-match'],
      },
      output: {
        path: path.join(__dirname, './public/dll'),
        filename: '[name].dll.js',
        library: '[name]_[hash]',
      },
    },
  },
  /* script、img等标签可以无限制跨域，但是增加该属性则引用的服务需设置Access-Control-Allow-Origin，以此可以查看报错信息 */
  crossorigin: undefined,
  lintOnSave: true,
  chainWebpack: (config) => {
    config.module.rule('openui').test(/[\\/]node_modules[\\/](@openuidev|zod)[\\/].*\.[mc]?js$/)
      .type('javascript/auto').use('esbuild-loader').loader('esbuild-loader')
      .options({ target: 'es2018' })
    config.resolve.alias
      .set('@', resolve('src'))
      .set('@assets', resolve('src/assets'))
    config.plugin('html').tap((args) => {
      args[0].excludeAssets = [
        /chart/,
        (asset) => asset.attributes && asset.attributes['x-skip'],
      ]
      return args
    })
    config
      .plugin('html-webpack-skip-assets-plugin')
      .use(HtmlWebpackSkipAssetsPlugin, [])

    // config.module.rule('images').use('url-loader').loader('url-loader').tap(options => Object.assign(options,
    //   { limit: 20000 }))
  },
  configureWebpack: (config) => {
    // let pluginsPro = [new BundleAnalyzerPlugin({ analyzerPort: 8889 })]
    // if (process.env.NODE_ENV === 'production') {
    //   config.plugins = [...config.plugins, ...pluginsPro]
    // }
    // // config.plugins.push(new HtmlWebpackExludeAssetsPlugin())
    // config.devtool = 'source-map'
  },
}
