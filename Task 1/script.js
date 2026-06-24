const filterButtons = document.querySelectorAll(".filters button");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (
                filter === "all" ||
                item.classList.contains(filter)
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

/* Lightbox */

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const images = document.querySelectorAll(".gallery-item img");

let currentIndex = 0;

images.forEach((img, index) => {

    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("show");
    });
});

function showImage() {
    lightboxImg.src = images[currentIndex].src;
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
});

prevBtn.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + images.length) %
        images.length;
    showImage();
});

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", e => {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

/* Keyboard Navigation */

document.addEventListener("keydown", e => {

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") {
        nextBtn.click();
    }

    if (e.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (e.key === "Escape") {
        closeBtn.click();
    }
});