kepek=new Array("0.png","1.jpg","1.jpg","2.jpg","2.jpg","3.jpg","3.jpg","4.jpg","4.jpg","5.jpg","5.jpg","6.jpg","6.jpg","7.jpg","7.jpg","8.jpg","8.jpg","9.jpg","9.jpg");
sz=""; 
     
for(i=1;i<=18;i++){
        sz+='<div class="col-sm-4 col-lg-2">';             
       
        sz+='<img src="kep/0.png"  id="kep'+ i +'"  class="img-fluid img-thumbnail lekerekit" onclick="mutat('+ i +')">';   
              
        sz+='</div>';        
    }
    document.getElementById("doboz").innerHTML=sz;

var ora=0;
var perc=0;
var sec=0;
idoketyeg=true;
kirakottkepekszama=0;
r=0;//hanyadik képre katt.
var tarto=new Array();//tömb
function ido(idolog)
{
    if(idolog)
    {
        sec++;
        if(sec%60==0)
        {
            perc++;
            sec=0;
        }
        if(perc!=0 && perc%60==0)
        {
            ora++;
            perc=0;
            sec=0;
        }
        document.getElementById("clock").value=ora+":"+perc+":"+sec;
        setTimeout("ido(idoketyeg)",1000);//másodpercenként
    }
}
function kever()
{
    for(i=1;i<=1000;i++)
    {
        x=Math.round(Math.random()*17+1);//1-18 közötti véletlenszám
        y=Math.round(Math.random()*17+1);//1-18 közötti véletlenszám
        ment=kepek[x];
        kepek[x]=kepek[y];
        kepek[y]=ment;
    }
    ido(idoketyeg);
}
function mutat(x)
{
    p=document.getElementById('kep'+x).src.split("/");
    if(p[p.length-1]=="0.png")
    {
        document.getElementById("lepesszam").value++;
        document.getElementById('kep'+x).src="kep/"+kepek[x];
        r++;
        tarto[r]=x;
        if(r==3 && kepek[tarto[1]]!=kepek[tarto[2]])//katt 3 képre és az első 2 kép nem egyezik meg
        {
            document.getElementById('kep'+tarto[1]).src="kep/"+"0.png";
            document.getElementById('kep'+tarto[2]).src="kep/"+"0.png";
            tarto[1]=tarto[3];
            r=1;
        }
        if(r==2 && kepek[tarto[1]]==kepek[tarto[2]])//katt 2 képre és az megegyezik 
        
        {
            r=0;
            kirakottkepekszama++;
            document.getElementById("kirakottdb").value=kirakottkepekszama;
        }
        if(kirakottkepekszama==9)
        {
            idoketyeg=false;
            document.getElementById("vegeredmeny").innerHTML="Gratulálok! Kiraktad "+document.getElementById("lepesszam").value+" lépésből. Időd: "+document.getElementById("clock").value;
        }
    }
    
}
