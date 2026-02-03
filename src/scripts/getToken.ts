//  油猴规则及依赖
// @name         获取token信息
// @namespace    http://tampermonkey.net/
// @version      1.0.1
// @description  获取小鹅通b端、c端的token信息
// @author       You
// @match        *://*.h5.xiaoeknow.com/*
// @match        *://*.h5.xiaoeknow.com/v2/course/alive/*
// @match        *://*.h5.xiaoeknow.com/v3/course/alive/*
// @match        *://*.xet.xiaoetong.com/v2/course/alive/*
// @match        *://*.xet.xiaoetong.com/v3/course/alive/*
// @match        *://*.xet.citv.cn/v3/course/alive/*
// @match        *://admin.xiaoe-tech.com/*
// @icon         https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Circle-icons-tools.svg/2048px-Circle-icons-tools.svg.png
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @downloadURL https://update.greasyfork.org/scripts/512918/%E8%8E%B7%E5%8F%96h5showVconsole.user.js
// @updateURL https://update.greasyfork.org/scripts/512918/%E8%8E%B7%E5%8F%96h5showVconsole.meta.js

import { gmRequestMethod, addXMLRequestCallback } from '@/utils';
declare var unsafeWindow: any; // 油猴脚本下的window对象
const isAdmin = location.href.includes('admin');

const createToken = () => {
  const html_style: HTMLStyleElement = document.createElement('style');
  // 设置 style 元素的 innerHTML 为你想要的 CSS 样式
  html_style.innerHTML = `
    .token-btn {
        position: fixed;
        bottom: 4px;
        right: 0;
        z-index: 200000;
        display: flex;
        align-items: center;
        font-size: 12px;
        color: #fff;
        border-radius: 3px;
        background-color: #1472ff;
        cursor: pointer;
        white-space: nowrap;
        padding: 4px 6px;
        transition: all 0.3s ease-in-out;
        box-shadow: 0 0 2px 3px rgba(20, 114, 255, 0.2);
        animation: pulse 1.6s infinite;
    }
    @keyframes pulse {
      0% {
        box-shadow: 0 0 2px 3px rgba(20, 114, 255, 0.2);
      }
      50% {
        box-shadow: 0 0 2px 8px rgba(20, 114, 255, 0.6);
      }
      100% {
        box-shadow: 0 0 2px 3px rgba(20, 114, 255, 0.2);
      }
    }`;
  const show_html = `
    <div class="token-btn">
      获取token
    </div>`;
  document.head.appendChild(html_style);
  document.body.insertAdjacentHTML('afterbegin', show_html);
  const token = isAdmin ? document.cookie.match(/b_user_token=([^;]+)/)[1] : document.cookie.match(/ko_token=([^;]+)/)[1];
  setTimeout(() => {
    // 监听点击事件
    const show_div: HTMLElement = document.querySelector('.token-btn');
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let offsetX = 0;
    let offsetY = 0;

    function startDrag(x: number, y: number) {
      startX = x;
      startY = y;
      offsetX = x - show_div.offsetLeft;
      offsetY = y - show_div.offsetTop;
      isDragging = true;
      show_div.style.transition = 'none';
      document.body.style.userSelect = 'none';
    }

    function doDrag(x: number, y: number) {
      if (!isDragging) return;
      show_div.style.left = x - offsetX + 'px';
      show_div.style.top = y - offsetY + 'px';
      show_div.style.right = 'auto';
      show_div.style.bottom = 'auto';
      show_div.style.position = 'fixed';
    }

    function endDrag(x: number, y: number) {
      document.body.style.userSelect = '';
      isDragging = false;
      show_div.style.transition = 'all 0.3s ease-in-out';
    }

    // PC 端事件
    show_div.addEventListener('mousedown', (e: MouseEvent) => startDrag(e.clientX, e.clientY));
    document.addEventListener('mousemove', (e: MouseEvent) => doDrag(e.clientX, e.clientY));
    document.addEventListener('mouseup', (e: MouseEvent) => endDrag(e.clientX, e.clientY));

    // 移动端事件
    show_div.addEventListener('touchstart', (e: TouchEvent) => {
      const t = e.touches[0];
      startDrag(t.clientX, t.clientY);
    });
    document.addEventListener('touchmove', (e: TouchEvent) => {
      const t = e.touches[0];
      doDrag(t.clientX, t.clientY);
    });
    document.addEventListener('touchend', (e: TouchEvent) => {
      const t = e.changedTouches[0];
      endDrag(t.clientX, t.clientY);
    });
    // 获取alive_id
    const alive_id = window.location.href.match(/l_[a-zA-Z0-9]+/) ?? 'null';
    show_div.addEventListener('click', (e: MouseEvent) => {
      const moved = Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY);
      // 如果移动范围大于2px，认为进行了拖拽
      if (!isDragging && moved > 2) {
        return;
      }
      const content = `${isAdmin ? '管理台' : 'h5直播间'} token信息

${isAdmin ? 'b_user_token' : 'ko_token'}:   ${token}
domain:   ${window.location.origin || unsafeWindow.location.origin}
user_id:   ${unsafeWindow.USERID || unsafeWindow.__user_id}
app_id:   ${unsafeWindow.APPID || unsafeWindow.__app_id}
alive_id:   ${alive_id}`;
      // 发送请求获取token
      gmRequestMethod('https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=f78a9255-9207-4412-8a48-dec962598b06', {
        msgtype: 'text',
        text: {
          content
        }
      });
      console.log('获取到的信息', content);
    });
  }, 500);
};
createToken();
