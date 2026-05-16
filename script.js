document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".main-header");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = "#09090b";
            header.style.padding = "15px 8%";
        } else {
            header.style.backgroundColor = "#121216";
            header.style.padding = "20px 8%";
        }
    });
});