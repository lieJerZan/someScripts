(function () {
    "use strict";
    // 填写需要拦截接口的域名和接口名
    const domain = "";
    const requestUrl = "";

    // send的发送请求时劫持函数
    function sendCallback(xhr) {
        //调用劫持函数，填入一个function的回调函数
        //回调函数监听了对xhr调用了监听load状态，并且在触发的时候再次调用一个function，进行一些数据的劫持以及修改
        xhr.addEventListener("load", function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                const url = xhr.responseURL.split(domain)[1];
                switch (url) {
                    case requestUrl:
                        console.log("劫持返回值", xhr);
                        break;

                    default:
                        break;
                }
            }
        });
        // 请求progress过程的监听
        xhr.addEventListener("progress", function () {
            //console.log("过程监听", xhr)
        });
    }

    // 为了响应拦截，需要增加一个回调劫持修改response的值
    function openCallback() {
        const xhrOpen = XMLHttpRequest.prototype.open;
        XMLHttpRequest.prototype.open = function () {
            const xhr = this;
            if (arguments[1] == requestUrl) {
                // 由于response和responseText都有有人用，所以两个都要劫持
                const getterResponse = Object.getOwnPropertyDescriptor(
                    XMLHttpRequest.prototype,
                    "response"
                ).get;
                const getterResponseText = Object.getOwnPropertyDescriptor(
                    XMLHttpRequest.prototype,
                    "responseText"
                ).get;
                Object.defineProperty(xhr, "response", {
                    get: () => {
                        let result = getterResponse.call(xhr);
                        //这里可以修改result
                        console.log("接口响应拦截数据1", result);
                        return result;
                    },
                });
                Object.defineProperty(xhr, "responseText", {
                    get: () => {
                        let result = getterResponseText.call(xhr);
                        //这里可以修改result
                        result = JSON.stringify({
                            code: 0,
                            data: { live_list: [], total_count: 3000 },
                        });
                        console.log("接口响应拦截数据2", result);
                        return result;
                    },
                });
            }
            return xhrOpen.apply(xhr, arguments);
        };
    }

    
    // 做接口数据劫持
    function addXMLRequestCallback(sendCallback) {
        // send拦截
        let oldSend = null;
        // 在xhr函数下创建一个回调
        XMLHttpRequest.callbacks = sendCallback;
        //获取xhr的send函数，并对其进行劫持
        oldSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.send = function () {
            XMLHttpRequest.callbacks(this);
            //由于我们获取了send函数的引用，并且复写了send函数，这样我们在调用原send的函数的时候，需要对其传入引用，而arguments是传入的参数
            oldSend.apply(this, arguments);
        };
    }

    // 尝试劫持response
    openCallback();
    // 调用函数进行劫持
    addXMLRequestCallback(sendCallback);
})();
