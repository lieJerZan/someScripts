interface ObjItem {
  name: string;
  path: string;
  open?: boolean;
  [key: string]: any;
}

import { AddHtml } from '../utils/index';

const baseUrl: string = 'https://talkcheap.xiaoeknow.com';

let obj_arr: ObjItem[] = [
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
  }
];

AddHtml({ obj_arr });
