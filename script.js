// Menampilkan tahun berjalan secara otomatis di footer
document.addEventListener("DOMContentLoaded", function () {
    const tahunEl = document.getElementById("tahun");
    if (tahunEl) {
        tahunEl.textContent = new Date().getFullYear();
    }
});
