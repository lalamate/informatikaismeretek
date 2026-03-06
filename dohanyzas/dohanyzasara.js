function szamitas(db)
{
   darabok.innerHTML="";
    for (i = 0; i < db; i++) {
        darabok.innerHTML += "<img src='cigi.jpg'>"; 
    }
    darabok.innerHTML += "<br>"+"("+db+" db)";

 document.getElementById('havikoltseg').value = db/dobozdbszam.value*dobozar.value*30;
 document.getElementById('evikoltseg').value = db/dobozdbszam.value*dobozar.value*30*12;
}


