function szamol()
{
    var perc=document.getElementById('percek').value;
    var sms=document.getElementById('smsekszama').value;
    var dij=document.getElementById('percdij').value;
    if(perc<0 || sms<0 || dij<0) alert('Az érték nem lehet negatív');
    else
    {
        var koltseg=perc*dij+sms*19;
    document.getElementById('eredmeny').value=koltseg;
    }
    
}

