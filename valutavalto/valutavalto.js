function atvaltas() {
    var forint = Number(document.getElementById('forint').value);
    var valuta = Number(document.getElementById('valuta').value);
    if (forint && valuta) {
        if (document.getElementById('angolfont').checked) {
            document.getElementById('eredmeny').value = Math.round(forint / 394.63)  + ' GBP';
            document.getElementById('eredmeny2').value = Math.round(valuta *394.63)  + ' Ft';
        } else 
        if (document.getElementById('euro').checked) {
            document.getElementById('eredmeny').value = Math.round(forint / 342)  + ' EUR';
            document.getElementById('eredmeny2').value = Math.round(valuta * 342)  + ' Ft';
        } else 
        if (document.getElementById('svajcifrank').checked) {
            document.getElementById('eredmeny').value = Math.round(forint / 318)  + ' CHF';
            document.getElementById('eredmeny2').value = Math.round(valuta * 318)  + ' Ft';
        }else 
        if (document.getElementById('amerikaidollar').checked) {
            document.getElementById('eredmeny').value = Math.round(forint / 306)  + ' USD';
            document.getElementById('eredmeny2').value = Math.round(valuta * 306)  + ' Ft';
        }
    }
    else {
        document.getElementById('eredmeny').value = 'H I B A';
        document.getElementById('eredmeny2').value = 'H I B A';
    }
}