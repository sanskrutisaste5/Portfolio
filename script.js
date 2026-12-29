
/* =========================================================
   SANSKRUTI SASTE - PORTFOLIO
   JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ================= ELEMENTS ================= */

    const sections = document.querySelectorAll(".page-section");
    const navLinks = document.querySelectorAll("#nav-links a");
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-links");
    const yearElement = document.getElementById("year");


    /* ================= CURRENT YEAR ================= */

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ================= SECTION NAVIGATION ================= */

    function showSection(sectionId, updateHistory = true) {

        const targetSection = document.getElementById(sectionId);

        if (!targetSection || !targetSection.classList.contains("page-section")) {
            return;
        }

        // Hide all sections
        sections.forEach(section => {
            section.classList.remove("active-section");
        });

        // Show selected section
        targetSection.classList.add("active-section");

        // Update active navigation link
        navLinks.forEach(link => {

            const isActive = link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }

        });

        // Update browser URL
        if (updateHistory) {
            history.pushState(null, "", `#${sectionId}`);
        }

        // Close mobile navigation
        if (navMenu) {
            navMenu.classList.remove("open");
        }

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

        // Start selected section at the top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    /* ================= NAVIGATION CLICK ================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const sectionId = link.getAttribute("href").substring(1);
            const targetSection = document.getElementById(sectionId);

            if (targetSection && targetSection.classList.contains("page-section")) {
                event.preventDefault();
                showSection(sectionId);
            }

        });

    });


    /* ================= BROWSER BACK / FORWARD ================= */

    window.addEventListener("popstate", () => {

        const sectionId = window.location.hash.substring(1) || "home";

        showSection(sectionId, false);

    });


    /* ================= MOBILE MENU ================= */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navMenu.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

        });

    }


    /* ================= INITIAL SECTION ================= */

    const initialSection = window.location.hash.substring(1) || "home";

    if (
        document.getElementById(initialSection) &&
        document.getElementById(initialSection).classList.contains("page-section")
    ) {
        showSection(initialSection, false);
    } else {
        showSection("home", false);
    }


    /* ================= PROJECT CARD HOVER ================= */

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 45;
            const rotateY = (x - centerX) / 45;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });

    });


    /* ================= CONSOLE MESSAGE ================= */

    console.log("Sanskruti Saste Portfolio Loaded Successfully!");

});
