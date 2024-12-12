### someScripts

只是一些个人使用来提高开发效率的油猴脚本

### 开发说明

- npm i 进行依赖安装
- src 目录添加相关的脚本 js，书写相关代码
- 执行命令 npm run build
- 使用油猴引入/dist 里的相对文件，浏览器进行调试
  如：新建油猴加脚本加多参数，// @require file://C:\Users\15212\Desktop\script\someScripts\dist\salesAddScript.js，引用 salesAddScript 脚本进行测试
- 之后就可以每次 build，再刷新页面调试了（当然可以直接复制粘贴到油猴上）

### 部署说明

- 执行命令 npm run build
- 把对应文件的全部代码复制到`油猴脚本的代码区域`
- 移除本地调试引入的/dist 目录文件

### 目录结构

```
├── dist                    // 编译产物
├── node_modules            // 项目依赖
├── src                     // 项目代码
│   ├── scripts             // 脚本代码
│   └── utils               // 工具代码
├── .gitignore
├── .prettierrc
├── package.json
├── README.md
├── tsconfig.json
├── webpack.config.js
└── babel.config.js
```
