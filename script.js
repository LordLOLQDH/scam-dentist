// 1. Live-Gebührenzähler
let liveSchulden = 49.90;

setInterval(() => {
    liveSchulden += 1.50;
    document.getElementById('live-debt').innerText = liveSchulden.toFixed(2) + " €";
}, 1000);

function scrollSteuer() {
    liveSchulden += 0.25;
    document.getElementById('live-debt').innerText = liveSchulden.toFixed(2) + " €";
}

// 2. Scam Gewinnspiel Popup
let xFlucht = 0;
function xFluechtet(btn) {
    if (xFlucht < 5) {
        btn.style.transform = `translate(${(Math.random() - 0.5) * 180}px, ${(Math.random() - 0.5) * 120}px)`;
        xFlucht++;
    }
}

function xGeklickt() {
    alert("❌ FEHLER: Das Schließen des Fensters kostet 199,00 € Stornogebühr!");
    liveSchulden += 199.00;
    document.getElementById('scam-popup').style.display = 'none';
}

function scamAnnehmen() {
    alert("🎉 VIELEN DANK! Wir haben soeben 4.500,00 € von Ihrem Konto abgebucht. Bis gleich auf dem Folterstuhl!");
    liveSchulden += 4500.00;
    document.getElementById('scam-popup').style.display = 'none';
}

// 3. Weglaufender Termin-Button
let fluchtCounter = 0;
const sprueche = [
    "Netter Versuch!",
    "Zu langsam!",
    "Wir sind auf Mallorca!",
    "Rufen Sie lieber nicht an!",
    "Fehler 404: Lust nicht gefunden",
    "Fast erwischt... NICHT!"
];

function fluechteButton() {
    const btn = document.getElementById('runaway-btn');
    const x = (Math.random() - 0.5) * 420;
    const y = (Math.random() - 0.5) * 160;
    btn.style.transform = `translate(${x}px, ${y}px)`;
    btn.innerText = "🏃‍♂️ " + sprueche[fluchtCounter % sprueche.length];
    fluchtCounter++;
    if (fluchtCounter > 5) {
        document.getElementById('runaway-hint').innerText = "Geben Sie auf, Dr. Adam Kraus hat heute schon Feierabend gemacht.";
    }
}

function gefangen() {
    alert("🎉 GLÜCKWUNSCH! Ihr nächster freier Termin ist am: 31. Februar 2034 um 25:00 Uhr.");
}

// 4. Online Karies Scanner
function starteScan() {
    const res = document.getElementById('scan-result');
    res.style.color = "#d63031";
    res.innerHTML = "⏳ Scanne Gesicht über Webcam... Bitte nicht blinzeln...";
    setTimeout(() => {
        res.innerHTML = "🚨 KRITISCHER BEFUND: Wir haben 34 von 32 Zähnen mit extremem Karies entdeckt! Alle müssen sofort gezogen werden. Kostenpunkt: 8.999,00 € (Vorkasse).";
        liveSchulden += 299.00;
    }, 1500);
}

// 5. Fieser Cookie-Trick (Platz-Tausch + Zersplitterung + Selbst-Häkchen)
let cookieStage = 0;
function cookieTrick(btn) {
    const group = document.getElementById('cookie-btn-group');
    const acceptBtn = document.getElementById('accept-cookie-btn');

    if (cookieStage === 0) {
        group.insertBefore(acceptBtn, btn);
        btn.innerText = "Ups, daneben!";
        cookieStage++;
    } else if (cookieStage === 1) {
        group.insertBefore(btn, acceptBtn);
        btn.innerText = "Fast! Nochmal?";
        cookieStage++;
    } else {
        btn.outerHTML = `
            <button class="btn" style="padding: 0.5rem 1rem; font-size: 0.85rem; background: #ff4757;" onclick="cookieAkzeptiert()">Ja, sehr gerne!</button>
            <button class="btn" style="padding: 0.5rem 1rem; font-size: 0.85rem; background: #ffa502; color: #000;" onclick="cookieAkzeptiert()">Unbedingt akzeptieren!</button>
        `;
    }
}

function oeffneCookieSettings() {
    document.getElementById('cookie-modal').style.display = 'block';
}

function reCheck(checkbox) {
    setTimeout(() => {
        checkbox.checked = true;
        alert("⚠️ Diese Option ist für Ihre Zahngesundheit zwingend erforderlich!");
    }, 300);
}

