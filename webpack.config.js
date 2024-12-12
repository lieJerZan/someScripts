const fs = require('fs');
const path = require('path');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const use_analyzer = (process.env.USE_ANALYZER || '').trim(); // 是否使用包分析

// 读取指定目录下的所有文件
function getFiles(dir) {
  let entryObj = {};
  fs.readdirSync(dir, { withFileTypes: true })
    .filter((file) => file.isFile())
    .map((file) => {
      const filePath = path.resolve(dir, file.name).split('someScripts')[1].replace(/\\/g, '/');
      // 过滤掉非script目录下的文件
      if (filePath.includes('script/')) {
        const key = filePath.split('/')[filePath.split('/').length - 1].split('.')[0];
        entryObj[key] = `.${filePath.replace(/\\/g, '/')}`;
      }
    });
  return entryObj;
}
const entryName = getFiles('./src');

const plugins = [new CleanWebpackPlugin()];
// 包分析插件
if (use_analyzer === 'true') {
  const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
  plugins.push(
    new BundleAnalyzerPlugin({
      analyzerPort: 3121
    })
  );
}
module.exports = {
  mode: 'none', // 使用 "none" 模式，确保代码不被压缩
  entry: { ...entryName },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: '[name].js'
  },
  plugins,
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'ts-loader',
        options: {
          configFile: path.resolve(__dirname, 'tsconfig.json') // 指定配置文件路径
        },
        exclude: /node_modules/
      },
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            comments: false // 禁用 Babel 注释生成
          }
        }
      }
    ]
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  optimization: {
    usedExports: true, // 启用 Tree-shaking
    minimize: true, // 设置为false来关闭代码丑化
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: false, // 禁用压缩
          mangle: false, // 禁用变量混淆
          format: {
            beautify: true, // 保持代码格式化
            comments: false // 删除所有注释
          }
        },
        extractComments: false // 防止提取注释到单独的文件
      })
    ] // 清空minimizer数组，移除所有的丑化插件
  }
};
