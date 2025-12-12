document.addEventListener("DOMContentLoaded", function () {
    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
        const toggle = item.querySelector(".faq-item__toggle");
        const panel = item.querySelector(".faq-item__panel");

        toggle.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            item.classList.toggle("active");

            if (!isOpen) {
                panel.style.maxHeight = panel.scrollHeight + "px";
            } else {
                panel.style.maxHeight = "0px";
            }
        });
    });
});

// --------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burgerToggle');
    const mobileMenu = document.querySelector('.site-header__mobile');
    const closeBtn = document.querySelector('.site-header__close');

    if (!burger || !mobileMenu || !closeBtn) return;

    burger.addEventListener('click', () => {
        mobileMenu.classList.add('site-header__mobile--open');
        document.body.style.overflow = 'hidden';
    });

    closeBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('site-header__mobile--open');
        document.body.style.overflow = '';
    });

    document.querySelectorAll('.site-header__mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('site-header__mobile--open');
            document.body.style.overflow = '';
        });
    });
});

// --------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const banner = document.getElementById("cookieBanner");
    const btnAccept = document.getElementById("cookieAccept");
    const btnDecline = document.getElementById("cookieDecline");

    if (!localStorage.getItem("cookieConsent")) {
        banner.style.display = "block";
    }

    btnAccept.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "accepted");
        banner.style.display = "none";
    });

    btnDecline.addEventListener("click", () => {
        localStorage.setItem("cookieConsent", "essential");
        banner.style.display = "none";
    });
});

// -------------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("ageOverlay");
    const btnYes = document.getElementById("ageConfirm");
    const btnNo = document.getElementById("ageDecline");

    if (!localStorage.getItem("ageVerified")) {
        overlay.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    btnYes.addEventListener("click", () => {
        localStorage.setItem("ageVerified", "true");
        overlay.style.display = "none";
        document.body.style.overflow = "auto";
    });

    btnNo.addEventListener("click", () => {
        window.location.href = "https://google.com";
    });
});

// -----------------------------------
document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".event-info__item");

    items.forEach(item => {
        const header = item.querySelector(".event-info__header");
        const content = item.querySelector(".event-info__content");

        header.addEventListener("click", () => {
            const isOpen = item.classList.contains("active");

            if (!isOpen) {
                item.classList.add("active");

                requestAnimationFrame(() => {
                    content.style.maxHeight = content.scrollHeight + "px";

                    setTimeout(() => {
                        content.style.maxHeight = content.scrollHeight + "px";
                    }, 100);
                });

                content.style.padding = "20px 30px 30px";

            } else {
                item.classList.remove("active");
                content.style.maxHeight = "0px";
                content.style.padding = "0 30px";
            }
        });
    });
});


