### someScripts

只是一些个人使用来提高开发效率的油猴脚本

### 使用说明

- npm i 进行依赖安装
- src 目录添加相关的脚本 js，书写相关代码
- 执行命令 npm run build
- 使用油猴引入/dist 里的相对文件，浏览器进行调试

### 目录结构

```
├── dist                    // 编译产物
├── node_modules            // 项目依赖
├── src                     // 项目代码
├── utils                   // 通用工具代码
│   └── index.js
├── .gitignore
├── .prettierrc
├── package.json
├── README.md
├── tsconfig.json
├── webpack.config.js
└── babel.config.js
```
