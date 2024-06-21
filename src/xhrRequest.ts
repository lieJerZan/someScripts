// 请求相应数据扩展
interface requestDataType {
  code: number;
  data: {
    // 由于接口内置数据不同
    [key: string]: any;
  };
  [key: string]: any;
}

// 定义 sendCallback 类型
type SendCallback = (xhr: XMLHttpRequest) => void;

(function (): void {
  'use strict';
  // 填写需要拦截接口的域名和接口名
  const domain: string = 'admin.xiaoe-tech.com';
  const requestUrl: string = '/xe.live.bff_b/manage/list/1.0.0';

  // 分享快捷分享
  function getShareBtn(requestData: requestDataType) {
    const { code, data } = requestData;
    if (code !== 0) return;
    //自定义样式
    let htmlStyle: HTMLStyleElement = document.createElement('style');
    htmlStyle.innerHTML = `
            .script-share-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 0 4px;
                border-radius: 4px;
                color: white;
                background-color: rgb(240 181 103 / 70%);
                position: absolute;
                left: 0;
                top: 0;
                font-size: 12px;
                cursor: pointer;
                z-index: 2000;
            }
        `;
    document.head.appendChild(htmlStyle);
    setTimeout((): void => {
      for (let i = 0; i < data.live_list.length; i++) {
        const tempItem = data.live_list[i];
        let divBtnBox = `<div id="btn-${[i + data.live_list.length]}" class="script-share-btn">复制打开</div>`;
        const shareUrl = `https://${tempItem.app_id}.h5.xiaoeknow.com/v2/course/alive/${tempItem.id}?app_id=${tempItem.app_id}&alive_mode=${tempItem.alive_mode}&pro_id=&type=2`;
        document.getElementsByClassName('infoImgOptionsNew')[i + data.live_list.length].insertAdjacentHTML('afterbegin', divBtnBox);
        const btnDom = document.getElementById(`btn-${[i + data.live_list.length]}`);
        btnDom.addEventListener('click', () => {
          navigator.clipboard.writeText(shareUrl);
          btnDom.innerHTML = '复制成功';
          open(shareUrl);
          setTimeout(() => {
            btnDom.innerHTML = '复制打开';
          }, 1000);
        });
      }
    }, 1000);
  }

  // send的发送请求时劫持函数
  function sendCallback(xhr: XMLHttpRequest): void {
    //调用劫持函数，填入一个function的回调函数
    //回调函数监听了对xhr调用了监听load状态，并且在触发的时候再次调用一个function，进行一些数据的劫持以及修改
    xhr.addEventListener('load', function () {
      if (xhr.readyState == 4 && xhr.status == 200) {
        const url = xhr.responseURL.split(domain)[1];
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
  function openCallback(): void {
    const xhrOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function () {
      const xhr = this;
      if (arguments[1] == requestUrl) {
        // 由于response和responseText都有有人用，所以两个都要劫持
        const getterResponse = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'response').get;
        const getterResponseText = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, 'responseText').get;
        Object.defineProperty(xhr, 'response', {
          get: () => {
            let result = getterResponse.call(xhr);
            //这里可以修改result
            return result;
          }
        });
        Object.defineProperty(xhr, 'responseText', {
          get: () => {
            let result = getterResponseText.call(xhr);
            //这里可以修改result
            return result;
          }
        });
      }
      return xhrOpen.apply(xhr, arguments);
    };
  }

  // 做接口数据劫持
  let xhrCallbacks: ((xhr: XMLHttpRequest) => void) | null = null;
  function addXMLRequestCallback(sendCallback: SendCallback) {
    xhrCallbacks = sendCallback;
    // send拦截
    let oldSend: () => void | null = null;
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
