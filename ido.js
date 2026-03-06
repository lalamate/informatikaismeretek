function getTime() {
    c1 = new Image(); c1.src = "1c.gif";
    c2 = new Image(); c2.src = "2c.gif";
    c3 = new Image(); c3.src = "3c.gif";
    c4 = new Image(); c4.src = "4c.gif";
    c5 = new Image(); c5.src = "5c.gif";
    c6 = new Image(); c6.src = "6c.gif";
    c7 = new Image(); c7.src = "7c.gif";
    c8 = new Image(); c8.src = "8c.gif";
    c9 = new Image(); c9.src = "9c.gif";
    c0 = new Image(); c0.src = "0c.gif";
    Cc = new Image(); Cc.src = "Cc.gif";
    now = new Date();
    
    later = new Date("jun 19 2026 12:30:00");
    kulonbseg=later - now;
    if (kulonbseg>0) {
    days = (later - now) / 1000 / 60 / 60 / 24;
    daysRound = Math.floor(days);
    hours = (later - now) / 1000 / 60 / 60 - (24 * daysRound);
    hoursRound = Math.floor(hours);
    minutes = (later - now) / 1000 /60 - (24 * 60 * daysRound) - (60 * hoursRound);
    minutesRound = Math.floor(minutes);
    seconds = (later - now) / 1000 - (24 * 60 * 60 * daysRound) - (60 * 60 * hoursRound) - (60 * minutesRound);
    secondsRound = Math.round(seconds);
    
    if (secondsRound <= 9) {
    document.images.g.src = c0.src;
    document.images.h.src = eval("c"+secondsRound+".src");
    }
    else {
    document.images.g.src = eval("c"+Math.floor(secondsRound/10)+".src");
    document.images.h.src = eval("c"+(secondsRound%10)+".src");
    }
    if (minutesRound <= 9) {
    document.images.d.src = c0.src;
    document.images.e.src = eval("c"+minutesRound+".src");
    }
    else {
    document.images.d.src = eval("c"+Math.floor(minutesRound/10)+".src");
    document.images.e.src = eval("c"+(minutesRound%10)+".src");
    }
    if (hoursRound <= 9) {
    document.images.y.src = c0.src;
    document.images.z.src = eval("c"+hoursRound+".src");
    }
    else {
    document.images.y.src = eval("c"+Math.floor(hoursRound/10)+".src");
    document.images.z.src = eval("c"+(hoursRound%10)+".src");
    }
    
    
    if (daysRound <= 9) {
    document.images.nap1.src = c0.src;
    document.images.nap2.src = c0.src;
    document.images.nap3.src = eval("c"+daysRound+".src");
    }
    else { if (daysRound <= 99) {document.images.nap1.src = c0.src;
    document.images.nap2.src = eval("c"+Math.floor(daysRound/10)+".src");
    document.images.nap3.src = eval("c"+(daysRound%10)+".src");}
    else {
    document.images.nap1.src = eval("c"+Math.floor(daysRound/100)+".src");
    kul=daysRound%100;
    
    document.images.nap2.src = eval("c"+Math.floor(kul/10)+".src");
    document.images.nap3.src = eval("c"+(kul%10)+".src");
    }}
    
    
    newtime = window.setTimeout("getTime();", 1000);
    
    } else {
    document.images.y.src = c0.src;
    document.images.z.src = c0.src;
    document.images.d.src = c0.src;
    document.images.e.src = c0.src;
    document.images.g.src = c0.src;
    document.images.h.src = c0.src;
    
    }
    }
           function kering() 
        {
          szelesseg = window.innerWidth                                 //  aktuális ablakszélessége
          magassag  = window.innerHeight                                //  aktuális ablakmagasság
         
    
          document.body.style.backgroundPosition = bgX + 'px ' + bgY + 'px'
    
          bgX=bgX+.25                                                   // háttér mozgatása jobbra
          bgY=bgY-.125                                                  // háttér mozgatása felfele
    
          setTimeout('kering()',15);                                    // a keringés sebessége itt állítható
    
        }