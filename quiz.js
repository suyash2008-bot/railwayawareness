// Quiz JavaScript

// Checks one question: returns 1 if correct, otherwise 0
function checkAnswer(number, correct) {
    const message = document.getElementById("msg" + number);
    const rightOption = document.getElementById("q" + number + correct);

    if (rightOption.checked === true) {
        message.innerHTML = "Correct!";
        message.className = "correct";
        return 1;
    }

    // The text of the label that holds the correct radio button
    message.innerHTML = "Wrong. Correct answer: " + rightOption.parentNode.textContent;
    message.className = "wrong";
    return 0;
}

function checkQuiz() {
    const player = document.getElementById("player").value;
    const result = document.getElementById("result");

    // RegExp: name may contain only letters and spaces
    const namePattern = /^[A-Za-z][A-Za-z ]*$/;
    if (namePattern.test(player) === false) {
        result.innerHTML = "<span class='wrong'>Please enter a name using letters only.</span>";
        return;
    }

    let score = 0;
    score += checkAnswer(1, "b");
    score += checkAnswer(2, "c");
    score += checkAnswer(3, "a");
    score += checkAnswer(4, "b");
    score += checkAnswer(5, "c");
    score += checkAnswer(6, "a");
    score += checkAnswer(7, "b");
    score += checkAnswer(8, "b");
    score += checkAnswer(9, "c");
    score += checkAnswer(10, "a");

    const total = 10;
    const percent = (score / total) * 100;
    let remark = "";

    if (percent >= 80) {
        remark = "Excellent! You are a safe passenger.";
    } else if (percent >= 50) {
        remark = "Good, but read the rules once more.";
    } else {
        remark = "Please study the rules and try again.";
    }

    const date = new Date();

    result.innerHTML = "<h3>Result of " + player + "</h3>" +
        "<p>Score: <b>" + score + " / " + total + "</b> (" + percent + "%)</p>" +
        "<p>" + remark + "</p>" +
        "<p><i>Date: " + date.toDateString() + "</i></p>";

    alert("Your score is " + score + " out of " + total);
}

// Removes old messages when Try Again is clicked
function clearQuiz() {
    document.getElementById("result").innerHTML = "Your result will appear here.";
    document.getElementById("msg1").innerHTML = "";
    document.getElementById("msg2").innerHTML = "";
    document.getElementById("msg3").innerHTML = "";
    document.getElementById("msg4").innerHTML = "";
    document.getElementById("msg5").innerHTML = "";
    document.getElementById("msg6").innerHTML = "";
    document.getElementById("msg7").innerHTML = "";
    document.getElementById("msg8").innerHTML = "";
    document.getElementById("msg9").innerHTML = "";
    document.getElementById("msg10").innerHTML = "";
}
