// send的发送请求时劫持函数
const sendCallback = (xhr: XMLHttpRequestWithBody, domain: string = '', requestUrl: string = '', cb: (xhr: XMLHttpRequestWithBody) => void = () => {}): void => {
  //调用劫持函数，填入一个function的回调函数
  //回调函数监听了对xhr调用了监听load状态，并且在触发的时候再次调用一个function，进行一些数据的劫持以及修改
  xhr.addEventListener('load', function () {
    if (xhr.readyState == 4 && xhr.status == 200) {
      const url = xhr.responseURL.split(domain)[1];
      const routerUrl = url?.includes('?') ? url.split('?')[0] : url;
      switch (routerUrl) {
        case requestUrl:
          cb(xhr);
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
};

// 做接口数据劫持
let xhrCallbacks: ((xhr: XMLHttpRequestWithBody) => void) | null = null;
const addXMLRequestCallback = (domain: string = '', requestUrl: string = '', cb: (xhr: XMLHttpRequestWithBody) => void = () => {}) => {
  xhrCallbacks = (xhr: XMLHttpRequestWithBody) => {
    sendCallback(xhr, domain, requestUrl, cb);
  };
  // send拦截
  let oldSend = (): void => {};
  //获取xhr的send函数，并对其进行劫持
  oldSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (body) {
    // 把请求参数劫持并赋值到xhr原型上
    this.requestBody = body;
    // 调用存储的回调函数
    if (xhrCallbacks) {
      xhrCallbacks(this);
    }
    //由于我们获取了send函数的引用，并且复写了send函数，这样我们在调用原send的函数的时候，需要对其传入引用，而arguments是传入的参数
    oldSend.apply(this, arguments);
  };
};

export { addXMLRequestCallback };
