const pongalQuotes = [
    "பொங்கல் பண்டிகையின் இனிமை உங்கள் வாழ்வில் மகிழ்ச்சியையும் செழிப்பையும் நிரப்பட்டும்.",
];

function updateName() {
    const name = document.getElementById("userName").value;
    document.getElementById("liveName").textContent = name || "Friend";
}

function showWish() {
    const name = document.getElementById("userName").value.trim();
    const wishBox = document.getElementById("wishMessage");

    if (name === "") {
        wishBox.innerHTML = "🌼 Please enter your name to receive Pongal wishes 🌼";
        return;
    }

    const randomQuote = pongalQuotes[Math.floor(Math.random() * pongalQuotes.length)];

    wishBox.innerHTML = `
        🌾 <span style="color:#c0392b;">${name}</span>,<br>
        ${randomQuote}<br><br>
        🎉 Happy Pongal! 🎉
    `;
}
