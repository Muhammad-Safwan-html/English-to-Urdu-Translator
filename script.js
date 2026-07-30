document.addEventListener("DOMContentLoaded", () => {
    const translateBtn = document.getElementById("translateBtn");

    translateBtn.addEventListener("click", translateText);
});

async function translateText() {

    const text = document.getElementById("inputText").value;
    const outputArea = document.getElementById("output");

    if (!text.trim()) {
        alert("Please enter some text to translate.");
        return;
    }

    outputArea.value = "Translating...";

    try {

        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ur`
        );

        const data = await response.json();

        if (data.responseData && data.responseData.translatedText) {
            outputArea.value = data.responseData.translatedText;
        } else {
            outputArea.value = "Translation error. Please try again.";
        }

    } catch (error) {
        console.error(error);
        outputArea.value = "Failed to connect to the translation service.";
    }
}