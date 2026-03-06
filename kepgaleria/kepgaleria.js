var kepek=new Array("banki_to1.jpg","banki_to2.jpg","banki_to3.jpg","banki_to4.jpg","banki_to5.jpg","banki_to6.jpg","pecsi_to1.jpg","pecsi_to2.jpg","pecsi_to3.jpg","pecsi_to4.jpg","pecsi_to5.jpg","pecsi_to6.jpg","vadasa_to1.jpg","vadasa_to2.jpg","vadasa_to3.jpg","vadasa_to4.jpg","vadasa_to5.jpg","vadasa_to6.jpg","tisza_to1.jpg","tisza_to2.jpg","tisza_to3.jpg","tisza_to4.jpg","tisza_to5.jpg","tisza_to6.jpg");
var db=kepek.length-1;
akt=0;
sz="";
for(i=0;i<=db;i++)
{
    sz+='<div class="col-sm-12 col-lg-4">';
    sz+='<img src="kepek/'+kepek[i]+'" title="banki_to1.jpg" class="img-fluid img-thumbnail lekerekit">';
    sz+='<p class="kepalairas">'+kepek[i]+'</p>'
    sz+='</div>';
}
document.getElementById("doboz").innerHTML=sz;
function kovetkezo()
{
    akt++;
    if(akt>db)akt=0;
    document.getElementById("kep").src="kepek/"+kepek[akt];
}
function utolso()
{
    akt=db;
    document.getElementById("kep").src="kepek/"+kepek[akt];
}
function elso()
{
    akt=0;
    document.getElementById("kep").src="kepek/"+kepek[akt];
}
function elozo()
{
    akt--;
    if(akt<0)akt=db;
    document.getElementById("kep").src="kepek/"+kepek[akt];
}
function vetit()
{
    if(document.getElementById("vetitgomb").value=="stop")document.getElementById("vetitgomb").value="start";
    else document.getElementById("vetitgomb").value="stop";
    vetites();
}
kesleltetes=2000;//2 másodperc
function vetites()
{
    if(document.getElementById("vetitgomb").value=="stop")
    {
        akt++;
    if(akt>db)akt=0;
    document.getElementById("kep").src="kepek/"+kepek[akt];
    window.setTimeout("vetites();",kesleltetes);
    }
}