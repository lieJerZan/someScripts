(function() {
    "use strict";
    var requestMethod = function(url, params, method, headers) {
        if (url === void 0) {
            url = "";
        }
        if (params === void 0) {
            params = {};
        }
        if (method === void 0) {
            method = "POST";
        }
        if (headers === void 0) {
            headers = {
                "Content-Type": "application/json"
            };
        }
        return new Promise((function(resolve, reject) {
            fetch(url, {
                method: method,
                headers: headers,
                body: params
            }).then((function(response) {
                return response.json();
            })).then((function(data) {
                resolve(data);
                console.error("POST 请求成功:", data);
            })).catch((function(error) {
                reject(error);
                console.error("POST 请求失败:", error);
            }));
        }));
    };
    var gmRequestMethod = function(url, params, method, headers) {
        if (url === void 0) {
            url = "";
        }
        if (params === void 0) {
            params = {};
        }
        if (method === void 0) {
            method = "POST";
        }
        if (headers === void 0) {
            headers = {
                "Content-Type": "application/json"
            };
        }
        return new Promise((function(resolve, reject) {
            try {
                GM_xmlhttpRequest({
                    url: url,
                    method: method,
                    data: JSON.stringify(params),
                    headers: headers,
                    onload: function(xhr) {
                        resolve(xhr);
                    }
                });
            } catch (err) {
                reject(err);
            }
        }));
    };
    var addToastStyles = function() {
        var style = document.createElement("style");
        style.innerHTML = "\n    .gm-toast {\n      position: fixed;\n      top: 10vh;\n      left: 50%;\n      transform: translateX(-50%);\n      background-color: rgba(0, 0, 0, 0.7);\n      color: white;\n      padding: 10px 20px;\n      border-radius: 5px;\n      font-size: 14px;\n      box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.3);\n      z-index: 9999;\n      opacity: 0;\n      transition: opacity 0.3s ease, transform 0.3s ease;\n    }\n    .gm-toast.show {\n      opacity: 1;\n      transform: translate(-50%, 0);\n    }\n  ";
        document.head.appendChild(style);
    };
    var showToast = function(message, duration) {
        if (duration === void 0) {
            duration = 3e3;
        }
        var toast = document.createElement("div");
        toast.className = "gm-toast";
        toast.textContent = message;
        document.body.appendChild(toast);
        window.getComputedStyle(toast).opacity;
        toast.classList.add("show");
        setTimeout((function() {
            toast.classList.remove("show");
            setTimeout((function() {
                toast.remove();
            }), 300);
        }), duration);
    };
    addToastStyles();
    var toast = showToast;
    var formData = new FormData;
    formData.append("alive_id", "l_6247b040e4b01c509a9da217");
    formData.append("search", "羽仔");
    formData.append("page", "1");
    requestMethod("https://admin.xiaoe-tech.com/alive_b/get_all_guest_list", formData, "POST", {}).then((function(res) {
        console.error("jer=============", res);
        toast("添加成功");
    }));
})();