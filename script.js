// Common JavaScript used by all pages

// Opens another web page when a button is clicked
function openPage(pageName) {
    window.location.href = pageName;
}

// Shows today's date on the home page
function showDate() {
    const today = new Date();
    const box = document.getElementById("today");
    if (box !== null) {
        box.innerHTML = "<b>Today:</b> " + today.toDateString();
    }
}

// Position of the train from the left side (in pixels)
let trainX = 0;

// Moves the train a little to the left
function moveTrain() {
    const track = document.getElementById("track");

    trainX -= 5;

    // After the whole train leaves, it enters again from the right
    if (trainX < -2290) { // 2290 is the train width
        trainX = track.offsetWidth;
    }

    document.getElementById("train").style.marginLeft = trainX + "px";
}

// Runs moveTrain() again and again, every 20 milliseconds
function startTrain() {
    const track = document.getElementById("track");
    if (track !== null) {
        trainX = 60; // the engine is visible when the page opens
        moveTrain();
        setInterval(moveTrain, 20);
    }
}

// Runs after the page has loaded
function startSite() {
    showDate();
    startTrain();
}

window.onload = startSite;

// Thank-you message for the suggestion form
function sendSuggestion() {
    const userName = document.getElementById("sname").value;
    const topic = document.getElementById("topic").value;
    document.getElementById("thanks").textContent =
        "Thank you " + userName + " for your suggestion on " + topic + ".";
}
