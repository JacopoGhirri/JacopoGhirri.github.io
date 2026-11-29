// Dark mode toggle (the initial class is applied by an inline script in <head> to avoid a flash)
(function () {
    var root = document.documentElement;
    var btn = document.getElementById('darkModeToggle');
    if (!btn) return;

    function updateLabel() {
        btn.textContent = root.classList.contains('dark-mode') ? '☀️ Light' : '🌙 Dark';
    }

    updateLabel();

    btn.addEventListener('click', function () {
        var enabled = root.classList.toggle('dark-mode');
        try {
            localStorage.setItem('darkMode', enabled ? 'enabled' : 'disabled');
        } catch (e) {}
        updateLabel();
    });
})();
