fetch("header.html") 
.then(response => response.text())
.then(data => {
    const navbar = document.getElementById("js-navbar");
    if (navbar) navbar.innerHTML = data;
})
.catch(error => console.error("Hiba a menü betöltődésekor!", error));

fetch("footer.html") 
.then(response => response.text())
.then(data => {
    const footer = document.getElementById("js-footer");
    if (footer) footer.innerHTML = data;
})
.catch(error => console.error("Hiba a lábléc betöltődésekor!", error));

function email1() {
    setTimeout(() => {
        const emailInput = document.getElementById("email");
        const gomb = document.querySelector("#kuldes");
        const uzenet = document.getElementById("uzenet");
        const emailPattern = /^[a-z0-9_.+-]+@([a-z0-9-]+\.)+[a-z0-9]{2,}$/i;

        if (emailInput && gomb && uzenet) {
            gomb.disabled = true;
            emailInput.addEventListener("input", () => {
                if (emailPattern.test(emailInput.value)) {
                    gomb.disabled = false;
                    uzenet.textContent = "Helyes e-mail formátum ✅";
                    uzenet.style.color = "green";
                } else {
                    gomb.disabled = true;
                    uzenet.textContent = "Érvénytelen e-mail cím ❌";
                    uzenet.style.color = "red";
                }
            });
            gomb.addEventListener("click", () => {
                if (emailPattern.test(emailInput.value)) {
                    alert("Köszönjük a feliratkozást!");
                    uzenet.textContent = "";
                    emailInput.value = "";
                    gomb.disabled = true;
                }
            });
        }
    }, 100);
}
email1();

function email2() {
    setTimeout(() => {
        const emailInput = document.getElementById("email2");
        const gomb = document.querySelector("#kuldes2");
        const uzenet = document.getElementById("uzenet2");
        const emailPattern = /^[a-z0-9_.+-]+@([a-z0-9-]+\.)+[a-z0-9]{2,}$/i;

        if (emailInput && gomb && uzenet) {
            gomb.disabled = true;
            emailInput.addEventListener("input", () => {
                if (emailPattern.test(emailInput.value)) {
                    gomb.disabled = false;
                    uzenet.textContent = "Helyes e-mail formátum ✅";
                    uzenet.style.color = "green";
                } else {
                    gomb.disabled = true;
                    uzenet.textContent = "Érvénytelen e-mail cím ❌";
                    uzenet.style.color = "red";
                }
            });
            gomb.addEventListener("click", () => {
                if (emailPattern.test(emailInput.value)) {
                    alert("Köszönjük a feliratkozást!");
                    uzenet.textContent = "";
                    emailInput.value = "";
                    gomb.disabled = true;
                }
            });
        }
    }, 100);
}
email2();

function randomjatek() {
    const kiiras = document.getElementById("kiiras");
    if (!kiiras) return;

    let szam = Math.floor(Math.random() * 8) + 1;
    switch (szam) {
        case 1: kiiras.innerHTML = '<a href="autosjatek1.html">Canyon Rally Apex</a>'; break;
        case 2: kiiras.innerHTML = '<a href="autosjatek2.html">Sunset Coast Cruise</a>'; break;
        case 3: kiiras.innerHTML = '<a href="autosjatek3.html">Cobblestone Park & Chill</a>'; break;
        case 4: kiiras.innerHTML = '<a href="autosjatek4.html">Lakeside Post Route</a>'; break;
        case 5: kiiras.innerHTML = '<a href="autosjatek5.html">Rainy Night Car Wash</a>'; break;
        case 6: kiiras.innerHTML = '<a href="autosjatek6.html">Neon Drift Pursuit</a>'; break;
        case 7: kiiras.innerHTML = '<a href="autosjatek7.html">Skyline Stunt Rush</a>'; break;
        case 8: kiiras.innerHTML = '<a href="autosjatek8.html">Bumper Arena: Rooftop Clash</a>'; break;
    }
}
randomjatek();

function randomjatek2() {
    const kiiras = document.getElementById("kiiras");
    if (!kiiras) return;

    let szam = Math.floor(Math.random() * 8) + 1;
    switch (szam) {
        case 1: kiiras.innerHTML = '<a href="arcadejatek1.html">Pixel Runner</a>'; break;
        case 2: kiiras.innerHTML = '<a href="arcadejatek2.html">Space Shooter</a>'; break;
        case 3: kiiras.innerHTML = '<a href="arcadejatek3.html">Brick Breaker</a>'; break;
        case 4: kiiras.innerHTML = '<a href="arcadejatek4.html">Flappy Challenge</a>'; break;
        case 5: kiiras.innerHTML = '<a href="arcadejatek5.html">Snake Classic</a>'; break;
        case 6: kiiras.innerHTML = '<a href="arcadejatek6.html">Snake Classic</a>'; break;
        case 7: kiiras.innerHTML = '<a href="arcadejatek7.html">2048 Puzzle</a>'; break;
        case 8: kiiras.innerHTML = '<a href="arcadejatek8.html">Tetris Blocks</a>'; break;
    }
}
randomjatek2();

