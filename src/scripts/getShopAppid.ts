// ==UserScript==
// @name         展示店铺标签app_id
// @namespace    http://tampermonkey.net/
// @version      1.0.2
// @description  展示小鹅通b端列表的appid-勿外传
// @author       You
// @match        https://admin.xiaoe-tech.com/t/account/muti_index
// @match        https://admin.elink.ai/t/account/muti_index
// @icon         https://www.google.com/s2/favicons?sz=64&domain=xiaoe-tech.com
// @grant        none
// ==/UserScript==

let fnTimer: NodeJS.Timeout | null = null;

// 由于渲染时机问题，做成定时器获取
fnTimer = setInterval((): void => {
  const dom_arr: NodeListOf<HTMLElement> = document.querySelectorAll('.hide-style');
  if (dom_arr.length) {
    clearInterval(fnTimer);
    fnTimer = null; // 清除定时器后将 fnTimer 设置为 null
    for (let i = 0; i < dom_arr.length; i++) {
      dom_arr[i].style.display = 'block';
    }
  }
}, 1000);
