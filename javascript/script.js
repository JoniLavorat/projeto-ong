/**
 * Comportamento do Header dinâmico e Efeito Parallax no Hero
 */
const header = document.getElementById("header");
const heroImage = document.getElementById("hero-image");
const menuToggle = document.querySelector(".menu-toggle");
const mainMenu = document.getElementById("main-menu");
const contactForm = document.getElementById("contact-form");
const feedbackToast = document.getElementById("feedback-toast");
const participationModal = document.getElementById("participation-modal");
const participateTrigger = document.getElementById("participate-trigger");
const modalClose = participationModal.querySelector(".modal-close");
const modalContactLink = document.getElementById("modal-contact-link");

function closeMenu() {
    mainMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = mainMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

function showToast() {
    feedbackToast.classList.add("is-visible");
    window.setTimeout(() => feedbackToast.classList.remove("is-visible"), 8000);
}

participateTrigger.addEventListener("click", (event) => {
    event.preventDefault();
    participationModal.showModal();
});

modalClose.addEventListener("click", () => participationModal.close());

modalContactLink.addEventListener("click", () => participationModal.close());

participationModal.addEventListener("click", (event) => {
    if (event.target === participationModal) {
        participationModal.close();
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let formIsValid = true;

    contactForm.querySelectorAll(".form-field").forEach((field) => {
        const input = field.querySelector("input, textarea");
        const message = field.querySelector(".field-message");
        const isEmail = input.type === "email";
        const hasValidEmail = !isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
        const isValid = input.value.trim() !== "" && hasValidEmail;

        field.classList.toggle("is-valid", isValid);
        field.classList.toggle("is-invalid", !isValid);
        message.textContent = isValid ? "" : "Preencha este campo corretamente.";
        formIsValid = formIsValid && isValid;
    });

    contactForm.querySelector(".form-status").textContent = formIsValid
        ? "Mensagem pronta para envio. Obrigado pelo contacto!"
        : "Verifique os campos destacados antes de enviar.";

    if (formIsValid) {
        showToast();
    }
});

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Ocultar/Exibir Header ao rolar
    if (scrollY > 100) {
        header.classList.add("hidden");
    } else {
        header.classList.remove("hidden");
    }

    // Efeito Parallax e esmaecimento suave na imagem de fundo do Hero
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrollY * 0.4}px)`;
        heroImage.style.opacity = Math.max(0, 1 - (scrollY / 600));
    }
});