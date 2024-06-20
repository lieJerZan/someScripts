/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
var __webpack_exports__ = {};

;// CONCATENATED MODULE: ./utils/index.js
// 随机颜色
const getRandomColor = () => {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

// 打开页面跳转方法
const openUrl = (url, isOpen) => {
  if (!isOpen) {
    location.href = url;
  } else {
    open(url);
  }
};

/**
 * 一个通用的模板
 * @param {Array} obj_arr 必须是一个数组对象，如： 
 * {
        name: "账号设置",
        path: "https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0",
        open: false
    },
 * @param {string} html 大盒子html的模板，可以自行定义
 * @param {string} style 所有html上的所有样式
 * @param {string} item_html 滚动盒子里面的可添加额外的标签
 * @param {string} all_item_html 滚动盒子里面的所有标签
 * @param {function} cb 回调函数
 */
const AddHtml = ({
  obj_arr,
  html,
  style,
  item_html,
  all_item_html
}, cb = () => {}) => {
  let show_html = html,
    html_box_style = style,
    all_html = '';
  // 拼接盒子的元素标签
  for (let i = 0; i < obj_arr.length; i++) {
    all_html += `
        <div id="item-${i}" class="label-div" style="background-color:${getRandomColor()}"">
            ${obj_arr[i].name}
        </div>

        `;
  }
  // 完全使用自定义
  if (all_item_html) {
    all_html = all_item_html;
  }
  // 拼接额外自定义标签
  if (item_html) {
    all_html += item_html;
  }
  // 如果没有html使用默认模板
  if (!show_html) {
    show_html = `
            <div class="show-div">
                ctrl+enter
                <div id="show-btn" style="background-color:${getRandomColor()}">open</div>
                <div id="show-box">
                    ${all_html}
                </div>
            </div>
        `;
  }
  //自定义样式
  let html_style = document.createElement('style');
  // 设置 style 元素的 innerHTML 为你想要的 CSS 样式
  html_style.innerHTML = `
        .show-div {
            font-size: 20px;
            position: fixed;
            bottom: 66px;
            right: 16px;
            z-index: 200000;
            display: flex;
            flex-direction: column;
            align-items: center;
            font-size: 12px;
        }
        .show-div #show-btn {
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            font-size: 12px;
            width: 50px;
            height: 24px;
            cursor: pointer;
            margin-bottom: 12px;
            border-radius: 8px
        }
        .show-div #show-box {
            display: none;
            flex-direction: column;
            max-height: 500px;
            overflow-y: overlay;
        }
        .show-div .label-div {
            display: inline-flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 6px;
            color: white;
            min-width: 72px;
            min-height: 48px;
            border-radius: 12px;
            text-decoration: none;
            margin-bottom: 12px;
            cursor: pointer;
        }
        /* 滚动条 */
        .show-div ::-webkit-scrollbar {
            width: 6px !important;
            height: 6px !important;
            background-color: rgba(0,0,0,0) !important;
        }
    
        .show-div :hover::-webkit-scrollbar-thumb {
            border-radius:3px !important;
            background-color: #E5E5E5 !important;
            transition: all .4s ease !important;
            -moz-transition: all .4s ease !important;
            -webkit-transition: all .4s ease !important;
            -o-transition: all .4s ease !important;
        }
    
        .show-div ::-webkit-scrollbar-thumb:hover {
            border-radius: 3px !important;
            background-color: #999999 !important;
            transition: all .4s ease !important;
            -moz-transition: all .4s ease !important;
            -webkit-transition: all .4s ease !important;
            -o-transition: all .4s ease !important;
        }
    `;
  html_style.innerHTML += html_box_style;
  let html_show_status = false;
  document.head.appendChild(html_style);
  document.body.insertAdjacentHTML('afterBegin', show_html);
  // 操作开关按钮
  if (!all_item_html) {
    const btn_dom = document.getElementById('show-btn');
    const scroll_dom = document.getElementById('show-box');
    const handlerFun = () => {
      html_show_status = !html_show_status;
      scroll_dom.style.display = html_show_status === true ? 'flex' : 'none';
      btn_dom.innerHTML = html_show_status === true ? 'close' : 'open';
    };
    document.body.addEventListener('keydown', event => {
      // 按下ctrl和enter打开弹窗
      if (event.ctrlKey && event.key === 'Enter') {
        handlerFun();
      }
    });
    btn_dom.addEventListener('click', handlerFun);
  }
  // 异步调用回调，处理每一项的时间
  setTimeout(() => {
    // 如果使用了默认模板或者只是添加额外模板，只有默认的点击时间
    if (!all_item_html || item_html) {
      for (let i = 0; i < obj_arr.length; i++) {
        document.getElementById(`item-${i}`).addEventListener('click', () => {
          openUrl(obj_arr[i].path, obj_arr[i].open);
        });
      }
    }
    cb();
  }, 50);
};

;// CONCATENATED MODULE: ./src/salesAddScript.js

const app_id = window.__app_id || window.APPID;

// 标签类
let obj_arr = [{
  name: '账号设置',
  path: 'https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0'
}, {
  name: '店铺中控台',
  path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales`,
  open: true
}, {
  name: 'cls登录',
  path: `https://log.xiaoe-tools.com/`,
  open: true
}, {
  name: '获取b端验证码',
  path: `https://console.cloud.tencent.com/cls/search?hideLeftNav=true&hideTopNav=true&hideHeader=true&grammarVersion=lucene&region=ap-shanghai&topic_id=01e5e28b-8893-4b10-a68d-5fed22ecbd4e&queryBase64=cGFyYW1zOiJjb250ZW50IiBBTkQgKE5PVCB0YXJnZXRfdXJsOiJ4ZS5VY2xvdWQuc21zLnJlY29yZC5nZXQiIEFORCBwYXJhbXM6IjEzMzk5OTk5OTk5Iik&time=now-d,now`,
  open: true
}];
// 输入类
let input_arr = [{
  name: '进入中控台详情',
  path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=live_id`
}, {
  name: '进入直播详情',
  path: 'https://admin.xiaoe-tech.com/t/live#/detail?id=live_id&tab=basicInfo'
}];

// 新增的输入类标签
let item_html = '';
for (let i = 0; i < input_arr.length; i++) {
  item_html += `
    <div id="input-box-item-${i}" class="label-div" style="background-color:${getRandomColor()}"">
        ${input_arr[i].name}
        <input id="input-item-${i}" class="label-input" placeholder="请输入${input_arr[i].name.slice(2)}ID" />
    </div>

    `;
}
// 样式
let style = `
    .label-input {
        width: 228px;
        margin-top: 4px;
        height: 32px;
        padding: 0 8px;
        border: 1px solid #e5e5e5;
        border-radius: 5px;
        font-size: 14px;
        color: #333;
        outline: none;
        box-sizing: border-box;
    }
`;

// 回调函数
const cb = function () {
  for (let i = 0; i < input_arr.length; i++) {
    const itemDom = document.getElementById(`input-item-${i}`);
    itemDom.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      if (itemDom.value.length <= 16) {
        alert('请输入正确的直播间ID');
        return;
      }
      const url = input_arr[i].path.replace(/live_id/g, itemDom.value);
      open(url);
    });
  }
};
AddHtml({
  obj_arr,
  item_html,
  style
}, cb);
/******/ })()
;