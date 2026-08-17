document.addEventListener("DOMContentLoaded", function () {

    // Navbar saat scroll
    const navbar = document.getElementById("navbar");

    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 30) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    // Menu mobile
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            navMenu.classList.toggle("open");

            const icon = menuBtn.querySelector("i");

            if (navMenu.classList.contains("open")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Dark mode
    const themeBtn = document.getElementById("themeBtn");

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark");

            const icon = themeBtn.querySelector("i");

            if (document.body.classList.contains("dark")) {
                icon.classList.remove("fa-moon");
                icon.classList.add("fa-sun");
            } else {
                icon.classList.remove("fa-sun");
                icon.classList.add("fa-moon");
            }
        });
    }

    // Animasi reveal
    document.querySelectorAll(".reveal").forEach(function (element) {
        element.classList.add("show");
    });

    // Counter
    document.querySelectorAll(".counter").forEach(function (counter) {
        const target = parseFloat(counter.dataset.target);

        if (!isNaN(target)) {
            counter.textContent = target;
        }
    });

});