let images = ["education.jpg", "healthcare.jpg", "protection.jpg"];

let i = 0;

function nextImage() {
    i = i + 1;

    if (i == 3) {
        i = 0;
    }

    document.getElementById("sliderImage").src = images[i];
}

function prevImage() {
    i = i - 1;

    if (i == -1) {
        i = 2;
    }

    document.getElementById("sliderImage").src = images[i];
}