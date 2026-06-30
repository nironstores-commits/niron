/*==================================================
 NIRON JavaScript v1.0
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       Smooth Scrolling
    ========================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /* ==========================
       Sticky Navbar
    ========================== */

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    });

    /* ==========================
       Reveal Animation
    ========================== */

    const revealItems = document.querySelectorAll(

        ".hero, .about, .services, .products, .why-us, .process, .contact, .cta, footer"

    );

    function revealOnScroll() {

        const trigger = window.innerHeight * 0.85;

        revealItems.forEach(item => {

            const top = item.getBoundingClientRect().top;

            if (top < trigger) {

                item.style.opacity = "1";

                item.style.transform = "translateY(0px)";

            }

        });

    }

    revealItems.forEach(item => {

        item.style.opacity = "0";

        item.style.transform = "translateY(50px)";

        item.style.transition = "all 0.8s ease";

    });

    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);

    /* ==========================
       Active Navigation
    ========================== */

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-menu a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;

            const sectionHeight = section.offsetHeight;

            if (pageYOffset >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    /* ==========================
       Hero Card Float
    ========================== */

    const heroCard = document.querySelector(".hero-card");

    if (heroCard) {

        let direction = 1;

        setInterval(() => {

            heroCard.style.transform = `translateY(${direction * 10}px)`;

            direction *= -1;

        }, 1800);

    }

    /* ==========================
       Back To Top Button
    ========================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";

    topBtn.className = "top-btn";

    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.opacity = "1";

            topBtn.style.visibility = "visible";

        } else {

            topBtn.style.opacity = "0";

            topBtn.style.visibility = "hidden";

        }

    });

    /* ==========================
       Console Welcome
    ========================== */

    console.log("===================================");

    console.log("NIRON Global Import & Export");

    console.log("Website Version 1.0");

    console.log("Developed by Nischal Poudel");

    console.log("===================================");

});