function cookieAkzeptiert() {
    alert("🎉 Vielen Dank! Ihre Seele und Ihr Bankkonto gehören nun der Zahnkultur Münchingen.");
    document.getElementById('cookie').style.display = 'none';
    document.getElementById('cookie-modal').style.display = 'none';
}

function karteVerstecken(card) {
    card.style.opacity = "0.15";
    card.innerHTML = "<h3>🚫 Ups, weg!</h3><p>Kassenleistungen wurden leider vom Winde verweht. Bitte Privat-Rechner nutzen!</p>";
}

// 6. Abzock-Rechner (inkl. Troll-Schredder)
let summe = 128.90;

function addPosten(name, preis) {
    const zuschlag = (Math.random() * 80 + 20).toFixed(2);
    const itemsDiv = document.getElementById('receipt-items');
    itemsDiv.innerHTML += `+ ${name}: ${preis.toFixed(2)} €<br>`;
    itemsDiv.innerHTML += `+ "Schwieriger Patient"-Zuschlag: ${zuschlag} €<br>`;
    summe += preis + parseFloat(zuschlag);
    document.getElementById('receipt-total').innerText = `GESAMTSUMME: ${summe.toFixed(2)} € (zzgl. 25% Trinkgeld)`;
}

function resetRechnung() {
    const itemsDiv = document.getElementById('receipt-items');
    itemsDiv.innerHTML += `+ 🗑️ Gebühr für Versuch, Rechnung zu schreddern: 250,00 €<br>`;
    summe += 250.00;
    document.getElementById('receipt-total').innerText = `GESAMTSUMME: ${summe.toFixed(2)} € (Netter Versuch!)`;
}

// 7. Gekaufte Bewertungen
const fakeReviews = [
    {
        text: "„Ich hatte Zahnschmerzen. Jetzt habe ich gar keine Zähne mehr – Problem gelöst! 10/10 Punkten!“",
        author: "– Kevin S. (isst nur noch Suppe)"
    },
    {
        text: "„Die Praxis ist so modern, der Bohrer läuft noch mit Diesel! Super Soundkulisse.“",
        author: "– Jameda-Nutzer #84920 (aus Indien)"
    },
    {
        text: "„Habe 800 Euro für ein Pflaster bezahlt. Würde sofort wieder kommen! (Bitte lasst meine Familie frei)“",
        author: "– Anonymer Stammkunde"
    },
    {
        text: "„Dr. Adam Kraus hat mir erklärt, dass Zähneputzen eine Erfindung der Zahnpasta-Mafia ist.“",
        author: "– Günther, 64"
    }
];
let reviewIndex = 0;

function neueBewertung() {
    const item = fakeReviews[reviewIndex % fakeReviews.length];
    reviewIndex++;
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
        <span class="badge-fake">💸 FRISCH GEKAUFT (5,00 €)</span>
        <div class="stars">★★★★★</div>
        <p>${item.text}</p>
        <small><strong>${item.author}</strong></small>
    `;
    document.getElementById('reviews-grid').prepend(card);
}

// 8. Unmotivierter Live-Chat
let chatOpen = false;
const botAntworten = [
    "Interessiert mich nicht. Haben Sie eine private Zusatzversicherung?",
    "Nehmen Sie einfach eine Ibuprofen 800 und rufen Sie 2028 wieder an.",
    "Für diese Antwort wurden Ihrem Konto gerade 49,90 € belastet.",
    "Bin gerade auf dem Golfplatz. Fragen Sie den Hausmeister.",
    "Klingt teuer. Bringen Sie Bargeld in kleinen Scheinen mit."
];
let chatIdx = 0;

function toggleChat() {
    chatOpen = !chatOpen;
    document.getElementById('chat-body').style.display = chatOpen ? 'flex' : 'none';
}

function sendeChat() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    const box = document.getElementById('chat-messages');
    box.innerHTML += `<div class="user-msg">${msg}</div>`;
    input.value = "";
    liveSchulden += 15.00;

    setTimeout(() => {
        const reply = botAntworten[chatIdx % botAntworten.length];
        chatIdx++;
        box.innerHTML += `<div class="bot-msg">${reply}</div>`;
        box.scrollTop = box.scrollHeight;
    }, 600);
}

// 9. Bohrer Vibrationsmodus
let isDrilling = false;
function toggleDrill() {
    isDrilling = !isDrilling;
    if (isDrilling) {
        document.body.classList.add('drilling');
        alert("🔊 BRRRRRRRRRRRRRRR! (Oben nochmal auf 'Bohrer testen' klicken zum Beenden)");
    } else {
        document.body.classList.remove('drilling');
    }
}
