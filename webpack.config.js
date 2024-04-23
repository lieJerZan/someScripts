const fs = require('fs');
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

// 读取指定目录下的所有文件
function getFiles(dir) {
    let entryObj = {};
    fs.readdirSync(dir, { withFileTypes: true })
        .filter(file => file.isFile())
        .map(file => {
            const filePath = path.resolve(dir, file.name).split('someScripts')[1].replace(/\\/g, '/');
            const key = filePath.split('/')[filePath.split('/').length - 1].split('.')[0];
            entryObj[key] = `.${filePath.replace(/\\/g, '/')}`;
        });
    return entryObj;
}
const entryName = getFiles('./src');

module.exports = {
    entry: { ...entryName },
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js'
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader'
                },
            }
        ]
    },
    optimization: {
        minimize: false, // 设置为false来关闭代码丑化
        minimizer: [], // 清空minimizer数组，移除所有的丑化插件
    },
}