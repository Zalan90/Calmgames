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