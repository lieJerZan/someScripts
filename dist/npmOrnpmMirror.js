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

;// CONCATENATED MODULE: ./src/npmOrnpmMirror.js

// 标签类
let obj_arr = [{
  name: 'xiaoe_mp_npm(npm)',
  path: 'https://www.npmjs.com/package/xiaoe_mp_npm'
}, {
  name: 'xiaoe_mp_npm(cnpm)',
  path: 'https://www.npmmirror.com/package/xiaoe_mp_npm'
}, {
  name: 'live_mp_mkt(npm)',
  path: 'https://www.npmjs.com/package/live_mp_mkt'
}, {
  name: 'live_mp_mkt(cnpm)',
  path: 'https://www.npmmirror.com/package/live_mp_mkt'
}, {
  name: 'live-mp-comp(npm)',
  path: 'https://www.npmjs.com/package/live-mp-comp'
}, {
  name: 'live-mp-comp(cnpm)',
  path: 'https://www.npmmirror.com/package/live-mp-comp'
}, {
  name: 'mp-plugins-lead-group(npm)',
  path: 'https://www.npmjs.com/package/mp-plugins-lead-group'
}, {
  name: 'mp-plugins-lead-group(cnpm)',
  path: 'https://www.npmmirror.com/package/mp-plugins-lead-group'
}, {
  name: 'mp-plugins-info-collection(npm)',
  path: 'https://www.npmjs.com/package/mp-plugins-info-collection'
}, {
  name: 'mp-plugins-info-collection(cnpm)',
  path: 'https://www.npmmirror.com/package/mp-plugins-info-collection'
}];
AddHtml({
  obj_arr
});
/******/ })()
;