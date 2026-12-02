const path = require('path')

module.exports = {
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'index.html'
    }
  },
  runtimeCompiler: true,
  assetsDir: 'static',
  lintOnSave: 'warning',
  configureWebpack: {
    resolve: {
      alias: {
        styles: path.resolve(__dirname, 'src/assets/styles'),
        common: path.resolve(__dirname, 'src/common')
      }
    }
  },
  devServer: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        pathRewrite: { '^/api': '/static/mock' }
      }
    }
  }
}
