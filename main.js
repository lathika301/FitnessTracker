const mainText = "DO YOGA TODAY FOR A BETTER TOMORROW";
let i = 0;

function typeMainHeading() {
    if (i <= mainText.length) {
        document.getElementById("typingText").innerHTML = mainText.slice(0, i);
        i++;
        setTimeout(typeMainHeading, 150);
    }
}

typeMainHeading();

const phrases = ["Reduce Stress", "Improve Flexibility", "Find Inner Peace", "Feel Energized"];
let phraseIndex = 0;

function changeText() {
    const textElement = document.getElementById("changingText");

    textElement.classList.remove("show");

    setTimeout(() => {
        textElement.innerText = phrases[phraseIndex];
        textElement.classList.add("show");
        phraseIndex = (phraseIndex + 1) % phrases.length;
    }, 100); // Short delay to reset animation

    setTimeout(changeText, 2500); // Change every 2.5 seconds
}

changeText();

