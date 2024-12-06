// ==UserScript==
// @name         B端管理一些操作
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  B端管理台中跳转、添加讲师、进入中控台等操作
// @author       You
// @match        https://admin.xiaoe-tech.com/*
// @match        https://*/p/t/free/v1/live/live_sales/sales*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=xiaoe-tech.com
// @grant        none
// ==/UserScript==

import { AddHtml, getRandomColor } from '../utils/index';
import { addXMLRequestCallback } from '../utils/sendInterception';
import { requestMethod } from '../utils/fetchRequest';
import { getFormData } from '../utils/getFormData';
import showToast from '../utils/toast';

const app_id: string = window.__app_id || window.APPID || '';
const url = window.location.href;
let liveId = '';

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

// 获取当前需要展示的某些标签
const getShowItem = () => {
  if (url.includes('/live') && url.includes('id=')) {
    liveId = url.match(/[?&]id=(l_.*?)(&|$)/)[1];
    const salesItem = {
      name: '当前中控台直播间',
      path: `https://${app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales#/detail?id=${liveId}`,
      open: true
    };
    obj_arr.push(salesItem);
    const guestItem = [
      {
        name: '添加讲师',
        type: 'addGuest'
      },
      {
        name: '移除讲师',
        type: 'deleteGuest'
      }
    ];
    input_arr.push(...guestItem);
  }
};
getShowItem();

// 新增的输入类标签
let item_html: string = '';
for (let i = 0; i < input_arr.length; i++) {
  item_html += `
    <div id="input-box-item-${i}" class="label-div" style="background-color:${getRandomColor()}"">
        ${input_arr[i].name}
        <input id="input-item-${i}" class="label-input" placeholder="请输入${input_arr[i].name.slice(2)}${input_arr[i].type ? '讲师昵称' : 'ID'}" />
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

// 添加讲师方法
const addGuest = (searchName: string) => {
  const getParams = getFormData({
    alive_id: liveId,
    search: searchName,
    page: '1'
  });
  requestMethod('https://admin.xiaoe-tech.com/alive_b/get_all_guest_list', getParams, 'POST', {}).then((res: any) => {
    const { code, data: searchData, msg } = res;
    if (code === 0 && searchData.length > 0) {
      const getGuestParams = getFormData({ id: liveId });
      requestMethod('https://admin.xiaoe-tech.com/alive_b/get_added_guest_list', getGuestParams, 'POST', {}).then((res: any) => {
        const { code, data: addedData, msg } = res;
        if (code === 0) {
          const searchGuestData = searchData.map((item: any) => {
            const { user_id, phone, comment_name, wx_nickname } = item;
            return {
              alive_id: liveId,
              role_name: '讲师',
              user_name: wx_nickname,
              comment_name,
              user_id,
              is_can_exceptional: 1,
              role_type: 1,
              phone,
              is_send_red_packet: 0,
              red_packet_amount: 0
            };
          });
          addedData.push(...searchGuestData);
          const addedParams = getFormData(addedData, 'params');
          addedParams.append('alive_id', liveId);
          requestMethod('https://admin.xiaoe-tech.com/alive_b/save_added_guest', addedParams, 'POST', {}).then((res: any) => {
            const { code, msg } = res;
            if (code === 0) {
              showToast('添加成功');
            } else {
              showToast(msg || '添加失败');
            }
          });
        } else {
          showToast(msg || '获取已添加讲师列表失败');
        }
      });
    } else {
      showToast(msg || searchData.length === 0 ? '店铺无该讲师，请自行邀请' : '获取讲师列表失败');
    }
  });
};

// 移除讲师事件
const deleteGuest = (searchName: string) => {
  const getParams = getFormData({
    id: liveId
  });
  requestMethod('https://admin.xiaoe-tech.com/alive_b/get_added_guest_list', getParams, 'POST', {}).then((res: any) => {
    const { code, data: searchData, msg } = res;
    if (code === 0) {
      const deleteList = searchData.filter((item: any) => item.user_name.includes(searchName));
      if (deleteList.length === 0) showToast('该直播间没有相关讲师可进行移除');
      deleteList.forEach((item: any, index: number) => {
        const { user_id, id } = item;
        const getGuestParams = getFormData({ token: id, alive_id: liveId, user_id });
        requestMethod('https://admin.xiaoe-tech.com/alive_b/delete_added_guest', getGuestParams, 'POST', {}).then((res: any) => {
          const { code, msg } = res;
          if (code === 0) {
            if (index === deleteList.length - 1) showToast('移除成功');
          } else {
            showToast(msg || '移除失败');
          }
        });
      });
    } else {
      showToast(msg || '获取讲师列表失败');
    }
  });
};

// 回调函数
const cb = function (): void {
  // 跳转添加函数
  const handlerFunc = (e: KeyboardEvent | MouseEvent, itemDom: HTMLInputElement | null, arrItem: ObjItem) => {
    // 判断是否为 KeyboardEvent
    if (e instanceof KeyboardEvent) {
      if (e.key && e.key !== 'Enter') return;
    }
    // 区分讲师操作和直播间跳转
    if (arrItem.type === 'addGuest') {
      addGuest(itemDom.value);
    } else if (arrItem.type === 'deleteGuest') {
      deleteGuest(itemDom.value);
    } else {
      if (itemDom.value.length <= 16) {
        alert('请输入正确的直播间ID');
        return;
      }
      const url = arrItem.path.replace(/live_id/g, itemDom.value);
      open(url);
    }
  };

  for (let i = 0; i < input_arr.length; i++) {
    const itemDom: HTMLInputElement | null = document.getElementById(`input-item-${i}`) as HTMLInputElement;
    const btnDom: HTMLInputElement | null = document.getElementById(`input-box-item-${i}`) as HTMLInputElement;
    // 添加讲师input框加一个默认值
    if (input_arr[i].type?.includes('Guest')) {
      itemDom.value = '羽仔';
    }
    itemDom.addEventListener('keydown', (e): void => {
      handlerFunc(e, itemDom, input_arr[i]);
    });
    itemDom.addEventListener('click', (e): void => {
      // 阻止冒泡
      e.stopPropagation();
    });
    btnDom.addEventListener('click', (e): void => {
      handlerFunc(e, itemDom, input_arr[i]);
    });
  }
};

AddHtml({ obj_arr, item_html, style }, cb);
// 监听获取b端验证码手机号
addXMLRequestCallback('https://captcha.xiaoeknow.com', '/api/get_sms_code', (xhr: XMLHttpRequestWithBody): void => {
  // 替换链接上的手机号
  const arrItem = obj_arr.find((item) => item.name === '获取b端验证码');
  arrItem.path = arrItem.path.replace(/13388888888/g, JSON.parse(xhr.requestBody).phone);
});
