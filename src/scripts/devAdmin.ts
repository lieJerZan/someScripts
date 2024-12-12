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
  { name: '灰度查询', path: 'https://ops.xiaoe-tools.com/#/ops_tools/codegray/namemanage' },
  { name: '提上线单', path: 'https://ops.xiaoe-tools.com/#/xiaoe_bus/workorders/index' },
  { name: '上传图片', path: 'https://super.xiaoe-tech.com/new#/tools/material_manage' }
];

AddHtml({ obj_arr });
