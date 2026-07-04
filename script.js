/*==================================================
    DevLaunch AI Dashboard
    Version : 3.0
    Author  : Sumouna Ghosh
==================================================*/

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    console.log("🚀 DevLaunch AI v3.0 Loaded Successfully");

    /*==============================================
        DOM ELEMENTS
    ==============================================*/

    const body = document.body;

    const themeBtn = document.getElementById("themeToggle");

    const notificationBtn = document.getElementById("notificationBtn");

    const roadmapBtn = document.getElementById("roadmapBtn");

    const searchInput = document.getElementById("searchInput");

    const clock = document.getElementById("clock");

    const footer = document.querySelector("#footer p");

    const heroTitle = document.querySelector(".hero-text h1");

    const heroDescription = document.querySelector(".hero-text p");

    const counters = document.querySelectorAll(".counter");

    const progressBars = document.querySelectorAll(".progress-fill");



    /*==============================================
        THEME
    ==============================================*/

    function loadTheme() {

        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light") {

            body.classList.add("light");

            if (themeBtn) {

                themeBtn.innerHTML =
                '<i class="fa-solid fa-sun"></i>';

            }

        }

    }

    loadTheme();



    function toggleTheme() {

        body.classList.toggle("light");

        const isLight = body.classList.contains("light");

        localStorage.setItem(

            "theme",

            isLight ? "light" : "dark"

        );

        if (themeBtn) {

            themeBtn.innerHTML = isLight

            ? '<i class="fa-solid fa-sun"></i>'

            : '<i class="fa-solid fa-moon"></i>';

        }

    }

    if(themeBtn){

        themeBtn.addEventListener("click",toggleTheme);

    }



    /*==============================================
        LIVE CLOCK
    ==============================================*/

    function updateClock(){

        if(!clock) return;

        const now = new Date();

        const h = String(now.getHours()).padStart(2,"0");

        const m = String(now.getMinutes()).padStart(2,"0");

        const s = String(now.getSeconds()).padStart(2,"0");

        clock.textContent = `${h}:${m}:${s}`;

    }

    updateClock();

    setInterval(updateClock,1000);



    /*==============================================
        HERO GREETING
    ==============================================*/

    function updateGreeting(){

        if(!heroTitle || !heroDescription) return;

        const hour = new Date().getHours();

        let greet="";

        if(hour<12){

            greet="🌅 Good Morning";

        }

        else if(hour<17){

            greet="☀️ Good Afternoon";

        }

        else{

            greet="🌙 Good Evening";

        }

        heroTitle.innerHTML =

        `Welcome Back, <span>Developer</span> 👋`;

        heroDescription.innerHTML =

        `${greet}! Build amazing projects, improve your coding skills and become a better developer every day.`;

    }

    updateGreeting();



    /*==============================================
        COUNTER ANIMATION
    ==============================================*/

    counters.forEach(counter=>{

        const target = Number(counter.dataset.target);

        let value = 0;

        const speed = target/120;

        function animate(){

            value += speed;

            if(value<target){

                counter.textContent =

                Math.floor(value).toLocaleString();

                requestAnimationFrame(animate);

            }

            else{

                counter.textContent =

                target.toLocaleString();

            }

        }

        animate();

    });



    /*==============================================
        PROGRESS BAR
    ==============================================*/

    progressBars.forEach(bar=>{

        const width =

        window.getComputedStyle(bar).width;

        bar.style.width="0";

        setTimeout(()=>{

            bar.style.transition="width 1.5s ease";

            bar.style.width=width;

        },400);

    });



    /*==============================================
        FOOTER
    ==============================================*/

    if(footer){

        footer.innerHTML =

        `© ${new Date().getFullYear()} DevLaunch AI | Built with ❤️ using HTML, CSS & JavaScript`;

    }
    /*==============================================
        TODO LIST (LocalStorage)
    ==============================================*/

    const todoChecks = document.querySelectorAll(".todo-check");

    function loadTodo() {

        const saved = JSON.parse(localStorage.getItem("todoState"));

        if (!saved) return;

        todoChecks.forEach((check, index) => {

            if (saved[index] !== undefined) {

                check.checked = saved[index];

            }

        });

    }

    function saveTodo() {

        const state = [];

        todoChecks.forEach(check => {

            state.push(check.checked);

        });

        localStorage.setItem(

            "todoState",

            JSON.stringify(state)

        );

    }

    loadTodo();



    /*==============================================
        TASK COUNTER
    ==============================================*/

    function updateTaskCounter() {

        const total = todoChecks.length;

        const completed =

            document.querySelectorAll(

                ".todo-check:checked"

            ).length;

        console.log(

            `Tasks Completed : ${completed}/${total}`

        );

    }

    updateTaskCounter();



    /*==============================================
        TOAST MESSAGE
    ==============================================*/

    function showToast(message) {

        const toast = document.createElement("div");

        toast.className = "toast";

        toast.textContent = message;

        Object.assign(toast.style, {

            position: "fixed",

            right: "30px",

            bottom: "30px",

            background: "#2563eb",

            color: "#fff",

            padding: "14px 22px",

            borderRadius: "12px",

            fontWeight: "600",

            opacity: "0",

            transition: ".4s",

            zIndex: "99999",

            boxShadow: "0 12px 25px rgba(0,0,0,.25)"

        });

        document.body.appendChild(toast);

        setTimeout(() => {

            toast.style.opacity = "1";

        }, 100);

        setTimeout(() => {

            toast.style.opacity = "0";

            setTimeout(() => {

                toast.remove();

            }, 400);

        }, 2500);

    }



    /*==============================================
        TODO EVENTS
    ==============================================*/

    todoChecks.forEach(check => {

        check.addEventListener("change", () => {

            saveTodo();

            updateTaskCounter();

            showToast("✅ Task Updated");

        });

    });



    /*==============================================
        SEARCH PROJECT
    ==============================================*/

    const projects =

        document.querySelectorAll(".project");

    if (searchInput) {

        searchInput.addEventListener("keyup", () => {

            const keyword =

                searchInput.value.toLowerCase();

            projects.forEach(project => {

                const text =

                    project.innerText.toLowerCase();

                if (text.includes(keyword)) {

                    project.style.display = "block";

                }

                else {

                    project.style.display = "none";

                }

            });

        });

    }



    /*==============================================
        ROADMAP BUTTON
    ==============================================*/

    if (roadmapBtn) {

        roadmapBtn.addEventListener("click", () => {

            showToast(

                "🚀 AI Career Roadmap Coming Soon"

            );

        });

    }



    /*==============================================
        NOTIFICATION BUTTON
    ==============================================*/

    if (notificationBtn) {

        notificationBtn.addEventListener("click", () => {

            showToast(

                "🔔 You have no new notifications."

            );

        });

    }



    /*==============================================
        KEYBOARD SHORTCUT
    ==============================================*/

    document.addEventListener("keydown", (e) => {

        if (

            e.ctrlKey &&

            e.key.toLowerCase() === "d"

        ) {

            e.preventDefault();

            toggleTheme();

        }

    });



    /*==============================================
        AUTO SAVE
    ==============================================*/

    window.addEventListener("beforeunload", () => {

        saveTodo();

    });



    console.log("✅ Productivity Module Loaded");
        /*==============================================
        SCROLL REVEAL ANIMATION
    ==============================================*/

    const revealItems = document.querySelectorAll(

        ".profile-card, .skills-card, .ai-card, .github-card, .projects-card, .todo-card, .clock-card, .weather-card, .achievement-card, .analytics-card"

    );

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform = "translateY(0)";

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    revealItems.forEach(item => {

        item.style.opacity = "0";

        item.style.transform = "translateY(40px)";

        item.style.transition = "all .8s ease";

        observer.observe(item);

    });



    /*==============================================
        ANALYTICS BAR ANIMATION
    ==============================================*/

    const bars = document.querySelectorAll(".bar");

    bars.forEach(bar => {

        const finalHeight = bar.style.height;

        bar.style.height = "0";

        setTimeout(() => {

            bar.style.transition = "height 1.4s ease";

            bar.style.height = finalHeight;

        }, 500);

    });



    /*==============================================
        BUTTON RIPPLE EFFECT
    ==============================================*/

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            const rect = this.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.width = size + "px";

            ripple.style.height = size + "px";

            ripple.style.position = "absolute";

            ripple.style.left =

                e.clientX - rect.left - size / 2 + "px";

            ripple.style.top =

                e.clientY - rect.top - size / 2 + "px";

            ripple.style.borderRadius = "50%";

            ripple.style.background =

                "rgba(255,255,255,.35)";

            ripple.style.pointerEvents = "none";

            ripple.style.transform = "scale(0)";

            ripple.style.animation =

                "rippleEffect .6s linear";

            this.style.position = "relative";

            this.style.overflow = "hidden";

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });



    /*==============================================
        RIPPLE CSS
    ==============================================*/

    const rippleStyle = document.createElement("style");

    rippleStyle.innerHTML = `

    @keyframes rippleEffect{

        0%{

            transform:scale(0);

            opacity:.6;

        }

        100%{

            transform:scale(4);

            opacity:0;

        }

    }

    `;

    document.head.appendChild(rippleStyle);



    /*==============================================
        PROFILE IMAGE EFFECT
    ==============================================*/

    const profileImage =

        document.getElementById("developerImage");

    if (profileImage) {

        profileImage.addEventListener(

            "mouseenter",

            () => {

                profileImage.style.transform =

                    "scale(1.05) rotate(3deg)";

                profileImage.style.transition =

                    ".4s";

            }

        );

        profileImage.addEventListener(

            "mouseleave",

            () => {

                profileImage.style.transform =

                    "scale(1)";

            }

        );

    }



    /*==============================================
        FLOATING CARD EFFECT
    ==============================================*/

    const floatingCard =

        document.querySelector(".floating-card");

    if (floatingCard) {

        floatingCard.addEventListener(

            "mouseenter",

            () => {

                floatingCard.style.transform =

                    "translateY(-12px) scale(1.04)";

            }

        );

        floatingCard.addEventListener(

            "mouseleave",

            () => {

                floatingCard.style.transform =

                    "translateY(0) scale(1)";

            }

        );

    }



    /*==============================================
        PAGE LOADED EFFECT
    ==============================================*/

    window.addEventListener("load", () => {

        document.body.classList.add("loaded");

    });



    console.log("✨ Animation Module Loaded");
        /*==============================================
        LIVE DATE
    ==============================================*/

    const dateElement = document.getElementById("currentDate");

    function updateDate() {

        if (!dateElement) return;

        const today = new Date();

        const options = {

            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"

        };

        dateElement.textContent =
            today.toLocaleDateString("en-US", options);

    }

    updateDate();



    /*==============================================
        WEATHER PLACEHOLDER
    ==============================================*/

    const weatherTemp =
        document.getElementById("weatherTemp");

    const weatherCity =
        document.getElementById("weatherCity");

    if (weatherTemp) {

        weatherTemp.textContent = "29°C";

    }

    if (weatherCity) {

        weatherCity.textContent = "Kolkata, India";

    }



    /*==============================================
        PAGE VISIT COUNTER
    ==============================================*/

    let visits =
        Number(localStorage.getItem("devlaunchVisits")) || 0;

    visits++;

    localStorage.setItem(

        "devlaunchVisits",

        visits

    );

    console.log(`👀 Total Visits : ${visits}`);



    /*==============================================
        PERFORMANCE INFO
    ==============================================*/

    window.addEventListener("load", () => {

        setTimeout(() => {

            console.log("⚡ Dashboard Loaded Successfully");

        }, 500);

    });



    /*==============================================
        DISABLE IMAGE DRAG
    ==============================================*/

    document.querySelectorAll("img").forEach(img => {

        img.draggable = false;

    });



    /*==============================================
        DISABLE RIGHT CLICK
    ==============================================*/

    document.addEventListener("contextmenu", e => {

        e.preventDefault();

    });



    /*==============================================
        SAFE TEXT SELECTION
    ==============================================*/

    document.addEventListener("selectstart", e => {

        if (

            e.target.tagName !== "INPUT" &&

            e.target.tagName !== "TEXTAREA"

        ) {

            e.preventDefault();

        }

    });



    /*==============================================
        SMOOTH SCROLL
    ==============================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(

                this.getAttribute("href")

            );

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });



    /*==============================================
        FINAL LOGS
    ==============================================*/

    console.log("===================================");

    console.log("🚀 DevLaunch AI Dashboard");

    console.log("Version : 3.0");

    console.log("Status : Production Ready");

    console.log("Author : Sumouna Ghosh");

    console.log("JavaScript Loaded Successfully");

    console.log("===================================");

});