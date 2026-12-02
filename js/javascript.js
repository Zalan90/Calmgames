fetch("header.html")
.then(response => response.text())
.then(data => {
    document.querySelector(".js-navbar").innerHTML = data
})
.catch(error => console.error("Hiba történt a fejléc betöltésekor!", error))


fetch("footer.html")
.then(response => response.text())
.then(data => {
    document.querySelector(".js-footer").innerHTML = data
})
.catch(error => console.error("Hiba történt a lábléc betöltésekor!", error))