/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
(function () {
    'use strict';
    // 填写需要拦截接口的域名和接口名
    var domain = 'admin.xiaoe-tech.com';
    var requestUrl = '/xe.live.bff_b/manage/list/1.0.0';
    // 分享快捷分享
    function getShareBtn(requestData) {
        var code = requestData.code, data = requestData.data;
        if (code !== 0)
            return;
        //自定义样式
        var htmlStyle = document.createElement('style');
        htmlStyle.innerHTML = "\n            .script-share-btn {\n                display: flex;\n                justify-content: center;\n                align-items: center;\n                padding: 0 4px;\n                border-radius: 4px;\n                color: white;\n                background-color: rgb(240 181 103 / 70%);\n                position: absolute;\n                left: 0;\n                top: 0;\n                font-size: 12px;\n                cursor: pointer;\n                z-index: 2000;\n            }\n        ";
        document.head.appendChild(htmlStyle);
        setTimeout(function () {
            var _loop_1 = function (i) {
                var tempItem = data.live_list[i];
                var divBtnBox = "<div id=\"btn-".concat([i + data.live_list.length], "\" class=\"script-share-btn\">\u590D\u5236\u6253\u5F00</div>");
                var shareUrl = "https://".concat(tempItem.app_id, ".h5.xiaoeknow.com/v2/course/alive/").concat(tempItem.id, "?app_id=").concat(tempItem.app_id, "&alive_mode=").concat(tempItem.alive_mode, "&pro_id=&type=2");
                document.getElementsByClassName('infoImgOptionsNew')[i + data.live_list.length].insertAdjacentHTML('afterbegin', divBtnBox);
                var btnDom = document.getElementById("btn-".concat([i + data.live_list.length]));
                btnDom.addEventListener('click', function () {
                    navigator.clipboard.writeText(shareUrl);
                    btnDom.innerHTML = '复制成功';
                    open(shareUrl);
                    setTimeout(function () {
                        btnDom.innerHTML = '复制打开';
                    }, 1000);
                });
            };
            for (var i = 0; i < data.live_list.length; i++) {
                _loop_1(i);
            }
        }, 1000);
    }
    // send的发送请求时劫持函数
    function sendCallback(xhr) {
        //调用劫持函数，填入一个function的回调函数
        //回调函数监听了对xhr调用了监听load状态，并且在触发的时候再次调用一个function，进行一些数据的劫持以及修改
        xhr.addEventListener('load', function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var url = xhr.responseURL.split(domain)[1];
                switch (url) {
                    case requestUrl:
                        // console.log("劫持返回值", xhr, navigator, xhr.response);
                        getShareBtn(JSON.parse(xhr.response));
                        break;
                    default:
                        break;
                }
            }
        });
        // 请求progress过程的监听
        xhr.addEventListener('progress', function () {
            //console.log("过程监听", xhr)
        });
    }
    // 为了响应拦截，需要增加一个回调劫持修改response的值
    function openCallback() {
        var xhrOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function () {
            var xhr = this;
            if (arguments[1] == requestUrl) {
                // 由于response和responseText都有有人用，所以两个都要劫持
                var getterResponse_1 = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'response').get;
                var getterResponseText_1 = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'responseText').get;
                Object.defineProperty(xhr, 'response', {
                    get: function () {
                        var result = getterResponse_1.call(xhr);
                        //这里可以修改result
                        return result;
                    }
                });
                Object.defineProperty(xhr, 'responseText', {
                    get: function () {
                        var result = getterResponseText_1.call(xhr);
                        //这里可以修改result
                        return result;
                    }
                });
            }
            return xhrOpen.apply(xhr, arguments);
        };
    }
    // 做接口数据劫持
    var xhrCallbacks = null;
    function addXMLRequestCallback(sendCallback) {
        xhrCallbacks = sendCallback;
        // send拦截
        var oldSend = null;
        //获取xhr的send函数，并对其进行劫持
        oldSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.send = function () {
            // 调用存储的回调函数
            if (xhrCallbacks) {
                xhrCallbacks(this);
            }
            //由于我们获取了send函数的引用，并且复写了send函数，这样我们在调用原send的函数的时候，需要对其传入引用，而arguments是传入的参数
            oldSend.apply(this, arguments);
        };
    }
    // 测试尝试劫持response，暂时无视便可
    openCallback();
    // 调用函数进行劫持
    addXMLRequestCallback(sendCallback);
})();

/******/ })()
;