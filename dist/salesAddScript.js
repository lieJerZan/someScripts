(function() {
    "use strict";
    var __webpack_exports__ = {};
    var getRandomColor = function() {
        var letters = "0123456789ABCDEF";
        var color = "#";
        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    };
    var openUrl = function(url, isOpen) {
        if (!isOpen) {
            location.href = url;
        } else {
            open(url);
        }
    };
    var AddHtml = function(_a, cb) {
        var obj_arr = _a.obj_arr, html = _a.html, style = _a.style, item_html = _a.item_html, all_item_html = _a.all_item_html;
        if (cb === void 0) {
            cb = function() {};
        }
        var show_html = html, html_box_style = style, btn_box_style = "", all_html = "";
        for (var i = 0; i < obj_arr.length; i++) {
            all_html += '\n        <div id="item-'.concat(i, '" class="label-div" style="background-color:').concat(getRandomColor(), '"">').concat(obj_arr[i].name, "\n            <div>").concat(obj_arr[i].name, "</div>\n        </div>\n\n        ");
            var color = getRandomColor();
            btn_box_style += "\n    .show-div #item-".concat(i, " div {\n        background: linear-gradient(to right, ").concat(color, ", ").concat(color, ") no-repeat left center;\n        background-size: 0 100%;\n    }\n    ");
        }
        if (all_item_html) {
            all_html = all_item_html;
        }
        if (item_html) {
            all_html += item_html;
        }
        if (!show_html) {
            show_html = '\n            <div class="show-div">\n                ctrl+enter\n                <div id="show-btn" style="background-color:'.concat(getRandomColor(), '">open</div>\n                <div id="show-box">\n                    ').concat(all_html, "\n                </div>\n            </div>\n        ");
        }
        var html_style = document.createElement("style");
        html_style.innerHTML = "\n        .show-div {\n            font-size: 20px;\n            position: fixed;\n            bottom: 66px;\n            right: 16px;\n            z-index: 200000;\n            display: flex;\n            flex-direction: column;\n            align-items: center;\n            font-size: 12px;\n        }\n        .show-div #show-btn {\n            display: flex;\n            justify-content: center;\n            align-items: center;\n            color: white;\n            font-size: 12px;\n            width: 50px;\n            height: 24px;\n            cursor: pointer;\n            margin-bottom: 12px;\n            border-radius: 8px\n        }\n        .show-div #show-box {\n            display: none;\n            flex-direction: column;\n            max-height: 500px;\n            overflow-y: overlay;\n        }\n        .show-div .label-div {\n            display: inline-flex;\n            flex-direction: column;\n            justify-content: center;\n            align-items: center;\n            padding: 6px;\n            color: white;\n            min-width: 72px;\n            min-height: 48px;\n            border-radius: 12px;\n            text-decoration: none;\n            margin-bottom: 12px;\n            cursor: pointer;\n            overflow: hidden;\n            position: relative;\n        }\n        .show-div .label-div div {\n            position: absolute;\n            top: 0;\n            left: 0;\n            right: 0;\n            bottom: 0;\n            display: inline-flex;\n            flex-direction: column;\n            justify-content: center;\n            align-items: center;\n            transition: all 1s;\n            background-size: 0% 100%;\n            background-position-x: left;\n        }\n        ".concat(btn_box_style, "\n        .show-div #show-box .label-div div:hover {\n            -webkit-animation: btnAnimation 1s infinite;\n        }\n        @-webkit-keyframes btnAnimation{\n            0%{\n              background-size: 0% 100%;\n              background-position-x: left;\n            }\n            49.9%{\n              background-size: 100% 100%;\n              background-position-x: left;\n            }\n            50%{\n              background-size: 100% 100%;\n              background-position-x: right;\n            }\n            99.9%{\n              background-size: 0% 100%;\n              background-position-x: right;\n            }\n            100%{\n              background-size: 0% 100%;\n              background-position-x: left;\n            }\n        }\n        /* 滚动条 */\n        .show-div ::-webkit-scrollbar {\n            width: 6px !important;\n            height: 6px !important;\n            background-color: rgba(0,0,0,0) !important;\n        }\n    \n        .show-div :hover::-webkit-scrollbar-thumb {\n            border-radius:3px !important;\n            background-color: #E5E5E5 !important;\n            transition: all .4s ease !important;\n            -moz-transition: all .4s ease !important;\n            -webkit-transition: all .4s ease !important;\n            -o-transition: all .4s ease !important;\n        }\n    \n        .show-div ::-webkit-scrollbar-thumb:hover {\n            border-radius: 3px !important;\n            background-color: #999999 !important;\n            transition: all .4s ease !important;\n            -moz-transition: all .4s ease !important;\n            -webkit-transition: all .4s ease !important;\n            -o-transition: all .4s ease !important;\n        }\n    ");
        html_style.innerHTML += html_box_style;
        var html_show_status = false;
        document.head.appendChild(html_style);
        document.body.insertAdjacentHTML("afterbegin", show_html);
        if (!all_item_html) {
            var btn_dom_1 = document.getElementById("show-btn");
            var scroll_dom_1 = document.getElementById("show-box");
            var handlerFun_1 = function() {
                html_show_status = !html_show_status;
                scroll_dom_1.style.display = html_show_status === true ? "flex" : "none";
                btn_dom_1.innerHTML = html_show_status === true ? "close" : "open";
            };
            document.body.addEventListener("keydown", (function(event) {
                if (event.ctrlKey && event.key === "Enter") {
                    handlerFun_1();
                }
            }));
            btn_dom_1.addEventListener("click", handlerFun_1);
        }
        setTimeout((function() {
            if (!all_item_html || item_html) {
                var _loop_1 = function(i) {
                    document.getElementById("item-".concat(i)).addEventListener("click", (function() {
                        openUrl(obj_arr[i].path, obj_arr[i].open);
                    }));
                };
                for (var i = 0; i < obj_arr.length; i++) {
                    _loop_1(i);
                }
            }
            cb();
        }), 50);
    };
    var insertCSS = function(cssStyle) {
        var style = document.createElement("style");
        var theHead = document.head || document.getElementsByTagName("head")[0];
        style.appendChild(document.createTextNode(cssStyle));
        theHead.appendChild(style);
    };
    var sendCallback = function(xhr, domain, requestUrl, cb) {
        if (domain === void 0) {
            domain = "";
        }
        if (requestUrl === void 0) {
            requestUrl = "";
        }
        if (cb === void 0) {
            cb = function() {};
        }
        xhr.addEventListener("load", (function() {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var url = xhr.responseURL.split(domain)[1];
                var routerUrl = (url === null || url === void 0 ? void 0 : url.includes("?")) ? url.split("?")[0] : url;
                switch (routerUrl) {
                  case requestUrl:
                    cb(xhr);
                    break;

                  default:
                    break;
                }
            }
        }));
        xhr.addEventListener("progress", (function() {}));
    };
    var xhrCallbacks = null;
    var addXMLRequestCallback = function(domain, requestUrl, cb) {
        if (domain === void 0) {
            domain = "";
        }
        if (requestUrl === void 0) {
            requestUrl = "";
        }
        if (cb === void 0) {
            cb = function() {};
        }
        xhrCallbacks = function(xhr) {
            sendCallback(xhr, domain, requestUrl, cb);
        };
        var oldSend = function() {};
        oldSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.send = function(body) {
            this.requestBody = body;
            if (xhrCallbacks) {
                xhrCallbacks(this);
            }
            oldSend.apply(this, arguments);
        };
    };
    var app_id = window.__app_id || window.APPID || "";
    var obj_arr = [ {
        name: "账号设置",
        path: "https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0"
    }, {
        name: "店铺中控台",
        path: "https://".concat(app_id, ".h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales"),
        open: true
    }, {
        name: "获取b端验证码",
        path: "https://ops.xiaoe-tools.com/#/log/index?deploy_env=pro&provider=volce&topicId=d91bfc08-adb6-4a71-b741-e8d2eb7dac00&query=params%3A%22content%22%20AND%20%28NOT%20target_url%3A%22xe.Ucloud.sms.record.get%22%20AND%20params%3A%2213388888888%22%29&time=now-10m,now",
        open: true
    } ];
    var input_arr = [ {
        name: "进入中控台详情",
        path: "https://".concat(app_id, ".h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=live_id")
    }, {
        name: "进入直播详情",
        path: "https://admin.xiaoe-tech.com/t/live#/detail?id=live_id&tab=basicInfo"
    } ];
    var item_html = "";
    for (var i = 0; i < input_arr.length; i++) {
        item_html += '\n    <div id="input-box-item-'.concat(i, '" class="label-div" style="background-color:').concat(getRandomColor(), '"">\n        ').concat(input_arr[i].name, '\n        <input id="input-item-').concat(i, '" class="label-input" placeholder="请输入').concat(input_arr[i].name.slice(2), 'ID" />\n    </div>\n\n    ');
    }
    var style = "\n    .label-input {\n        width: 228px;\n        margin-top: 4px;\n        height: 32px;\n        padding: 0 8px;\n        border: 1px solid #e5e5e5;\n        border-radius: 5px;\n        font-size: 14px;\n        color: #333;\n        outline: none;\n        box-sizing: border-box;\n    }\n";
    var cb = function() {
        var _loop_1 = function(i) {
            var itemDom = document.getElementById("input-item-".concat(i));
            itemDom.addEventListener("keydown", (function(e) {
                if (e.key !== "Enter") return;
                if (itemDom.value.length <= 16) {
                    alert("请输入正确的直播间ID");
                    return;
                }
                var url = input_arr[i].path.replace(/live_id/g, itemDom.value);
                open(url);
            }));
        };
        for (var i = 0; i < input_arr.length; i++) {
            _loop_1(i);
        }
    };
    var getCurrentSalesItem = function() {
        var url = window.location.href;
        if (url.includes("/live") && url.includes("id=")) {
            var liveId = url.match(/[?&]id=(l_.*?)(&|$)/)[1];
            var salesItem = {
                name: "当前中控台直播间",
                path: "https://".concat(app_id, ".h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=").concat(liveId),
                open: true
            };
            obj_arr.push(salesItem);
        }
    };
    getCurrentSalesItem();
    AddHtml({
        obj_arr: obj_arr,
        item_html: item_html,
        style: style
    }, cb);
    addXMLRequestCallback("https://captcha.xiaoeknow.com", "/api/get_sms_code", (function(xhr) {
        var arrItem = obj_arr.find((function(item) {
            return item.name === "获取b端验证码";
        }));
        arrItem.path = arrItem.path.replace(/13388888888/g, JSON.parse(xhr.requestBody).phone);
    }));
})();