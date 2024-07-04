/******/ (function() { // webpackBootstrap
/******/ 	"use strict";
var __webpack_exports__ = {};

;// CONCATENATED MODULE: ./utils/index.ts
// 随机颜色
var getRandomColor = function () {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
};
// 打开页面跳转方法
var openUrl = function (url, isOpen) {
    if (!isOpen) {
        location.href = url;
    }
    else {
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
var AddHtml = function (_a, cb) {
    var obj_arr = _a.obj_arr, html = _a.html, style = _a.style, item_html = _a.item_html, all_item_html = _a.all_item_html;
    if (cb === void 0) { cb = function () { }; }
    var show_html = html, html_box_style = style, btn_box_style = '', all_html = '';
    // 拼接盒子的元素标签
    for (var i = 0; i < obj_arr.length; i++) {
        all_html += "\n        <div id=\"item-".concat(i, "\" class=\"label-div\" style=\"background-color:").concat(getRandomColor(), "\"\">").concat(obj_arr[i].name, "\n            <div>").concat(obj_arr[i].name, "</div>\n        </div>\n\n        ");
        var color = getRandomColor();
        btn_box_style += "\n    .show-div #item-".concat(i, " div {\n        background: linear-gradient(to right, ").concat(color, ", ").concat(color, ") no-repeat left center;\n        background-size: 0 100%;\n    }\n    ");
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
        show_html = "\n            <div class=\"show-div\">\n                ctrl+enter\n                <div id=\"show-btn\" style=\"background-color:".concat(getRandomColor(), "\">open</div>\n                <div id=\"show-box\">\n                    ").concat(all_html, "\n                </div>\n            </div>\n        ");
    }
    //自定义样式
    var html_style = document.createElement('style');
    // 设置 style 元素的 innerHTML 为你想要的 CSS 样式
    html_style.innerHTML = "\n        .show-div {\n            font-size: 20px;\n            position: fixed;\n            bottom: 66px;\n            right: 16px;\n            z-index: 200000;\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            font-size: 12px;\n        }\n        .show-div #show-btn {\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            color: white;\n            font-size: 12px;\n            width: 50px;\n            height: 24px;\n            cursor: pointer;\n            margin-bottom: 12px;\n            border-radius: 8px\n        }\n        .show-div #show-box {\n            display: none;\n            flex-direction: column;\n            max-height: 500px;\n            overflow-y: overlay;\n        }\n        .show-div .label-div {\n            display: inline-flex;\n            flex-direction: column;\n            justify-content: center;\n            align-items: center;\n            padding: 6px;\n            color: white;\n            min-width: 72px;\n            min-height: 48px;\n            border-radius: 12px;\n            text-decoration: none;\n            margin-bottom: 12px;\n            cursor: pointer;\n            overflow: hidden;\n            position: relative;\n        }\n        .show-div .label-div div {\n            position: absolute;\n            top: 0;\n            left: 0;\n            right: 0;\n            bottom: 0;\n            display: inline-flex;\n            flex-direction: column;\n            justify-content: center;\n            align-items: center;\n            transition: all 1s;\n            background-size: 0% 100%;\n            background-position-x: left;\n        }\n        ".concat(btn_box_style, "\n        .show-div #show-box .label-div div:hover {\n            -webkit-animation: btnAnimation 1s infinite;\n        }\n        @-webkit-keyframes btnAnimation{\n            0%{\n              background-size: 0% 100%;\n              background-position-x: left;\n            }\n            49.9%{\n              background-size: 100% 100%;\n              background-position-x: left;\n            }\n            50%{\n              background-size: 100% 100%;\n              background-position-x: right;\n            }\n            99.9%{\n              background-size: 0% 100%;\n              background-position-x: right;\n            }\n            100%{\n              background-size: 0% 100%;\n              background-position-x: left;\n            }\n        }\n        /* \u6EDA\u52A8\u6761 */\n        .show-div ::-webkit-scrollbar {\n            width: 6px !important;\n            height: 6px !important;\n            background-color: rgba(0,0,0,0) !important;\n        }\n    \n        .show-div :hover::-webkit-scrollbar-thumb {\n            border-radius:3px !important;\n            background-color: #E5E5E5 !important;\n            transition: all .4s ease !important;\n            -moz-transition: all .4s ease !important;\n            -webkit-transition: all .4s ease !important;\n            -o-transition: all .4s ease !important;\n        }\n    \n        .show-div ::-webkit-scrollbar-thumb:hover {\n            border-radius: 3px !important;\n            background-color: #999999 !important;\n            transition: all .4s ease !important;\n            -moz-transition: all .4s ease !important;\n            -webkit-transition: all .4s ease !important;\n            -o-transition: all .4s ease !important;\n        }\n    ");
    html_style.innerHTML += html_box_style;
    var html_show_status = false;
    document.head.appendChild(html_style);
    document.body.insertAdjacentHTML('afterbegin', show_html);
    // 操作开关按钮
    if (!all_item_html) {
        var btn_dom_1 = document.getElementById('show-btn');
        var scroll_dom_1 = document.getElementById('show-box');
        var handlerFun_1 = function () {
            html_show_status = !html_show_status;
            scroll_dom_1.style.display = html_show_status === true ? 'flex' : 'none';
            btn_dom_1.innerHTML = html_show_status === true ? 'close' : 'open';
        };
        document.body.addEventListener('keydown', function (event) {
            // 按下ctrl和enter打开弹窗
            if (event.ctrlKey && event.key === 'Enter') {
                handlerFun_1();
            }
        });
        btn_dom_1.addEventListener('click', handlerFun_1);
    }
    // 异步调用回调，处理每一项的时间
    setTimeout(function () {
        // 如果使用了默认模板或者只是添加额外模板，只有默认的点击时间
        if (!all_item_html || item_html) {
            var _loop_1 = function (i) {
                document.getElementById("item-".concat(i)).addEventListener('click', function () {
                    openUrl(obj_arr[i].path, obj_arr[i].open);
                });
            };
            for (var i = 0; i < obj_arr.length; i++) {
                _loop_1(i);
            }
        }
        cb();
    }, 50);
};
/**
 * 进行样式覆盖的方法
 * @param {string} cssStyle 传入的是一整个样式的字符串
 * 如："#show-box{ width:200px; height:200px; background:yellow; border:solid 2px black }"
 */
var insertCSS = function (cssStyle) {
    var style = document.createElement('style');
    var theHead = document.head || document.getElementsByTagName('head')[0];
    // 挂载样式
    style.appendChild(document.createTextNode(cssStyle));
    theHead.appendChild(style);
};


;// CONCATENATED MODULE: ./src/salesAddScript.ts

var app_id = window.__app_id || window.APPID || '';
// 标签类
var obj_arr = [
    {
        name: '账号设置',
        path: 'https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0'
    },
    {
        name: '店铺中控台',
        path: "https://".concat(app_id, ".h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales"),
        open: true
    },
    {
        name: 'cls登录',
        path: "https://log.xiaoe-tools.com/",
        open: true
    },
    {
        name: '获取b端验证码',
        path: "https://console.cloud.tencent.com/cls/search?hideLeftNav=true&hideTopNav=true&hideHeader=true&grammarVersion=lucene&region=ap-shanghai&topic_id=01e5e28b-8893-4b10-a68d-5fed22ecbd4e&queryBase64=cGFyYW1zOiJjb250ZW50IiBBTkQgKE5PVCB0YXJnZXRfdXJsOiJ4ZS5VY2xvdWQuc21zLnJlY29yZC5nZXQiIEFORCBwYXJhbXM6IjEzMzk5OTk5OTk5Iik&time=now-d,now",
        open: true
    }
];
// 输入类
var input_arr = [
    {
        name: '进入中控台详情',
        path: "https://".concat(app_id, ".h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=live_id")
    },
    {
        name: '进入直播详情',
        path: 'https://admin.xiaoe-tech.com/t/live#/detail?id=live_id&tab=basicInfo'
    }
];
// 新增的输入类标签
var item_html = '';
for (var i = 0; i < input_arr.length; i++) {
    item_html += "\n    <div id=\"input-box-item-".concat(i, "\" class=\"label-div\" style=\"background-color:").concat(getRandomColor(), "\"\">\n        ").concat(input_arr[i].name, "\n        <input id=\"input-item-").concat(i, "\" class=\"label-input\" placeholder=\"\u8BF7\u8F93\u5165").concat(input_arr[i].name.slice(2), "ID\" />\n    </div>\n\n    ");
}
// 样式
var style = "\n    .label-input {\n        width: 228px;\n        margin-top: 4px;\n        height: 32px;\n        padding: 0 8px;\n        border: 1px solid #e5e5e5;\n        border-radius: 5px;\n        font-size: 14px;\n        color: #333;\n        outline: none;\n        box-sizing: border-box;\n    }\n";
// 回调函数
var cb = function () {
    var _loop_1 = function (i) {
        var itemDom = document.getElementById("input-item-".concat(i));
        itemDom.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter')
                return;
            if (itemDom.value.length <= 16) {
                alert('请输入正确的直播间ID');
                return;
            }
            var url = input_arr[i].path.replace(/live_id/g, itemDom.value);
            open(url);
        });
    };
    for (var i = 0; i < input_arr.length; i++) {
        _loop_1(i);
    }
};
AddHtml({ obj_arr: obj_arr, item_html: item_html, style: style }, cb);

/******/ })()
;