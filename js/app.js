(() => {
    "use strict";
    const phoneBlocks = document.querySelectorAll(".numbers");
    phoneBlocks.forEach((phoneBlock => {
        const toggleButton = phoneBlock.querySelector(".numbers__toggle");
        toggleButton.addEventListener("click", (event => {
            event.stopPropagation();
            phoneBlocks.forEach((block => {
                if (block !== phoneBlock) {
                    block.classList.remove("numbers--active");
                    const btn = block.querySelector(".numbers__toggle");
                    btn?.setAttribute("aria-expanded", "false");
                }
            }));
            const expanded = toggleButton.getAttribute("aria-expanded") === "true";
            phoneBlock.classList.toggle("numbers--active");
            toggleButton.setAttribute("aria-expanded", String(!expanded));
        }));
    }));
    document.addEventListener("click", (event => {
        phoneBlocks.forEach((phoneBlock => {
            if (!phoneBlock.contains(event.target)) {
                phoneBlock.classList.remove("numbers--active");
                const toggleButton = phoneBlock.querySelector(".numbers__toggle");
                toggleButton?.setAttribute("aria-expanded", "false");
            }
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const header = document.querySelector(".header");
        window.addEventListener("scroll", (() => {
            if (window.scrollY > 50) header.classList.add("scrolled"); else header.classList.remove("scrolled");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const navIcon = document.getElementById("nav-icon3");
        const menuDrop = document.querySelector(".menu-drop");
        const menuItems = document.querySelectorAll(".menu__item");
        const openpopUp = document.querySelector(".open-popUp");
        function closeMenu() {
            navIcon.classList.remove("open");
            document.body.classList.remove("menu-open");
            menuDrop.classList.remove("visible");
        }
        navIcon.addEventListener("click", (function(e) {
            e.stopPropagation();
            this.classList.toggle("open");
            document.body.classList.toggle("menu-open");
            menuDrop.classList.toggle("visible");
        }));
        menuItems.forEach((item => {
            item.addEventListener("click", (function() {
                closeMenu();
            }));
        }));
        openpopUp.addEventListener("click", (function() {
            closeMenu();
        }));
        document.addEventListener("click", (function(e) {
            if (!menuDrop.contains(e.target) && !navIcon.contains(e.target)) closeMenu();
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const cards = document.querySelectorAll(".card");
            const prevBtn = document.querySelector(".prev");
            const nextBtn = document.querySelector(".next");
            const counter = document.querySelector(".counter");
            let current = 0;
            function updateCards() {
                cards.forEach((card => {
                    card.classList.remove("pos-0", "pos-1", "pos-2");
                }));
                const total = cards.length;
                const order = [ current % total, (current + 1) % total, (current + 2) % total ];
                cards[order[0]].classList.add("pos-0");
                cards[order[1]].classList.add("pos-1");
                cards[order[2]].classList.add("pos-2");
                counter.textContent = `${current % total + 1}/${total}`;
            }
            prevBtn.addEventListener("click", (() => {
                current = (current - 1 + cards.length) % cards.length;
                updateCards();
            }));
            nextBtn.addEventListener("click", (() => {
                current = (current + 1) % cards.length;
                updateCards();
            }));
            updateCards();
        } catch (error) {
            console.warn("Помилка в ініціалізації каруселі:", error);
        }
    }));
    const checkboxes = document.querySelectorAll('input[name="contact"]');
    checkboxes.forEach((checkbox => {
        checkbox.addEventListener("change", (function() {
            if (this.checked) checkboxes.forEach((cb => {
                if (cb !== this) cb.checked = false;
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const questions = document.querySelectorAll(".faq-question");
            if (!questions.length) {
                console.warn("FAQ-питання не знайдені на сторінці.");
                return;
            }
            questions.forEach((q => {
                q.addEventListener("click", (() => {
                    const item = q.parentElement;
                    const icon = q.querySelector("i");
                    item.classList.toggle("active");
                    icon.classList.add("_icon-hidden");
                    setTimeout((() => {
                        if (item.classList.contains("active")) {
                            icon.classList.remove("_icon-plus");
                            icon.classList.add("_icon-minus");
                        } else {
                            icon.classList.remove("_icon-minus");
                            icon.classList.add("_icon-plus");
                        }
                        icon.classList.remove("_icon-hidden");
                    }), 150);
                }));
            }));
        } catch (error) {
            console.warn("Сталася помилка під час ініціалізації FAQ:", error);
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const cards = document.querySelectorAll(".slider-card");
        const prevBtn = document.querySelector(".slider-prev");
        const nextBtn = document.querySelector(".slider-next");
        let current = 0;
        function updateSlider() {
            cards.forEach((card => {
                card.classList.remove("slide-0", "slide-1", "slide-2", "slide-3", "slide-4", "slide-5");
            }));
            const total = cards.length;
            for (let i = 0; i < 6; i++) {
                const index = (current + i) % total;
                cards[index].classList.add(`slide-${i}`);
            }
        }
        prevBtn.addEventListener("click", (() => {
            current = (current - 1 + cards.length) % cards.length;
            updateSlider();
        }));
        nextBtn.addEventListener("click", (() => {
            current = (current + 1) % cards.length;
            updateSlider();
        }));
        updateSlider();
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        function smoothScrollTo(targetSelector, duration = 800) {
            const target = document.querySelector(targetSelector);
            if (!target) {
                console.warn(`⚠️ Елемент ${targetSelector} не знайдено для плавного скролу`);
                return;
            }
            const start = window.pageYOffset;
            const end = target.getBoundingClientRect().top + start;
            const distance = end - start;
            let startTime = null;
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const run = easeInOutCubic(timeElapsed, start, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            function easeInOutCubic(t, b, c, d) {
                t /= d / 2;
                if (t < 1) return c / 2 * t * t * t + b;
                t -= 2;
                return c / 2 * (t * t * t + 2) + b;
            }
            requestAnimationFrame(animation);
        }
        document.querySelectorAll('a[href^="#"]').forEach((link => {
            link.addEventListener("click", (function(e) {
                const targetID = this.getAttribute("href");
                if (targetID.length > 1) {
                    e.preventDefault();
                    smoothScrollTo(targetID, 1e3);
                }
            }));
        }));
    }));
    const tabButtons = document.querySelectorAll(".reach-us__info-top button");
    const maps = document.querySelectorAll(".map-frame");
    const tabContents = document.querySelectorAll(".reach-us__info-list");
    tabButtons.forEach((button => {
        button.addEventListener("click", (() => {
            const target = button.dataset.tab;
            tabButtons.forEach((btn => btn.classList.remove("active")));
            button.classList.add("active");
            maps.forEach(((map, index) => {
                map.classList.remove("active");
                if (index === (target === "dnipro" ? 0 : 1)) map.classList.add("active");
            }));
            tabContents.forEach((content => {
                content.classList.remove("active");
                if (content.classList.contains(`${target}-tab`)) content.classList.add("active");
            }));
        }));
    }));
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return rect.top <= window.innerHeight && rect.bottom >= 0;
    }
    function handleScroll() {
        const elements = document.querySelectorAll(".animate");
        elements.forEach((element => {
            if (isInViewport(element)) {
                element.classList.add("active");
                element.classList.remove("animate");
            }
        }));
    }
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("DOMContentLoaded", handleScroll);
    document.addEventListener("DOMContentLoaded", (() => {
        const list = document.querySelector(".reviews__list");
        const items = document.querySelectorAll(".reviews__item");
        const prevBtn = document.querySelector(".reviews__prev");
        const nextBtn = document.querySelector(".reviews__next");
        const currentEl = document.getElementById("review-current");
        const totalEl = document.getElementById("review-total");
        if (!list || !items.length || !prevBtn || !nextBtn || !currentEl || !totalEl) {
            console.warn("Один або кілька елементів для слайдера не знайдено в DOM.");
            return;
        }
        let currentIndex = 0;
        let visibleCount = getVisibleCount();
        function getVisibleCount() {
            const width = window.innerWidth;
            if (width >= 1024) return 3;
            if (width >= 768) return 2;
            return 1;
        }
        function updateSlider() {
            const itemWidth = items[0].offsetWidth;
            const maxSteps = items.length - visibleCount;
            if (currentIndex < 0) currentIndex = 0;
            if (currentIndex > maxSteps) currentIndex = maxSteps;
            const offset = currentIndex * itemWidth;
            list.style.transform = `translateX(-${offset}px)`;
            currentEl.textContent = currentIndex + 1;
            totalEl.textContent = items.length - visibleCount + 1;
        }
        prevBtn.addEventListener("click", (() => {
            currentIndex--;
            updateSlider();
        }));
        nextBtn.addEventListener("click", (() => {
            currentIndex++;
            updateSlider();
        }));
        window.addEventListener("resize", (() => {
            visibleCount = getVisibleCount();
            updateSlider();
        }));
        updateSlider();
    }));
    const openBtns = document.querySelectorAll(".open-popUp");
    const popupOverlay = document.querySelector(".popup-overlay");
    const closeBtn = document.querySelector(".close-btn");
    openBtns.forEach((btn => {
        btn.addEventListener("click", (() => {
            popupOverlay.classList.add("active");
            document.body.classList.add("blurred");
        }));
    }));
    closeBtn.addEventListener("click", (() => {
        popupOverlay.classList.remove("active");
        document.body.classList.remove("blurred");
    }));
    popupOverlay.addEventListener("click", (e => {
        if (e.target === popupOverlay) {
            popupOverlay.classList.remove("active");
            document.body.classList.remove("blurred");
        }
    }));
    document.querySelectorAll(".open-popUp").forEach((btn => {
        btn.addEventListener("click", (() => {
            const source = btn.getAttribute("data-source");
            const hiddenInput = document.querySelector("#popup-source");
            if (hiddenInput) hiddenInput.value = source;
        }));
    }));
    window["FLS"] = true;
})();