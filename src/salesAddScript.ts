import { AddHtml, getRandomColor } from '../utils/index';
import { addXMLRequestCallback } from '../utils/sendInterception';

const app_id: string = window.__app_id || window.APPID || '';

// 标签类
const obj_arr: ObjItem[] = [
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
    name: '获取b端验证码',
    path: `https://ops.xiaoe-tools.com/#/log/index?deploy_env=pro&provider=volce&topicId=d91bfc08-adb6-4a71-b741-e8d2eb7dac00&query=params%3A%22content%22%20AND%20%28NOT%20target_url%3A%22xe.Ucloud.sms.record.get%22%20AND%20params%3A%2213388888888%22%29&time=now-10m,now`,
    open: true
  }
];
// 输入类
const input_arr: ObjItem[] = [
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

// 获取当前中控台直播间项
const getCurrentSalesItem = () => {
  const url = window.location.href;
  if (url.includes('/live') && url.includes('id=')) {
    const liveId = url.match(/[?&]id=(l_.*?)(&|$)/)[1];
    const salesItem = {
      name: '当前中控台直播间',
      path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=${liveId}`,
      open: true
    };
    obj_arr.push(salesItem);
  }
};
getCurrentSalesItem();
AddHtml({ obj_arr, item_html, style }, cb);
// 监听获取b端验证码手机号
addXMLRequestCallback('https://captcha.xiaoeknow.com', '/api/get_sms_code', (xhr: XMLHttpRequestWithBody): void => {
  // 替换链接上的手机号
  const arrItem = obj_arr.find((item) => item.name === '获取b端验证码');
  arrItem.path = arrItem.path.replace(/13388888888/g, JSON.parse(xhr.requestBody).phone);
});
