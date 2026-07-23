sessionStorage.setItem("visitedReasons", "true");


const finalScreen = document.getElementById("finalScreen");
const backBtn = document.getElementById("backBtn");
const guide = document.getElementById("guide");

const reasons = [

"You staying back in college for me.",

"You meeting me even if it meant missing your attendance.",

"You sitting on my bike for the first time.",

"You resting your hand on my shoulder.",

"You feeding me dosa for the first time.",

"You giving me your tiffin box because I skipped breakfast.",

"You asking me to give you my plate to wash at Priya's house.",

"The day we went to Venkatapalem and the way you spoiled my proposal 😂.",

"The day we went to Tapovanam.",

"Our walk in Eco Park on the very first day.",

"The day after Tapovanam when I squeezed your ear.",

"You resting your head on my back.",

"You bringing bandages for my knuckles.",

"You eating chicken because I fed you.",

"Our arm wrestling battle.",

"When I held your foot to check your blister.",

"When I handed your sandals to you.",

"The way we make eye contact.",

"When you put kunkum on me.",

"The way you get jealous.",

"The way you think about my family.",

"The way you take care of me.",

"The way you command me.",

"The way you look at me.",

"Your beautiful eyes.",

"Your smile.",

"The way you care for everyone around you.",

"The way you behave like a little child sometimes.",

"The way you make me happy.",

"Our hug in Ratnadeep.",

"Our kiss in Ratnadeep.",

"When we fell off the bike.",

"The way you stayed with me during our last days of college.",

"Our first photo together.",

"You asking me to buy mascara.",

"Going 100 km/h on our last day together.",

"The way I got angry in Delight.",

"The way I defended you in Abhiruchi.",

"The way you rested your head on my shoulder on the last day.",

"Sitting separately in Eco Park on the last day.",

"The way you ask me for reassurance.",

"The way you want me to succeed.",

"The breakfast we shared on our last day.",

"Proposing to you in the White House.",

"The happiness on your face in Lifestyle.",

"The way we took turns choosing things in Lifestyle.",

"The way we watch everything together.",

"The way it's always 'Us vs Everyone Else.'",

"The way you scold me just like my mom.",

"The way you calm me whenever I'm angry or frustrated."

];

let current = 0;

const introScreen = document.getElementById("introScreen");
const reasonScreen = document.getElementById("reasonScreen");

const beginBtn = document.getElementById("beginBtn");

const reasonNumber = document.getElementById("reasonNumber");
const reasonText = document.getElementById("reasonText");
const remainingReasons = document.getElementById("remainingReasons");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function showReason(){

    reasonNumber.innerHTML = `❤️ Reason #${current+1} ❤️`;

    reasonText.innerHTML = reasons[current];

    const remaining = reasons.length-current-1;

    if(remaining===0){

        remainingReasons.innerHTML="This is the final reason ❤️";

        nextBtn.innerHTML="One Last Thing ❤️";

    }

    else{

        remainingReasons.innerHTML=`${remaining} more reasons waiting... ❤️`;

        nextBtn.innerHTML="Next ▶";

    }

    prevBtn.disabled=(current===0);

}

beginBtn.onclick = () => {

    // Hide the speech bubble
    document.getElementById("speechBubble").style.display = "none";

    // Hide introduction
    introScreen.style.display = "none";

    // Show reasons
    reasonScreen.style.display = "block";

    // Change character image
    document.getElementById("guide").src = "../Assets/Images/Heart sticker.webp";

    showReason();

};

nextBtn.onclick=()=>{

    if(current<reasons.length-1){

        current++;

        showReason();

    }

    else{

    // Change the character image
    guide.src = "../Assets/Images/Boquet.webp";

    // Hide the reasons screen
    reasonScreen.style.display = "none";

    // Show the final message
    finalScreen.style.display = "block";

}

};

prevBtn.onclick=()=>{

    if(current>0){

        current--;

        showReason();

    }

};


backBtn.addEventListener("click", () => {

    window.location.href = "../Pages/Surprise.html";

});