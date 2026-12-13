let speech = new SpeechSynthesisUtterance();

function voice() {

    let text = document.getElementById("content").value;

    if (text.trim() === "") {
        alert("Please enter some text");
        return;
    }

    speech.text = text;

    window.speechSynthesis.speak(speech);
}

function pauseSpeech() {

    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
    }

}

function resumeSpeech() {

    if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
    }

}

function stopSpeech() {

    window.speechSynthesis.cancel();

}