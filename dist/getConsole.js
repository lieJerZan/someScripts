(function() {
    var hasShowConsoleType = window.location.href.includes("&showVconsole");
    if (!hasShowConsoleType) {
        window.location.href = "".concat(window.location.href, "&showVconsole");
    }
})();