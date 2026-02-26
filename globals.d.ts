declare module '@utils/*';
// 扩展 Window 接口，声明自定义属性
interface Window {
  __app_id?: string;
  APPID?: string;
  wx?: {
    CLIENT_TYPE?: string;
  };
}

interface ObjItem {
  name: string;
  path?: string;
  open?: boolean;
  [key: string]: any;
}

interface XMLHttpRequestWithBody extends XMLHttpRequest {
  requestBody?: string; // 定义一个可选属性
}
