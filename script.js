function validate() 
{
    var email=document.getElementById("email").value;
    var password=document.getElementById("password").value;
    if(email=="formador@ufcd.com"&& password=="1234")
    {
        alert("Logado com sucesso!");
        return false;
    }
    else
    {
        alert("Tente Novamente")
    }
}