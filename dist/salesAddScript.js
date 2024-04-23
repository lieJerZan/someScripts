/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
var __webpack_exports__ = {};

;// CONCATENATED MODULE: ./utils/index.js
// 随机颜色
const getRandomColor = () => {
  var letters = "0123456789ABCDEF";
  var color = "#";
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

/**
 * 一个通用的模板
 * @param {Array} data 必须是一个数组对象，如： 
 * {
        name: "账号设置",
        path: "https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0"
    },
 * @param {string} html html的模板，可以自行定义
 * @param {string} style html上的所有样式
 */
const AddHtml = (obj_arr, html, style) => {
  let show_html = html,
    html_box_style = style,
    all_html = "";
  for (let i = 0; i < obj_arr.length; i++) {
    all_html += `
            <a class="label-a" style="background-color:${getRandomColor()}" href="${obj_arr[i].path}">
                ${obj_arr[i].name}
            </a>

        `;
  }
  ;
  // 如果没有html使用默认模板
  if (!show_html) {
    show_html = `
            <div class="show-div">
                <div id="show-btn" style="background-color:${getRandomColor()}">open</div>
                <div id="show-box">
                    ${all_html}
                </div>
            </div>
        `;
  }
  //自定义样式
  let html_style = document.createElement("style");
  if (!html_box_style) {
    // 设置 style 元素的 innerHTML 为你想要的 CSS 样式
    html_style.innerHTML = `
            .show-div {
                font-size: 20px;
                position: fixed;
                bottom: 16px;
                right: 16px;
                z-index: 200000;
                display: flex;
                flex-direction: column;
                align-items: center;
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
            .show-div a {
                display: inline-flex;
                justify-content: center;
                line-height: 48px;
                text-align: center;
                padding: 0 8px;
                color: white;
                min-width: 72px;
                height: 48px;
                border-radius: 12px;
                text-decoration: none;
                margin-bottom: 12px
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
  }

  // 如果没有样式自定义，使用默认模板
  if (!html_style) {}
  let html_show_status = false;
  document.head.appendChild(html_style);
  document.body.insertAdjacentHTML("afterBegin", show_html);
  // 操作开关按钮
  const btn_dom = document.getElementById("show-btn");
  const scroll_dom = document.getElementById("show-box");
  btn_dom.addEventListener("click", event => {
    html_show_status = !html_show_status;
    scroll_dom.style.display = html_show_status === true ? "flex" : "none";
    event.target.innerHTML = html_show_status === true ? "close" : "open";
  });
};

;// CONCATENATED MODULE: ./src/salesAddScript.js

let obj_arr = [{
  name: "账号设置",
  path: "https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0"
}, {
  name: "店铺中控台",
  path: `https://${__app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales`
}];
AddHtml(obj_arr, "", "");
/******/ })()
;