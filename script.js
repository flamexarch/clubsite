// theme toggle
(function () {
    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function currentTheme() {
        return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }

    function updateLabel() {
        var next = currentTheme() === "dark" ? "light" : "dark";
        btn.setAttribute("aria-label", "switch to " + next + " mode");
    }
    btn.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch (e) {}
        updateLabel();
    });

    updateLabel();
})();