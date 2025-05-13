// ==UserScript==
// @name         o端的一些路径
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  o端的路径
// @author       You
// @match        https://ops.xiaoe-tools.com/*
// @match        https://super.xiaoe-tech.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=xiaoe-tools.com
// @grant        none
// ==/UserScript==

import { AddHtml } from '@/utils';

const obj_arr: ObjItem[] = [
  { name: '灰度key查询', path: 'https://ops.xiaoe-tools.com/#/xiaoe_bus/graymanage/live_gray_manage', open: true },
  { name: '代码查询', path: 'https://ops.xiaoe-tools.com/#/xiaoe_bus/servicemanage/search', open: true },
  { name: '提上线单', path: 'https://ops.xiaoe-tools.com/#/xiaoe_bus/workorders/index', open: true },
  { name: '上传图片', path: 'https://super.xiaoe-tech.com/new#/tools/material_manage', open: true },
  { name: '获取登录态', path: 'https://super.xiaoe-tech.com/new#/tools/get_login_status-copy', open: true },
  { name: '登录店铺', path: 'https://super.xiaoe-tech.com/new#/manageStore-copy', open: true }
];

AddHtml({ obj_arr });
