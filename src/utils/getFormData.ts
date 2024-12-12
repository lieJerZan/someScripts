// 将数据转化成FormData对象
export const getFormData = (target: Record<string, any> | Record<string, any>[], targetKey?: string): FormData => {
  const formData = new FormData();
  // 数据是数组或对象需要区分插入
  if (Array.isArray(target)) {
    target.forEach((item: Record<string, any>, index: number) => {
      Object.entries(item).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          // 如果值是数组，逐项添加
          value.forEach((subValue, subIndex) => {
            formData.append(`${targetKey}[${index}][${key}][${subIndex}]`, subValue);
          });
        } else if (value instanceof Object && !(value instanceof File)) {
          // 如果值是对象（非文件），序列化为 JSON 字符串
          formData.append(`${targetKey}[${index}][${key}]`, JSON.stringify(value));
        } else {
          // 基础值，直接添加
          formData.append(`${targetKey}[${index}][${key}]`, value);
        }
      });
    });
  } else {
    Object.entries(target).forEach(([key, value]) => {
      formData.append(key, value);
    });
  }
  return formData;
};
