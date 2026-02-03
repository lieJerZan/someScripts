// ==UserScript==
// @name         gitlab的常用项目列表
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  小鹅通中gitlab常用项目
// @author       You
// @match        https://talkcheap.xiaoeknow.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=xiaoeknow.com
// @grant        none
// ==/UserScript==

import { AddHtml } from '@/utils';

const baseUrl: string = 'https://talkcheap.xiaoeknow.com';

const obj_arr: ObjItem[] = [
  {
    name: 'live-h5',
    path: `${baseUrl}/AliveDev/LiveFE/live-h5`
  },
  {
    name: 'live-sales',
    path: `${baseUrl}/AliveDev/LiveFE/live-sales`
  },
  {
    name: 'live-admin',
    path: `${baseUrl}/AliveDev/LiveFE/live-admin`
  },
  {
    name: 'live-admin-next',
    path: `${baseUrl}/AliveDev/LiveFE/live-admin-next`
  },
  {
    name: 'live-pc',
    path: `${baseUrl}/AliveDev/LiveFE/live-pc`
  },
  {
    name: 'live_pc_client',
    path: `${baseUrl}/AliveDev/live_pc_client`
  },
  {
    name: 'live-mp',
    path: `${baseUrl}/AliveDev/LiveFE/live-mp`
  },
  {
    name: 'live_room_teacher',
    path: `${baseUrl}/XiaoeFE/live_room_teacher`
  },
  {
    name: 'live-client-components-mono',
    path: `${baseUrl}/AliveDev/live-client-components-mono`
  },
  {
    name: 'micro_live_analysis',
    path: `${baseUrl}/dataCenter/micro_live_analysis`
  },
  {
    name: 'live-c-marketing',
    path: `${baseUrl}/AliveDev/LiveFE/live-c-marketing`
  },
  {
    name: 'live-invite',
    path: `${baseUrl}/AliveDev/LiveFE/live-invite`
  },
  {
    name: 'live-marketing',
    path: `${baseUrl}/AliveDev/LiveFE/live-marketing`
  },
  {
    name: 'live-mp-comp',
    path: `${baseUrl}/AliveDev/LiveFE/live-mp-comp`
  },
  {
    name: 'xiaoe_mp_npm',
    path: `${baseUrl}/XiaoeFE/xiaoe_mp_npm`
  },
  {
    name: 'data_big_screen',
    path: `${baseUrl}/dataCenter/DataFe/data_big_screen`
  },
  {
    name: 'micro_live_analysis',
    path: `${baseUrl}/dataCenter/micro_live_analysis`
  },
  {
    name: 'live-admin-marketing-component',
    path: `${baseUrl}/AliveDev/live-admin-marketing-component`
  },
  {
    name: 'live_integration_management',
    path: `${baseUrl}/dataCenter/DataFe/live_integration_management`
  },
  {
    name: 'live-h5-app-components',
    path: `${baseUrl}/AliveDev/live-h5-app-components`
  },
  {
    name: 'data_analysis',
    path: `${baseUrl}/XiaoeFE/data_analysis`
  }
];

AddHtml({ obj_arr });
