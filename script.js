
function upDate(element) {
    let img = element.querySelector("img");
    let preview = document.getElementById("image");

    preview.style.backgroundImage = "url('" + img.src + "')";
    preview.style.backgroundColor = "rgba(0, 0, 0, 0.45)";
    preview.textContent = img.alt;

    console.log("Image selected: " + img.alt);
}

function unDo() {
    let preview = document.getElementById("image");

    preview.style.backgroundImage = "none";
    preview.style.backgroundColor = "#14213d";
    preview.textContent =
        "Hover over or focus on an image below to display it here.";

    console.log("Gallery reset");
}

function addTabFocus() {
    let figures = document.querySelectorAll(".gallery figure");

    console.log("Page loaded successfully");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");

        console.log("Tabindex added to figure " + (i + 1));
    }
}
