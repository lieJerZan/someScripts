import { AddHtml } from "../utils/index";
let obj_arr = [
    {
        name: "账号设置",
        path: "https://admin.xiaoe-tech.com/t/account_auth#/accountDetail?page_type=0"
    },
    {
        name: "店铺中控台",
        path: `https://${__app_id}.h5.xiaoeknow.com/p/t/free/v1/live/live_sales/sales`
    }
];
AddHtml(obj_arr, "", "");