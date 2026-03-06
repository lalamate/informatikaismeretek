function szamol()
{
    var pont3bl=document.getElementById('p3bl').value;
    var pont2bl=document.getElementById('p2bl').value;
    var pont1bl=document.getElementById('p1bl').value;
    if(pont3bl<0 || pont2bl<0 || pont1bl<0) alert("Az érték nem lehet negatív")
    else
    {
       var osszespontbl= pont3bl*3+pont2bl*2+pont1bl*1;
        document.getElementById('eredmenybl').innerHTML=osszespontbl;
    }
}