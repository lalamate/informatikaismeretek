function szamol()
{
    var minho=Number(document.getElementById('minimumho').value);
    var maxho=Number(document.getElementById('maximumho').value);
    if(maxho<minho) alert("A minhőm. nem lehet nagyobb a maxhőm.-nél");
    else
    {
        var hoingas=maxho-minho;
        document.getElementById("eredmeny").innerText=hoingas;
    }
}