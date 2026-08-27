const affirmations = [
    "You are capable of amazing things.",
    "Believe in yourself and all that you are.",
    "Every day is a new opportunity to grow and shine.",
    "Your potential is limitless.",
    "You are strong, resilient, and brave.",
    "Embrace the journey and trust the process.",
    "You are worthy of all good things.",
    "Today is a great day to start something new.",
    "Your positive thoughts create positive outcomes.",
    "You are in charge of your happiness."
];

const affirmationText = document.getElementById('affirmation-text');
const generateBtn = document.getElementById('generate-btn');

function getRandomAffirmation() {
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    return affirmations[randomIndex];
}

function displayAffirmation() {
    affirmationText.textContent = getRandomAffirmation();
}

// Display an affirmation on page load
displayAffirmation();

// Add event listener to the button
generateBtn.addEventListener('click', displayAffirmation);
