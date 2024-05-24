/******/ (function() { // webpackBootstrap
var __webpack_exports__ = {};
var fnTimer = null;
// 由于渲染时机问题，做成定时器获取
fnTimer = setInterval(function () {
    var dom_arr = document.querySelectorAll('.hide-style');
    if (dom_arr.length) {
        clearInterval(fnTimer);
        fnTimer = null; // 清除定时器后将 fnTimer 设置为 null
        for (var i = 0; i < dom_arr.length; i++) {
            dom_arr[i].style.display = 'block';
        }
    }
}, 1000);

/******/ })()
;