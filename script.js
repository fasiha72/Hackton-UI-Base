/* ===== SAHULAT: Light / Dark theme toggle ===== */

/* 1) Page khulte hi saved theme apply karo (screen flash na ho) */
if (localStorage.getItem("sahulat-theme") === "dark") {
    document.documentElement.classList.add("dark-mode");
}

/* 2) Jab page ka HTML load ho jaye to button ko kaam par lagao */
document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;

    /* button ka text: dark ho to "Light", light ho to "Dark" */
    function updateLabel() {
        if (document.documentElement.classList.contains("dark-mode")) {
            btn.innerHTML = "&#9728; Light";
        } else {
            btn.innerHTML = "&#9790; Dark";
        }
    }
    updateLabel();

    /* click par theme badlo aur yaad rakho */
    btn.addEventListener("click", function () {
        var isDark = document.documentElement.classList.toggle("dark-mode");
        localStorage.setItem("sahulat-theme", isDark ? "dark" : "light");
        updateLabel();
    });
});
