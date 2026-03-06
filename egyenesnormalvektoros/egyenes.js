function rajzol()
        {
            x=500;
        y=500;
        m1 = -3;
        b1 = 15; 
        
         
           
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
n1 = Number(document.getElementById("nn1").value);
n2 = Number(document.getElementById("nn2").value);
x0 = Number(document.getElementById("p0x0").value);
y0 = Number(document.getElementById("p0y0").value);
            if(n2!=0)
            {
                m1 = -n1/n2;
                b1 = (n1*x0+n2*y0)/n2;
            }
            var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
if(n2!=0)
{
        rajz.moveTo(0, 250 + 250 * m1 - b1 * 25);     // egyenes. vonal, kezdő pozíciója.
        rajz.lineTo(500, 250 - (250 * m1) - b1 * 25);      // egyenes. vonal, vég pozíciója.
}
else
{
        rajz.moveTo(250+x0*25, 0);     // egyenes. vonal, kezdő pozíciója.
        rajz.lineTo(250+x0*25, 500);      // egyenes. vonal, vég pozíciója.
}

        rajz.closePath()
rajz.strokeStyle = "green";   // egyenes színe, zöld.
rajz.stroke();

var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
rajz.moveTo(250, 250 );     // egyenes. vonal, kezdő pozíciója.
        rajz.lineTo(250+n1*25, 250 - n2 * 25);      // egyenes. vonal, vég pozíciója.        
        rajz.closePath()
rajz.strokeStyle = "red";   // normálvektor színe, piros.
rajz.stroke();
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;
        rajz.arc(250+n1*25, 250-n2*25 ,5,0,2*Math.PI);         
        rajz.closePath()
rajz.strokeStyle = "red";   // normálvektor színe, piros.
rajz.stroke();
var rajz = id.getContext("2d");
rajz.beginPath();
rajz.lineWidth=3;

        rajz.arc(250+x0*25, 250-y0*25 ,5,0,2*Math.PI);
        rajz.font="30px Arial";
        rajz.fillText("P0",250+x0*25,250-y0*25); 
        rajz.closePath()
rajz.strokeStyle = "green";   // P0 színe, zöld.
rajz.stroke();

        }