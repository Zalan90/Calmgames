fetch("header.html") 
.then(response => response.text())
.then(data => {
document.getElementById("js-navbar").innerHTML = data;
})
.catch(error => console.error("Hiba a menü betöltődésekor!", error));
fetch("footer.html") 
.then(response => response.text())
.then(data => {
document.getElementById("js-footer").innerHTML = data;
})
.catch(error => console.error("Hiba a menü betöltődésekor!", error));



function email1(){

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

    } else {
        console.error("Nem található valamelyik HTML elem!");
    }

}, 100);
}

email1();


function email2(){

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

    } else {
        console.error("Nem található valamelyik HTML elem!");
    }

}, 100);
}

email2();
