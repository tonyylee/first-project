const questionParentDiv= document.getElementById("question");
const fuNo = document.getElementById("fuNo");
const ewNoBtn = document.getElementById("ew-no-btn");

function ewNo(){
    questionParentDiv.style.display="none";
    fuNo.style.display="block";
}

const imSerious= document.getElementById("im-serious");

function iAmSerious(){
    fuNo.style.display="none";
    imSerious.style.display="block";
}

const seriously= document.getElementById("SERIOUSLY");

function catStareNo(){
    seriously.style.display="block";
    imSerious.style.display="none";
}

const seriouslyNo= document.getElementById("seriouslyno");

function didIStutter(){
    seriouslyNo.style.display="block";
    seriously.style.display="none";
}

const lastSlideNo= document.getElementById("lastslideno");

function toBCC(){
    seriouslyNo.style.display="none";
    lastSlideNo.style.display="block";
}

function backToHomePage(){
    lastSlideNo.style.display="none";
    questionParentDiv.style.display="block";
    fuNo.style.display="none";
}

/* for when they hit yes */

const yesBtn= document.getElementById("yes-btn");


yesBtn.addEventListener("click", () => {
    questionParentDiv.style.display="none";
    window.location.href="SP2.html";
})
