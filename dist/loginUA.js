(function() {
    var fnUATimer = null;
    fnUATimer = setInterval((function() {
        var _a;
        if ((_a = window.wx) === null || _a === void 0 ? void 0 : _a.CLIENT_TYPE) {
            window.wx.CLIENT_TYPE = "PC";
            clearInterval(fnUATimer);
            fnUATimer = null;
        }
    }), 1);
})();