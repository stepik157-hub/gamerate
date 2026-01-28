const gamesInfo = {
    fortnite: {
        title: "Fortnite",
        desc: "Populární Battle Royale hra zaměřená na rychlé souboje a stavění.",
        genre: "Battle Royale",
        year: "2017",
        price: "Zdarma",
        image: "images/fortnite.jpg"
    },
    minecraft: {
        title: "Minecraft",
        desc: "Sandbox hra, kde můžeš stavět, těžit a přežít v otevřeném světě.",
        genre: "Sandbox",
        year: "2011",
        price: "700 Kč",
        image: "images/minecraft.jpg"
    },
    gta5: {
        title: "GTA V",
        desc: "Akční hra v otevřeném světě plná misí, příběhu a chaosu.",
        genre: "Akční adventura",
        year: "2013",
        price: "600 Kč",
        image: "images/gta5.jpg"
    },
    wot: {
        title: "World of Tanks",
        desc: "Online tankové bitvy hráčů z celého světa.",
        genre: "Online akční",
        year: "2010",
        price: "Zdarma",
        image: "images/wot.jpg"
    },
    lemans: {
        title: "Le Mans Ultimate",
        desc: "Realistický závodní simulátor legendárního závodu Le Mans.",
        genre: "Závodní simulátor",
        year: "2024",
        price: "900 Kč",
        image: "images/lemans.jpg"
    }
};

const params = new URLSearchParams(window.location.search);
const game = params.get("name");
const info = gamesInfo[game];

document.getElementById("gameTitle").innerText = info.title;
document.getElementById("gameDesc").innerText = info.desc;
document.getElementById("gameGenre").innerText = info.genre;
document.getElementById("gameYear").innerText = info.year;
document.getElementById("gamePrice").innerText = info.price;
document.getElementById("gameImage").src = info.image;

// ===== hodnocení (zůstává) =====
let ratings = { graphics:0, gameplay:0, story:0, sound:0, replay:0 };

document.querySelectorAll(".stars").forEach(starBox => {
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");
        star.innerHTML = "★";
        star.onclick = () => setRating(starBox, i);
        starBox.appendChild(star);
    }
});

function setRating(box, value) {
    const type = box.dataset.type;
    ratings[type] = value;
    [...box.children].forEach((star, index) => {
        star.style.color = index < value ? "gold" : "gray";
    });
}

function submitRating() {
    fetch("/rate", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ game, ...ratings })
    }).then(() => {
        alert("Díky za hodnocení!");
        loadAverage();
    });
}

function loadAverage() {
    fetch("/average/" + game)
        .then(res => res.json())
        .then(data => {
            document.getElementById("average").innerHTML = `
                Grafika: ${data.graphics?.toFixed(1) || 0} ⭐<br>
                Hratelnost: ${data.gameplay?.toFixed(1) || 0} ⭐<br>
                Příběh: ${data.story?.toFixed(1) || 0} ⭐<br>
                Zvuk: ${data.sound?.toFixed(1) || 0} ⭐<br>
                Znovuhratelnost: ${data.replay?.toFixed(1) || 0} ⭐
            `;
        });
}

loadAverage();
