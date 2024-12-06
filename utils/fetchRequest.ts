// fetch进行网络请求
export const requestMethod = (
  url: string = '',
  params: any = {},
  method: string = 'POST',
  headers: any = {
    'Content-Type': 'application/json'
  }
): Promise<void> => {
  return new Promise<void>((resolve, reject) => {
    fetch(url, {
      method,
      headers,
      body: params
    })
      .then((response) => response.json())
      .then((data) => {
        resolve(data);
        console.error('POST 请求成功:', data);
      })
      .catch((error) => {
        reject(error);
        console.error('POST 请求失败:', error);
      });
  });
};
