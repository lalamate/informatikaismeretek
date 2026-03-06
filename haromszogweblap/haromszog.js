function rajzol()
{
x=500;
y=500;
x1 = -5;
y1 = 6; 
x2 = -9;
y2 = 7; 
x3=5;
y3=4;  
var id = document.getElementById("rajzvaszon"); 
var rajz = id.getContext("2d");
rajz.clearRect(0, 0, y, x);
rajz.beginPath();
rajz.lineWidth=1;           // Vonal vastagság.
for ( i = 0; i < x; i += 25)
{    
    rajz.moveTo(i, 0);     // függ. vonal, kezdő pozíciója.
    rajz.lineTo(i, y);      // függ. vonal, vég pozíciója.
    rajz.moveTo(0, i);     // függ. vonal, kezdő pozíciója.
    rajz.lineTo(x, i);      // függ. vonal, vég pozíciója.        
}
rajz.closePath()
rajz.strokeStyle = "red";   // Vonalak színe, piros.
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(250, 0);     // tengely. vonal, kezdő pozíciója.
rajz.lineTo(250, y);      // tengely. vonal, vég pozíciója.
rajz.moveTo(0, 250);     // tengely. vonal, kezdő pozíciója.
rajz.lineTo(x, 250);      // tengely. vonal, vég pozíciója.
rajz.closePath()
rajz.strokeStyle = "blue";   // tengelyek színe, kék.
rajz.stroke();

    x1 = Number(document.getElementById("x11").value);
    y1 = Number(document.getElementById("y11").value);
    x2 = Number(document.getElementById("x22").value);
    y2 = Number(document.getElementById("y22").value);
    x3 = Number(document.getElementById("x33").value);
    y3 = Number(document.getElementById("y33").value);
    
    //g.DrawLine(toll, 250+x1*10, 250-y1*10, 250 + x2 * 10, 250 - y2 * 10);
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(250+x1*25, 250-y1*25);     // egyenes. vonal, kezdő pozíciója.
rajz.lineTo(250+x2*25, 250-y2*25);      // egyenes. vonal, vég pozíciója.
rajz.lineTo(250+x3*25, 250-y3*25);      // egyenes. vonal, vég pozíciója.
rajz.lineTo(250+x1*25, 250-y1*25);      // egyenes. vonal, vég pozíciója.
rajz.closePath()
rajz.strokeStyle = "green";   // egyenes színe, zöld.
rajz.stroke();


var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.arc(250+x1*25, 250-y1*25 ,5,0,2*Math.PI);
rajz.closePath();
rajz.strokeStyle = "red";  
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.arc(250+x2*25, 250-y2*25 ,5,0,2*Math.PI);
rajz.closePath();
rajz.strokeStyle = "red";  
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.arc(250+x3*25,250-y3*25 ,5,0,2*Math.PI);
rajz.closePath();
rajz.strokeStyle = "red";  
rajz.stroke();
         
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.font="30px Arial";
rajz.fillText("A",250+x1*25,250-y1*25); 
rajz.fillText("B",250+x2*25,250-y2*25); 
rajz.fillText("C",250+x3*25,250-y3*25); 
f1 = (x1 + x2) / 2;
f2 = (y1 + y2) / 2;
rajz.fillText("c",250+f1*25,250-f2*25); 
f1 = (x1 + x3) / 2; 
f2 = (y1 + y3) / 2;
rajz.fillText("b",250+f1*25,250-f2*25); 
f1 = (x2 + x3) / 2; 
f2 = (y2 + y3) / 2;
rajz.fillText("a",250+f1*25,250-f2*25);
rajz.closePath();
rajz.stroke();
c = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
b = Math.sqrt((x3 - x1) * (x3 - x1) + (y3 - y1) * (y3 - y1));
a = Math.sqrt((x3 - x2) * (x3 - x2) + (y3 - y2) * (y3 - y2));

if((a+b)<=c || (b+c)<=a || (a+c)<=b)
                        {
                            document.getElementById("uzenet").innerHTML="Nem lehet háromszöget szerkeszteni a megadott adatokból!";
                        }
                    else
                        {
                            ker=a+b+c;
                            s=ker/2;
                            ter=Math.sqrt(s*(s-a)*(s-b)*(s-c));
                            document.getElementById("uzenet").innerHTML="Háromszög oldalai: a="+a+"<br> b="+b+"<br> c="+c+" <br>kerület="+ker+"<br>terület="+ter;
                        }




}