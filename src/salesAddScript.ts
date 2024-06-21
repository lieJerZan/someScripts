interface ObjItem {
  name: string;
  path: string;
  open?: boolean;
  [key: string]: any; // 如果有其他key
}
import { AddHtml, getRandomColor } from '../utils/index';

const app_id: string = window.__app_id || window.APPID || '';

// 标签类
let obj_arr: ObjItem[] = [
  {
    name: '账号设置',
    path: 'https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0'
  },
  {
    name: '店铺中控台',
    path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales`,
    open: true
  },
  {
    name: 'cls登录',
    path: `https://log.xiaoe-tools.com/`,
    open: true
  },
  {
    name: '获取b端验证码',
    path: `https://console.cloud.tencent.com/cls/search?hideLeftNav=true&hideTopNav=true&hideHeader=true&grammarVersion=lucene&region=ap-shanghai&topic_id=01e5e28b-8893-4b10-a68d-5fed22ecbd4e&queryBase64=cGFyYW1zOiJjb250ZW50IiBBTkQgKE5PVCB0YXJnZXRfdXJsOiJ4ZS5VY2xvdWQuc21zLnJlY29yZC5nZXQiIEFORCBwYXJhbXM6IjEzMzk5OTk5OTk5Iik&time=now-d,now`,
    open: true
  }
];
// 输入类
let input_arr: ObjItem[] = [
  {
    name: '进入中控台详情',
    path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=live_id`
  },
  {
    name: '进入直播详情',
    path: 'https://admin.xiaoe-tech.com/t/live#/detail?id=live_id&tab=basicInfo'
  }
];

// 新增的输入类标签
let item_html: string = '';
for (let i = 0; i < input_arr.length; i++) {
  item_html += `
    <div id="input-box-item-${i}" class="label-div" style="background-color:${getRandomColor()}"">
        ${input_arr[i].name}
        <input id="input-item-${i}" class="label-input" placeholder="请输入${input_arr[i].name.slice(2)}ID" />
    </div>

    `;
}
// 样式
let style: string = `
    .label-input {
        width: 228px;
        margin-top: 4px;
        height: 32px;
        padding: 0 8px;
        border: 1px solid #e5e5e5;
        border-radius: 5px;
        font-size: 14px;
        color: #333;
        outline: none;
        box-sizing: border-box;
    }
`;

// 回调函数
const cb = function (): void {
  for (let i = 0; i < input_arr.length; i++) {
    const itemDom: HTMLInputElement | null = document.getElementById(`input-item-${i}`) as HTMLInputElement;
    itemDom.addEventListener('keydown', (e): void => {
      if (e.key !== 'Enter') return;
      if (itemDom.value.length <= 16) {
        alert('请输入正确的直播间ID');
        return;
      }
      const url = input_arr[i].path.replace(/live_id/g, itemDom.value);
      open(url);
    });
  }
};

AddHtml({ obj_arr, item_html, style }, cb);
