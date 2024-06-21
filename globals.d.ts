// 扩展 Window 接口，声明自定义属性
interface Window {
  __app_id?: string;
  APPID?: string;
}

interface ObjItem {
  name: string;
  path: string;
  open?: boolean;
  [key: string]: any;
}
