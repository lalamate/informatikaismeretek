function szamol()
{
    document.getElementById("sulytoblet").style.visibility="hidden";
    document.getElementById('testmagassag').value=magassag.value;
    document.getElementById('testsuly').value=suly.value;
    var m=parseInt(document.getElementById('testmagassag').value);
    var t=parseInt(document.getElementById('testsuly').value);
    var index=Math.round(t/(m*m/10000)*100)/100;
    document.getElementById('tti').value=index;
    if(index<18)
    {
        document.getElementById('tti').style.backgroundColor='yellow';
        document.getElementById("sulytoblet").style.visibility="hidden";
        testkep.innerHTML = '<img src="kep2.gif">'
    }
    
    if(index>=18 && index<=25)
    {
        document.getElementById('tti').style.backgroundColor='greenyellow';
        document.getElementById("sulytoblet").style.visibility="hidden";
        testkep.innerHTML = '<img src="kep3.gif">'
    } 
    if(index>25)
    {
        document.getElementById('tti').style.backgroundColor='lightcoral';
        var stoblet=Math.round((t-25*(m*m/10000))*100)/100;
        document.getElementById('sulytobleted').value=stoblet;
        document.getElementById("sulytoblet").style.visibility="visible";
        document.getElementById('testkep').innerHTML = '<img src="kep4.gif">'
    } 
   
    
}