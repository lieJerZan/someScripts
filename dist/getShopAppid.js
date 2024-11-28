(function() {
    var __webpack_exports__ = {};
    var fnTimer = null;
    fnTimer = setInterval((function() {
        var dom_arr = document.querySelectorAll(".hide-style");
        if (dom_arr.length) {
            clearInterval(fnTimer);
            fnTimer = null;
            for (var i = 0; i < dom_arr.length; i++) {
                dom_arr[i].style.display = "block";
            }
        }
    }), 1e3);
})();