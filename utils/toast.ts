// 添加自定义的 Toast 样式
const addToastStyles = () => {
  const style = document.createElement('style');
  style.innerHTML = `
    .gm-toast {
      position: fixed;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      background-color: rgba(0, 0, 0, 0.7);
      color: #fff;
      padding: 10px 20px;
      border-radius: 5px;
      font-size: 14px;
      box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.3);
      z-index: 9999;
      opacity: 0;
      white-space: nowrap;
      transition: all 0.3s ease, transform 0.3s ease;
    }
    .gm-toast.show {
      opacity: 1;
      top: 10vh;
      transform: translate(-50%, 0);
    }
  `;
  document.head.appendChild(style);
};

// 显示 Toast 提示
const showToast = (message: string, duration: number = 3000) => {
  const toast = document.createElement('div');
  toast.className = 'gm-toast';
  toast.textContent = message;

  document.body.appendChild(toast);

  // 强制触发重绘（让动画生效）
  window.getComputedStyle(toast).opacity;

  // 添加显示样式
  toast.classList.add('show');

  // 设置定时器移除 Toast
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300); // 与 transition 的时间保持一致
  }, duration);
};
addToastStyles();
// 初始化样式
export default showToast;