document.addEventListener("DOMContentLoaded", () => {

    const tetejereGomb = document.getElementById("tetejere");

    if (tetejereGomb) {

        window.addEventListener("scroll", () => {
            if (window.scrollY > 250) {
                tetejereGomb.classList.add("show");
            } else {
                tetejereGomb.classList.remove("show");
            }
        });

        tetejereGomb.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
function ora(){
 const clock = document.getElementById("ora")

    if(clock){
        clock.innerText = getTime();
        setInterval(() => {
            clock.innerText = getTime();
        }, 1000)
    }


    function getTime() {
        let now = new Date();
        return String(now.getHours()).padStart(2,'0') + ":" +
               String(now.getMinutes()).padStart(2,'0') + ":" +
               String(now.getSeconds()).padStart(2,'0')
    }
}
ora();

function randomjatek3() {
    const kiiras = document.getElementById("kiiras");
    if (!kiiras) return;
    let szam = Math.floor(Math.random() * 8) + 1;

    switch (szam) {
        case 1:
            document.getElementById("kiiras").innerHTML = '<a href="adventure1.html">Az Elveszett Templom Titka</a>';
            break;

        case 2:
            document.getElementById("kiiras").innerHTML = '<a href="adventure2.html">Suttogó Erdő Krónikái</a>';
            break;

        case 3:
            document.getElementById("kiiras").innerHTML = '<a href="adventure3.html">Elfeledett Szigetek</a>';
            break;

        case 4:
            document.getElementById("kiiras").innerHTML = '<a href="adventure4.html">Völgyi Futár Kalandja</a>';
            break;

        case 5:
            document.getElementById("kiiras").innerHTML = '<a href="adventure5.html">Éjféli Világítótorony</a>';
            break;

        case 6:
            document.getElementById("kiiras").innerHTML = '<a href="adventure6.html">Árnyak Városa: Menekülés</a>';
            break;

        case 7:
            document.getElementById("kiiras").innerHTML = '<a href="adventure7.html">Felhők Feletti Ugrás</a>';
            break;

        case 8:
            document.getElementById("kiiras").innerHTML = '<a href="adventure8.html">A Kazamata Próbája</a>';
            break;
    }
}

randomjatek3();
function randomjatek4() {
    const kiiras = document.getElementById("kiiras");
    if (!kiiras) return;
    let szam = Math.floor(Math.random() * 8) + 1;

    switch (szam) {
        case 1:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos1.html">Célkereszt: Kiképzőpálya</a>';
            break;

        case 2:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos2.html">Városi Bevetés</a>';
            break;

        case 3:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos3.html">Túlélő Aréna</a>';
            break;

        case 4:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos4.html">Csapatos Küldetés</a>';
            break;

        case 5:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos5.html">Éjszakai Őrjárat</a>';
            break;

        case 6:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos6.html">Pontossági Kihívás</a>';
            break;

        case 7:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos7.html">Gyors Reflexek</a>';
            break;

        case 8:
            document.getElementById("kiiras").innerHTML = '<a href="lovoldozos8.html">Küldetés: Bázisvédelem</a>';
            break;
    }
}

randomjatek4();

function kartyaSzinValtas() {
    const kartyak = document.querySelectorAll(".card");

    kartyak.forEach(function(kartya) {
        kartya.classList.toggle("uj-szin");
    });
}



let reklamok = [
    "img/reklam1.png",
    "img/reklam2.png",
    "img/reklam3.jpg",
    "img/reklam4.jpg",
    "img/reklam5.png",
    "img/reklam6.png"
];

let kepbal = Math.floor(Math.random() * reklamok.length);
let kepjobb = Math.floor(Math.random() * reklamok.length);

while (kepbal == kepjobb) {
    kepjobb = Math.floor(Math.random() * reklamok.length);
}

let bal = document.getElementById("balreklam");
let jobb = document.getElementById("jobbreklam");

if (bal && jobb) {
    bal.style.backgroundImage = "url('" + reklamok[kepbal] + "')";
    jobb.style.backgroundImage = "url('" + reklamok[kepjobb] + "')";
}
