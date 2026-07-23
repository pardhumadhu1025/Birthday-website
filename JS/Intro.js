// ===========================================
// ELEMENTS
// ===========================================

const character = document.querySelector(".character-container");
const bubble = document.querySelector(".speech-bubble");
const guideImage = document.getElementById("guideCharacter");
const dialogueText = document.getElementById("dialogueText");
const nextButton = document.getElementById("nextButton");


// ===========================================
// DIALOGUES
// ===========================================

const dialogues = [

    {
        image: "../Assets/Images/standing sticker.webp",
        text: "Vachesava ammulu, naa bangaru kondave nuwu ❤️",
        duration: 2500
    },

    {
        image: "../Assets/Images/Laughing sticker.webp",
        text: "Anukunna dhani kanna fast gane crack chesav...hahaha.",
        duration: 2500
    },

    {
        image: "../Assets/Images/Waving sticker.webp",
        text: "Ok ok sorry. Oorike annanu le amma, neeku chaala choopinchali, naatho raa thvaraga",
        duration: 1000
    }

];

let currentDialogue = 0;

// ===========================================
// START ANIMATION
// ===========================================

window.addEventListener("load", () => {

    slideCharacter();

});


// ===========================================
// CHARACTER SLIDE
// ===========================================

function slideCharacter(){

    character.style.transition = "left 1.5s ease";

    character.style.left = "35%";

    character.style.transform = "translateX(-50%)";

    // Wait until the slide finishes
    setTimeout(() => {

        showBubble();

    }, 1700);

}

// ===========================================
// SHOW SPEECH BUBBLE
// ===========================================

function showBubble(){

    bubble.classList.add("show");

    showDialogue();

}

// ===========================================
// SHOW DIALOGUES
// ===========================================

function showDialogue(){

    // Update image
    guideImage.src = dialogues[currentDialogue].image;

    // Update text
    dialogueText.textContent = dialogues[currentDialogue].text;

    // If this is the last dialogue...
    if(currentDialogue === dialogues.length - 1){

        setTimeout(nextDialogue, dialogues[currentDialogue].duration);

        return;

    }

    // Wait before next dialogue
    setTimeout(nextDialogue,2500);

}

// ===========================================
// NEXT DIALOGUE
// ===========================================

function nextDialogue(){

    bubble.classList.remove("show");

    setTimeout(()=>{

        currentDialogue++;

        guideImage.src = dialogues[currentDialogue].image;

        dialogueText.textContent = dialogues[currentDialogue].text;

        bubble.classList.add("show");

        if(currentDialogue < dialogues.length - 1){

            setTimeout(nextDialogue, dialogues[currentDialogue].duration);

        }

        else{

            setTimeout(showButton,4500);

        }

    },350);

}

// ===========================================
// SHOW BUTTON
// ===========================================

function showButton(){

    nextButton.style.opacity = "1";

    nextButton.style.pointerEvents = "auto";

    nextButton.style.transform = "translateX(-50%) translateY(0)";

}



// ===========================================
// BUTTON REDIRECTION
// ===========================================

nextButton.addEventListener("click", () => {

    document.body.classList.add("fade-out");

    setTimeout(() => {

        window.location.href = "../Pages/Birthday.html";

    }, 1000);

});