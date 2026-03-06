kepek=new Array("0.png","1.jpg","1.jpg","2.jpg","2.jpg","3.jpg","3.jpg","4.jpg","4.jpg","5.jpg","5.jpg","6.jpg","6.jpg","7.jpg","7.jpg","8.jpg","8.jpg","9.jpg","9.jpg","10.jpg","10.jpg","11.jpg","11.jpg","12.jpg","12.jpg");
var tarto=new Array();//tömb
r=0;//hány képre katt. (1,2,3)
var ora=0;
var perc=0;
var sec=0;
idoketyeg=true;

function mutat(x)
{
    p=document.getElementById('a'+x).src.split("/");
    if(p[p.length-1]=="0.png")//ha 0.png a kép
    {
        document.getElementById("szam").value++;
        document.getElementById('a'+x).src="kep/"+kepek[x];
        r++;
        tarto[r]=x;
        if((r==3)&&(kepek[tarto[1]]!=kepek[tarto[2]]))//ha rákattintottam 3 képre és az előző 2 kép nem egyezik
        {
            for(i=1;i<3;i++)
            {
                document.getElementById('a'+tarto[i]).src="kep/"+kepek[0];
            }
            tarto[1]=tarto[3];
            r=1;
        }
        if((r==3)&&(kepek[tarto[1]]==kepek[tarto[2]]))//ha rákattintottam 3 képre és az előző 2 kép megegyezik
        {
            tarto[1]=tarto[3];
            r=1;
        }
        kesz=true;//játéknak vége?
        for(i=1;i<25;i++)
        {
            p=document.getElementById('a'+i).src.split("/");
            if(p[p.length-1]=="0.png")//ha 0.png a kép
            {
                kesz=false;//nincs kirakva
            }
        }
        if(kesz)//vége a játéknak
        {
            idoketyeg=false;//óra leáll
            document.getElementById("eredmeny").innerHTML=("Gratulálok! Kiraktad "+document.getElementById("szam").value+" lépésből. Idő:"+document.urlap.clock.value);
        }
    }
}

function kever()
{
    for(i=1;i<1000;i++)
    {
        x=Math.round(Math.random()*23)+1;
        y=Math.round(Math.random()*23)+1;
        //csere
        sv=kepek[x];
        kepek[x]=kepek[y];
        kepek[y]=sv;
    }
    ido(idoketyeg);
}
function ido(idolog)
{
    if(idolog)
    {
        sec++;
        if((sec%60)==0)
        {
            perc++;
            sec=0;
        }
        if((perc!=0) && ((perc%60)==0))
        {
            ora++;
            perc=0;
            sec=0;
        }
        document.urlap.clock.value=ora+":"+perc+":"+sec;//idő kiíratása
        setTimeout("ido(idoketyeg)",1000);//1000 milisec=1 sec
    }
}
