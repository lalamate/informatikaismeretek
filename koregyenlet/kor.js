function rajzol()
        {
            x=500;
        y=500;
        m1 = 1/3;
        b1 = -5; 
        
         
           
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
u = Number(document.getElementById("cu").value);
v = Number(document.getElementById("cv").value);
r = Number(document.getElementById("r").value);

if(r>0)
{
        var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
        rajz.arc(250+u*25, 250-v*25 ,r*25,0,2*Math.PI);         
        rajz.closePath()
rajz.strokeStyle = "red";   // irányvektor színe, piros.
rajz.stroke();
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;

        rajz.arc(250+u*25, 250-v*25 ,5,0,2*Math.PI);
        rajz.font="30px Arial";
        rajz.fillText("C",250+u*25,250-v*25); 
        rajz.fillText("r",250+u*25+r*12,250-v*25);
        rajz.closePath()
rajz.strokeStyle = "green";   // C színe, zöld.
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;

        rajz.moveTo(250+u*25,250-v*25);     // egyenes. vonal, kezdő pozíciója.
        rajz.lineTo(250+u*25+r*25,250-v*25);      // egyenes. vonal, vég pozíciója.


        rajz.closePath()
rajz.strokeStyle = "green";   // egyenes színe, zöld.
rajz.stroke();
}

        }