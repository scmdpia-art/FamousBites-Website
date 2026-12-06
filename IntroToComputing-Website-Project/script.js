/* ===== Challenge #12: How Tos (add-on) ===== */

/* How To: Slideshow */
(function () {
    var slides = document.querySelectorAll(".slide");
    if (slides.length === 0) { return; }
    var dots = document.querySelectorAll(".dot");
    var current = 0;
    var timer;

    var show = function (n) {
        current = (n + slides.length) % slides.length;
        for (var i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
            dots[i].className = "dot";
        }
        slides[current].style.display = "block";
        dots[current].className = "dot active";
    };

    // Move to the next slide automatically every 4 seconds
    var restart = function () {
        clearInterval(timer);
        timer = setInterval(function () { show(current + 1); }, 4000);
    };

    document.querySelector(".slide-prev").addEventListener("click", function () {
        show(current - 1);
        restart();
    });
    document.querySelector(".slide-next").addEventListener("click", function () {
        show(current + 1);
        restart();
    });
    for (var d = 0; d < dots.length; d++) {
        dots[d].addEventListener("click", function () {
            show(parseInt(this.getAttribute("data-slide"), 10));
            restart();
        });
    }
    show(0);
    restart();
})();

/* How To: Modal Image */
(function () {
    var photos = document.querySelectorAll(".recipe-photo");
    if (photos.length === 0) { return; }

    var modal = document.createElement("div");
    modal.className = "modal";
    var close = document.createElement("span");
    close.className = "modal-close";
    close.textContent = "\u00D7";
    var image = document.createElement("img");
    image.className = "modal-content";
    var caption = document.createElement("div");
    caption.className = "modal-caption";
    modal.appendChild(close);
    modal.appendChild(image);
    modal.appendChild(caption);
    document.body.appendChild(modal);

    var hide = function () { modal.style.display = "none"; };

    for (var i = 0; i < photos.length; i++) {
        photos[i].style.cursor = "zoom-in";
        photos[i].addEventListener("click", function () {
            image.src = this.src;
            image.alt = this.alt;
            caption.textContent = this.alt;
            modal.style.display = "flex";
        });
    }
    close.addEventListener("click", hide);
    modal.addEventListener("click", function (event) {
        if (event.target === modal) { hide(); }
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") { hide(); }
    });
})();

/* How To: Alerts */
(function () {
    var buttons = document.querySelectorAll(".closebtn");
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].addEventListener("click", function () {
            var box = this.parentElement;
            box.style.opacity = "0";
            setTimeout(function () { box.style.display = "none"; }, 600);
        });
    }
})();

/* How To: Loader */
(function () {
    var overlay = document.createElement("div");
    overlay.className = "loader-overlay";
    var spinner = document.createElement("div");
    spinner.className = "loader";
    overlay.appendChild(spinner);
    document.body.appendChild(overlay);

    var hidden = false;
    var hideLoader = function () {
        if (hidden) { return; }
        hidden = true;
        overlay.style.opacity = "0";
        setTimeout(function () { overlay.style.display = "none"; }, 500);
    };
    // Hide when the page has loaded (after a short pause so the spinner can be seen)
    window.addEventListener("load", function () { setTimeout(hideLoader, 600); });
    // Safety: never keep the spinner for more than 3 seconds
    setTimeout(hideLoader, 3000);
})();