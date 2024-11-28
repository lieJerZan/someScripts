(function() {
    var __webpack_exports__ = {};
    (function() {
        "use strict";
        var domain = "admin.xiaoe-tech.com";
        var requestUrl = "/xe.live.bff_b/manage/list/1.0.0";
        function getShareBtn(requestData) {
            var code = requestData.code, data = requestData.data;
            if (code !== 0) return;
            var htmlStyle = document.createElement("style");
            htmlStyle.innerHTML = "\n            .script-share-btn {\n                display: flex;\n                justify-content: center;\n                align-items: center;\n                padding: 0 4px;\n                border-radius: 4px;\n                color: white;\n                background-color: rgb(240 181 103 / 70%);\n                position: absolute;\n                left: 0;\n                top: 0;\n                font-size: 12px;\n                cursor: pointer;\n                z-index: 2000;\n            }\n        ";
            document.head.appendChild(htmlStyle);
            setTimeout((function() {
                var _loop_1 = function(i) {
                    var tempItem = data.live_list[i];
                    var divBtnBox = '<div id="btn-'.concat([ i + data.live_list.length ], '" class="script-share-btn">复制打开</div>');
                    var shareUrl = "https://".concat(tempItem.app_id, ".h5.xiaoeknow.com/v2/course/alive/").concat(tempItem.id, "?app_id=").concat(tempItem.app_id, "&alive_mode=").concat(tempItem.alive_mode, "&pro_id=&type=2");
                    document.getElementsByClassName("infoImgOptionsNew")[i + data.live_list.length].insertAdjacentHTML("afterbegin", divBtnBox);
                    var btnDom = document.getElementById("btn-".concat([ i + data.live_list.length ]));
                    btnDom.addEventListener("click", (function() {
                        navigator.clipboard.writeText(shareUrl);
                        btnDom.innerHTML = "复制成功";
                        open(shareUrl);
                        setTimeout((function() {
                            btnDom.innerHTML = "复制打开";
                        }), 1e3);
                    }));
                };
                for (var i = 0; i < data.live_list.length; i++) {
                    _loop_1(i);
                }
            }), 1e3);
        }
        function sendCallback(xhr) {
            xhr.addEventListener("load", (function() {
                if (xhr.readyState == 4 && xhr.status == 200) {
                    var url = xhr.responseURL.split(domain)[1];
                    switch (url) {
                      case requestUrl:
                        getShareBtn(JSON.parse(xhr.response));
                        break;

                      default:
                        break;
                    }
                }
            }));
            xhr.addEventListener("progress", (function() {}));
        }
        function openCallback() {
            var xhrOpen = XMLHttpRequest.prototype.open;
            XMLHttpRequest.prototype.open = function() {
                var xhr = this;
                if (arguments[1] == requestUrl) {
                    var getterResponse_1 = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, "response").get;
                    var getterResponseText_1 = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, "responseText").get;
                    Object.defineProperty(xhr, "response", {
                        get: function() {
                            var result = getterResponse_1.call(xhr);
                            return result;
                        }
                    });
                    Object.defineProperty(xhr, "responseText", {
                        get: function() {
                            var result = getterResponseText_1.call(xhr);
                            return result;
                        }
                    });
                }
                return xhrOpen.apply(xhr, arguments);
            };
        }
        var xhrCallbacks = null;
        function addXMLRequestCallback(sendCallback) {
            xhrCallbacks = sendCallback;
            var oldSend = null;
            oldSend = XMLHttpRequest.prototype.send;
            XMLHttpRequest.prototype.send = function() {
                if (xhrCallbacks) {
                    xhrCallbacks(this);
                }
                oldSend.apply(this, arguments);
            };
        }
        openCallback();
        addXMLRequestCallback(sendCallback);
    })();
})();