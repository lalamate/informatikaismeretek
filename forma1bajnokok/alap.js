function adatokbetoltese(adatok){
    console.log(adatok); // Ellenőrizd, hogy az adatok megfelelőek-e!
     
    var sz = "";
    for (var elem of adatok) {
        sz += `
        <div class="col-lg-4 ml-auto">
        <a href="#" data-bs-toggle="modal" data-bs-target="#myModal" onclick='megjelenitadatok(${JSON.stringify(elem)})'>
            <img class="img-fluid" src="kepek/${elem.versenyzo_kep}" alt="${elem.versenyzo_kep}" title="${elem.versenyzo_nev}">
            </a>
            <p class="alairas">${elem.versenyzo_nev}</p>
            <p class="alairas">${elem.versenyzo_orszag}</p>
           
        </div>
        `;
    }
    document.getElementById("versenyzoadatok").innerHTML = sz;



}

adatokbetoltese(versenyzoadatok);

//keresés
function kereses() {
    var keresettadat = document.getElementById("keresendo").value.toLowerCase(); // Keresési érték kisbetűsítve
    var szurtAdatok = versenyzoadatok.filter(elem =>
        elem.versenyzo_nev.toLowerCase().includes(keresettadat) ||
        elem.versenyzo_orszag.toLowerCase().includes(keresettadat) ||
        elem.bajnoki_evek.toLowerCase().includes(keresettadat) ||
        elem.versenyzo_leiras.toLowerCase().includes(keresettadat)
    );

    adatokbetoltese(szurtAdatok); // Csak a szűrt adatokat jelenítjük meg
}
     //képek tömb
     let kepek = versenyzoadatok.map(elem => elem.versenyzo_kep);
     console.log(kepek);

             //pontok hozzáadása a carousel-hez
var carouselindicators=document.querySelector(".carousel-indicators");
for(var i=0;i<kepek.length;i++){
 var activeClass=i===0?'class="active"':"";
 carouselindicators.innerHTML+=`
 <button type="button" data-bs-target="#demo" data-bs-slide-to="${i}" ${activeClass}></button>   

 `}
/*<div class="carousel-item active">
     <img src="la.jpg" alt="Los Angeles" class="d-block" style="width:100%">
   </div>*/
   var carouselinner=document.querySelector(".carousel-inner");
   for(var i=0;i<kepek.length;i++){
       var activeClass=i===0?"active":"";
       carouselinner.innerHTML+=`
       <div class="carousel-item ${activeClass}">
       <img src="kepek/${kepek[i]}" alt="" class="d-block" style="width:100%">
     </div>
       `
   }

function megjelenitadatok(y) {
    var modalbody = document.querySelector(".modal-body");
    modalbody.innerHTML = `
         <h2 class="alairas">Név: ${y.versenyzo_nev}</h2>
            <h3 class="alairas">Ország: ${y.versenyzo_orszag}</h3>
           
        <img class="img-fluid" src="kepek/${y.versenyzo_kep}" alt="${y.versenyzo_kep}" title="${y.versenyzo_nev}">
          <p>${y.versenyzo_leiras}</p>
          <p>Bajnokságot nyert: ${y.bajnoki_evek}</p>
    `;
}








