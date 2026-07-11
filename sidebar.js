const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const sidebarClose = document.getElementById("sidebarClose");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {

    sidebar.classList.add("open");
    sidebarOverlay.classList.add("show");

}

function closeSidebar() {

    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");

}

menuToggle?.addEventListener("click", openSidebar);
sidebarClose?.addEventListener("click", closeSidebar);
sidebarOverlay?.addEventListener("click", closeSidebar);