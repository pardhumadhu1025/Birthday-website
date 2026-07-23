// ===========================================
// PASSWORD CONFIGURATION
// ===========================================

const CORRECT_PASSWORD = "250426";


// ===========================================
// VARIABLES
// ===========================================

let enteredPassword = "";

const passwordBoxes = document.querySelectorAll(".password-box");
const keys = document.querySelectorAll(".key");
const message = document.getElementById("message");
const passwordContainer = document.querySelector(".password-container");

const foxImage = document.getElementById("foxImage");

const FOX_OPEN = "Assets/Images/fox-eyes-open.webp";
const FOX_CLOSED = "Assets/Images/fox-eyes-closed.webp";


// ===========================================
// BUTTON EVENTS
// ===========================================

keys.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.textContent.trim();

        handleKeyPress(value);

    });

});


// ===========================================
// HANDLE BUTTON PRESS
// ===========================================

function handleKeyPress(value){

    // -------------------------
    // BACKSPACE
    // -------------------------

    if(value === "⌫"){

        enteredPassword = enteredPassword.slice(0,-1);

        updatePasswordBoxes();

        clearMessage();

        return;

    }

    // -------------------------
    // SUBMIT
    // -------------------------

    if(value === "✓"){

    if(enteredPassword.length < 6){

        showMessage("Please enter all 6 digits.");

        return;

    }

    if(enteredPassword === CORRECT_PASSWORD){

    successAnimation();

}

    else{

        wrongPassword();

    }

    return;

}

    // -------------------------
    // NUMBER BUTTONS
    // -------------------------

    if(enteredPassword.length >= 6){

        return;

    }

    enteredPassword += value;

    updatePasswordBoxes();

    clearMessage();

}


// ===========================================
// UPDATE PASSWORD BOXES
// ===========================================

function updatePasswordBoxes(){

    passwordBoxes.forEach((box,index)=>{

        if(index < enteredPassword.length){

            box.textContent = "●";

        }

        else{

            box.textContent = "";

        }

    });

}


// ===========================================
// MESSAGE FUNCTIONS
// ===========================================

function showMessage(text){

    message.textContent = text;

}

function clearMessage(){

    message.textContent = "";

}

// ===========================================
// WRONG PASSWORD
// ===========================================

function wrongPassword(){

    showMessage("No baby, try again!!! ❤️");

    passwordContainer.classList.add("shake");

    setTimeout(() => {

        passwordContainer.classList.remove("shake");

    },450);

    enteredPassword = "";

    updatePasswordBoxes();

}

// ===========================================
// FOX BLINKING
// ===========================================

function blinkFox() {

    // Close eyes
    foxImage.src = FOX_CLOSED;

    // Open eyes after 150ms
    setTimeout(() => {

        foxImage.src = FOX_OPEN;

    }, 150);

}
// Blink every 3.5 seconds

setInterval(blinkFox, 950);


// ===========================================
// SUCCESS ANIMATION
// ===========================================

function successAnimation(){

    showMessage("You did it Bujjamma!!! ❤️");

    // Disable all buttons
    keys.forEach((button)=>{

        button.disabled = true;

    });

    // Wait before fading
    setTimeout(()=>{

        document.body.classList.add("fade-out");

    },1200);

    // Redirect
    setTimeout(()=>{

        window.location.href="Pages/Intro.html";

    },2200);

}