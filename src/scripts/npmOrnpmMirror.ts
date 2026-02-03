// ==UserScript==
// @name         npm包及跳转cnpm
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  npm及cnpm上的一些包
// @author       You
// @match        https://www.npmjs.com/*
// @match        https://www.npmmirror.com/*
// @match        http://111.230.199.61/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=npmjs.com
// @grant        none
// ==/UserScript==

import { AddHtml } from '@/utils';
// 标签类
const obj_arr: ObjItem[] = [
  {
    name: 'live-marketing',
    path: 'http://111.230.199.61:6999/package/@xiaoe/live-marketing'
  },
  {
    name: 'live-c-marketing',
    path: 'http://111.230.199.61:6999/package/@xiaoe/live-c-marketing'
  },
  {
    name: 'live-mp-mkt',
    path: 'http://111.230.199.61:6999/package/@xiaoe/live_mp_mkt'
  },
  {
    name: 'live-player',
    path: 'http://111.230.199.61:6999/package/@xiaoe/live-player'
  },
  {
    name: 'live-admin-marketing-npm',
    path: 'http://111.230.199.61:6999/package/@xiaoe/live-admin-marketing-npm'
  },
  {
    name: 'xiaoe_mp_npm(npm)',
    path: 'https://www.npmjs.com/package/xiaoe_mp_npm'
  },
  {
    name: 'xiaoe_mp_npm(cnpm)',
    path: 'https://www.npmmirror.com/package/xiaoe_mp_npm'
  },
  {
    name: 'live-mp-comp(npm)',
    path: 'https://www.npmjs.com/package/live-mp-comp'
  },
  {
    name: 'live-mp-comp(cnpm)',
    path: 'https://www.npmmirror.com/package/live-mp-comp'
  },
  {
    name: 'mp-plugins-lead-group(npm)',
    path: 'https://www.npmjs.com/package/mp-plugins-lead-group'
  },
  {
    name: 'mp-plugins-lead-group(cnpm)',
    path: 'https://www.npmmirror.com/package/mp-plugins-lead-group'
  },
  {
    name: 'mp-plugins-info-collection(npm)',
    path: 'https://www.npmjs.com/package/mp-plugins-info-collection'
  },
  {
    name: 'mp-plugins-info-collection(cnpm)',
    path: 'https://www.npmmirror.com/package/mp-plugins-info-collection'
  }
];

AddHtml({ obj_arr });
