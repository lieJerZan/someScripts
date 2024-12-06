// 使用的油猴进行的网络请求
declare var GM_xmlhttpRequest: any;
export const gmRequestMethod = (
  url: string = '',
  params: any = {},
  method: string = 'POST',
  headers: any = {
    'Content-Type': 'application/json'
  }
): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      GM_xmlhttpRequest({
        url,
        method,
        data: JSON.stringify(params),
        headers,
        onload: function (xhr: any) {
          resolve(xhr);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
};

// 企微机器人示例
// requestMethod('https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=f78a9255-9207-4412-8a48-dec962598b06', {
//   msgtype: 'text',
//   text: {
//     content: '这是一个机器人'
//   }
// });
