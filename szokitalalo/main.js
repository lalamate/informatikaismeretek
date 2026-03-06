console.log(szavak.length);
var vege=false;
var szo=szavak[Math.floor(Math.random()*szavak.length)].toUpperCase();
console.log(szo);
var betuk=szo.split("");//tömb
console.log(betuk);
var abc = "AÁBCDEÉFGHIÍJKLMNOÓÖŐPQRSTUÚÜŰVWXYZ";
for(var i=0;i<abc.length;i++)
{
    var button=document.createElement("button");
    button.innerHTML=abc[i];
    button.id=abc[i];
    button.className="betugomb";
    button.addEventListener("click",function()
    {
        if(vege!=true)
        {
            tipp(this.innerHTML);
            this.disabled=true;
            this.style="color:red";
        }
    });

    document.body.appendChild(button);
}
var hibak=0;
var megjelenites="";
for(var i=0;i<betuk.length;i++)megjelenites+="_";
var megjelenitesDiv=document.createElement("div");
megjelenitesDiv.innerHTML=megjelenites;
megjelenitesDiv.className="szomegjelenites";
document.body.appendChild(megjelenitesDiv);
//új játék gomb
var ujjatekButton=document.createElement("button");
ujjatekButton.innerHTML="új játék";
ujjatekButton.className="uj";
ujjatekButton.addEventListener("click",function()
{
    window.location.reload();
});
document.body.appendChild(ujjatekButton);

function tipp(betu)//ellenőrzi a tippelt betűt
{
    document.getElementById("korabbitippek").innerHTML+=betu+", ";
    var talalt=false;
    for(var i=0;i<betuk.length;i++)
    {
        if(betuk[i]===betu)
        {
            megjelenites=megjelenites.substring(0,i)+betu+megjelenites.substring(i+1);
            talalt=true;
        }
    }
    if(!talalt)//ha nincs a betű a feladványban
    {
        hibak++;
        document.getElementById("hibaszam").innerHTML="Hibák száma:"+hibak;
    }
    megjelenitesDiv.innerHTML=megjelenites;
    //játék vége
    if(megjelenites.indexOf("_")===-1)
    {
        alert("Gratulálok! Kitaláltad a szót.");
        vege=true;
    }
    if(hibak===9)
    {
        alert("Sajnos nem sikerült kitalálni a szót. A helyes megoldás:"+szo);
        vege=true;        
        megjelenitesDiv.innerHTML=szo;
    }
}