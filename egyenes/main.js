function rajzol()
{
x=500;
y=500;
m1 = 1;
b1 = 0; 
m2 = 1;
b2 = 0;   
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

    m1 = Number(document.getElementById("meredekseg").value);
    b1 = Number(document.getElementById("metszespont").value);
    m2 = Number(document.getElementById("meredekseg2").value);
    b2 = Number(document.getElementById("metszespont2").value);
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(0, 250 + 250 * m1 - b1 * 25);     // egyenes. vonal, kezdő pozíciója.
rajz.lineTo(500, 250 - (250 * m1) - b1 * 25);      // egyenes. vonal, vég pozíciója.
rajz.closePath()
rajz.strokeStyle = "green";   // egyenes színe, zöld.
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(0, 250 + 250 * m2 - b2 * 25);     // 2. egyenes. vonal, kezdő pozíciója.
rajz.lineTo(500, 250 - (250 * m2) - b2 * 25);      // 2. egyenes. vonal, vég pozíciója.
rajz.closePath()
rajz.strokeStyle = "darkcyan";   // egyenes színe, darkcyan.
rajz.stroke();



if((m2-m1)!=0)
    {
        x1 = (b2 - b1) / (m1 - m2);
        y1 = m1 * x1 + b1;
        document.getElementById("uzenet").innerHTML="Metszéspont: ("+x1+" , "+y1+" )";
         
    }
    else
    {
        document.getElementById("uzenet").innerHTML = "Nincs metszéspont";
    }

    var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.arc(250+x1*25,250-y1*25 ,5,0,2*Math.PI);
rajz.closePath();
rajz.strokeStyle = "red";  
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.font="30px Arial";
rajz.fillText("M",260+x1*25,250-y1*25);
rajz.closePath();
rajz.stroke();

}