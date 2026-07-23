sessionStorage.setItem("visitedApology", "true");

const letter = document.getElementById("letterHover");
const panel = document.getElementById("letterPanel");

let isOpen = false;

letter.addEventListener("click", () => {

    if (!isOpen) {

        panel.style.transform = "translateY(-50%) scaleX(1)";
        panel.style.opacity = "1";
        isOpen = true;

    } else {

        panel.style.transform = "translateY(-50%) scaleX(0)";
        panel.style.opacity = "0";
        isOpen = false;

    }

});


const forgiveBtn = document.getElementById("forgiveBtn");

forgiveBtn.addEventListener("click", () => {

    window.location.href = "../Pages/Surprise.html";

});