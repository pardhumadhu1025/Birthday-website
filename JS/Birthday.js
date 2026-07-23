// ===========================================
// ELEMENTS
// ===========================================

const characterImage = document.getElementById("characterImage");

const bubble = document.querySelector(".speech-bubble");

const dialogueText = document.getElementById("dialogueText");

const flameImage = document.getElementById("flameImage");

const smokeImage = document.getElementById("smokeImage");

const blowButton = document.getElementById("blowButton");

const nextButton = document.getElementById("nextButton");

const birthdayAudio = document.getElementById("birthdayAudio");

const finalCharacterImage =
document.getElementById("finalCharacterImage");

// ===========================================
// SHOW SPEECH BUBBLE
// ===========================================

function showBubble(){

    bubble.classList.add("show");

    showDialogue();

}

// ===========================================
// SHOW DIALOGUE
// ===========================================

// ===========================================
// SHOW DIALOGUE
// ===========================================

function showDialogue(){

    characterImage.src = dialogues[currentDialogue].image;

    dialogueText.textContent = dialogues[currentDialogue].text;

    // If this isn't the last dialogue...
    if(currentDialogue < dialogues.length - 1){

        setTimeout(nextDialogue, dialogues[currentDialogue].duration);

    }

    else{

        // Last dialogue finished
        setTimeout(showBlowButton, dialogues[currentDialogue].duration);

    }

}


window.addEventListener("load", () => {

    showBubble();

});

const dialogues = [

    {

        image:"../Assets/Images/standing sticker.webp",

        text:"Happy Birthday Bangaru thalli ❤️",

        duration:2000

    },

    {

        image:"../Assets/Images/Blow-candles.webp",

        text:"Close your eyes... make a wish and blow the candles 💕",

        duration:2500

    }

];

let currentDialogue = 0;

window.addEventListener("load", () => {

    showBubble();

});

// ===========================================
// NEXT DIALOGUE
// ===========================================

function nextDialogue(){

    bubble.classList.remove("show");

    setTimeout(() => {

        currentDialogue++;

        bubble.classList.add("show");

        showDialogue();

    },350);

}

// ===========================================
// SHOW BLOW BUTTON
// ===========================================

function showBlowButton(){

    blowButton.style.opacity = "1";

    blowButton.style.pointerEvents = "auto";

    blowButton.style.transform =
        "translateX(-50%) translateY(0)";

}

// ===========================================
// BLOW BUTTON
// ===========================================

// ===========================================
// BLOW BUTTON
// ===========================================

blowButton.addEventListener("click", () => {


    // Disable button after first click
    blowButton.disabled = true;


    // Change button text
    blowButton.textContent =
    "Making a Wish... ✨";


    // 1. Remove flame
    flameImage.style.opacity = "0";



    // 2. Show smoke after flame disappears
    setTimeout(()=>{


        smokeImage.style.opacity = "1";


    },300);



    // 3. Play audio

    birthdayAudio.currentTime = 0;

    birthdayAudio.play();



});

birthdayAudio.addEventListener("ended", () => {


    // Remove smoke after audio finishes

    smokeImage.style.opacity = "0";



    setTimeout(()=>{


        bubble.classList.remove("show");



        setTimeout(()=>{


            // Hide old character

characterImage.style.display="none";
finalCharacterImage.style.display="block";

characterImage.classList.add("final-character");



            // Change dialogue

            dialogueText.textContent =
            "Hope all your wishes come true, Ammulu ❤️";



            bubble.classList.add("show");



            // Show next button

            nextButton.style.opacity = "1";

            nextButton.style.pointerEvents = "auto";

            nextButton.style.transform =
            "translateY(0)";



        },400);



    },500);



});


nextButton.addEventListener("click", () => {

    document.body.classList.add("fade-out");

    setTimeout(() => {

        window.location.href = "../Pages/Surprise.html";

    }, 1000);

});