// ==UserScript==
// @name         b端复制打开某个直播链接
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  可以直接获取复制打开链接
// @author       You
// @match        https://admin.xiaoe-tech.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=xiaoe-tech.com
// @grant        none
// ==/UserScript==

import { addXMLRequestCallback } from '../utils/sendInterception';

// 分享快捷分享
function getShareBtn(data: any, isDetail: boolean): void {
  //自定义样式
  let htmlStyle: HTMLStyleElement = document.createElement('style');
  htmlStyle.innerHTML = `
            .script-share-btn {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 22px;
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
            .open-btn {
                top: 24px;
            }
        `;
  document.head.appendChild(htmlStyle);
  setTimeout((): void => {
    const handlerFunc = (data: any, index: number, name: string) => {
      let copyBtnBox = `<div id="copy-btn-${index}" class="script-share-btn">H5复制链接</div>`;
      let openBtnBox = `<div id="open-btn-${index}" class="script-share-btn open-btn">H5打开链接</div>`;
      const shareUrl = `https://${data.app_id}.h5.xiaoeknow.com/v2/course/alive/${data.id}?app_id=${data.app_id}&alive_mode=${data.alive_mode}&pro_id=&type=2`;
      const parentDom = document.getElementsByClassName(name)[index] as HTMLElement;
      parentDom.style.position = 'relative';
      parentDom.insertAdjacentHTML('afterbegin', copyBtnBox);
      parentDom.insertAdjacentHTML('afterbegin', openBtnBox);
      const copyBtnDom = document.getElementById(`copy-btn-${index}`);
      const openBtnDom = document.getElementById(`open-btn-${index}`);
      copyBtnDom.addEventListener('click', () => {
        navigator.clipboard.writeText(shareUrl);
        copyBtnDom.innerHTML = 'H5复制成功';
        setTimeout(() => {
          copyBtnDom.innerHTML = 'H5复制链接';
        }, 1000);
      });
      openBtnDom.addEventListener('click', () => {
        open(shareUrl);
      });
    };
    // 区别是直播间详情还是列表页
    if (isDetail) {
      Object.assign(data, { app_id: window.__app_id });
      handlerFunc(data, 0, 'header-left-area');
    } else {
      for (let i = 0; i < data.length; i++) {
        handlerFunc(data[i], i + data.length, 'infoImgOptionsNew');
      }
    }
  }, 1000);
}

// 填写需要拦截接口的域名和接口名
const isDetail = window.location.href.includes('detail');
const domain: string = 'https://admin.xiaoe-tech.com';
const requestUrl: string = isDetail ? '/alive_b/alive_rough_info' : '/xe.live.bff_b/manage/list/1.0.0';

addXMLRequestCallback(domain, requestUrl, (xhr: XMLHttpRequestWithBody) => {
  const { code, data } = JSON.parse(xhr.response);
  if (code === 0) {
    getShareBtn(isDetail ? data : data.live_list, isDetail);
  }
});
