
// Portfolio Website JavaScript

document.addEventListener("DOMContentLoaded", () => {

    // Update copyright year automatically
    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Back to top button
    const backToTop = document.createElement("button");

    backToTop.textContent = "↑";
    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 45px;
        height: 45px;
        border: none;
        border-radius: 50%;
        background: #596b46;
        color: white;
        font-size: 24px;
        cursor: pointer;
        display: none;
        z-index: 1000;
    `;

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", () => {
        backToTop.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
