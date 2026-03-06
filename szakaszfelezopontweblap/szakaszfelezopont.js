function rajzol()
{
x=500;
y=500;
x1 = -4;
y1 = 5; 
x2 = 6;
y2 = -1;   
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
    x3 = (x1 + x2) / 2;
    y3 = (y1 + y2) / 2;    
    //g.DrawLine(toll, 250+x1*10, 250-y1*10, 250 + x2 * 10, 250 - y2 * 10);
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(250+x1*25, 250-y1*25);     // egyenes. vonal, kezdő pozíciója.
rajz.lineTo(250+x2*25, 250-y2*25);      // egyenes. vonal, vég pozíciója.
rajz.closePath()
rajz.strokeStyle = "green";   // egyenes színe, zöld.
rajz.stroke();
document.getElementById("uzenet").innerHTML="Felezőpont:F ("+x3+" , "+y3+" )";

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
rajz.fillText("F",250+x3*25,250-y3*25);  
rajz.closePath();
rajz.stroke();

}