document.addEventListener("DOMContentLoaded", () => {
    const navContainer = document.querySelector('nav');

    // Create hamburger button
    const hamburger = document.createElement("div");
    hamburger.id = "hamburger";
    hamburger.innerHTML = "&#9776;"; // hamburger icon
    navContainer.appendChild(hamburger);

    // Create sidebar
    const sidebar = document.createElement("nav");
    sidebar.id = "mobile-sidebar";

  
    // Toggle sidebar
    hamburger.addEventListener("click", () => {
        sidebar.classList.toggle("open");
    });
});
