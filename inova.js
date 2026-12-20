
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Abrir e fechar menu
menuBtn.addEventListener("click", () => {

    const aberto = navLinks.classList.toggle("open");

    menuBtn.textContent = aberto ? "✕" : "☰";

    menuBtn.setAttribute(
        "aria-expanded",
        String(aberto)
    );
});

// Fechar menu ao clicar em um link
const links = navLinks.querySelectorAll("a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});