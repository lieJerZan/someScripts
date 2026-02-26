// ==UserScript==
// @name         修改H5登录UA
// @namespace    http://tampermonkey.net/
// @version      0.0.1
// @license      MIT
// @description  主要修改h5直播间登录时不用切换ua可以进行扫码
// @author       You
// @match        *://*.cn/p/t/free/v1/basic-platform/h5_basic/login/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=citv.cn
// @grant        none
// @downloadURL https://update.greasyfork.org/scripts/567557/%E4%BF%AE%E6%94%B9H5%E7%99%BB%E5%BD%95UA.user.js
// @updateURL https://update.greasyfork.org/scripts/567557/%E4%BF%AE%E6%94%B9H5%E7%99%BB%E5%BD%95UA.meta.js
// ==/UserScript==

let fnUATimer: NodeJS.Timeout | null = null;

// 由于渲染时机问题，做成定时器获取
fnUATimer = setInterval((): void => {
  if (window.wx?.CLIENT_TYPE) {
    window.wx.CLIENT_TYPE = 'PC';
    clearInterval(fnUATimer);
    fnUATimer = null; // 清除定时器后将 fnUATimer 设置为 null
  }
}, 1);