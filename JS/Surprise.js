const apologyCard = document.getElementById("apologyCard");
const loveLetterCard = document.getElementById("loveLetterCard");
const reasonsCard = document.getElementById("reasonsCard");

const dialogue = document.getElementById("dialogue");
const speechBubble = document.getElementById("speechBubble");
const guide = document.getElementById("guide");

const dialogues = [

    "I've got three special surprises for you ❤️",

    "Each one hides something from my heart.",

    "Choose whichever you'd like to open first 😊"

];

let index = 0;

/* -------------------- Show Cards -------------------- */

function showCard(card){

    card.style.opacity = "1";
    card.style.transform = "translateY(0)";

}

/* -------------------- Dialogue -------------------- */

function showDialogue(){

    dialogue.textContent = dialogues[index];

    index++;

    if(index < dialogues.length){

        setTimeout(showDialogue,3000);

    }

    else{

        setTimeout(()=>{

            speechBubble.style.opacity="0";
            speechBubble.style.transform="translateY(-20px)";

            setTimeout(()=>{

                speechBubble.style.display="none";

                guide.src="../Assets/Images/korean-heart.webp";

                showCard(apologyCard);

                setTimeout(()=>{

                    showCard(loveLetterCard);

                },400);

                setTimeout(()=>{

                    showCard(reasonsCard);

                },800);

                // Remember that the user has already seen the dialogues
                sessionStorage.setItem("surpriseVisited","true");

            },600);

        },2000);

    }

}

/* -------------------- First Visit Check -------------------- */

const alreadyVisited = sessionStorage.getItem("surpriseVisited");

if(alreadyVisited === "true"){

    speechBubble.style.display="none";

    guide.src="../Assets/Images/korean-heart.webp";

    showCard(apologyCard);
    showCard(loveLetterCard);
    showCard(reasonsCard);

}
else{

    setTimeout(showDialogue,1000);

}

/* -------------------- Card Redirections -------------------- */

apologyCard.addEventListener("click",()=>{

    window.location.href="../Pages/Apology.html";

});

loveLetterCard.addEventListener("click",()=>{

    window.location.href="../Pages/Letter.html";

});

reasonsCard.addEventListener("click",()=>{

    window.location.href="../Pages/Reasons.html";

});

const homeBtn = document.getElementById("homeBtn");

const apologyVisited = sessionStorage.getItem("visitedApology");
const letterVisited = sessionStorage.getItem("visitedLetter");
const reasonsVisited = sessionStorage.getItem("visitedReasons");

if(
    apologyVisited === "true" &&
    letterVisited === "true" &&
    reasonsVisited === "true"
){

    homeBtn.style.display = "block";

}


homeBtn.addEventListener("click", () => {

    window.location.href = "../index.html";

});