const title = document.getElementById("title");

title.onmouseover=function(){

    title.style.backgroundColor="yellow";
    title.style.fontWeight="bold";


}

const country= document.getElementById("country");
const pic= document.getElementById("pic");


country.onchange = function(){
    if (country.value=="jordan") {
        pic.src="images.jpg";
        pic.style.display="block";
    }


}

const password =document.getElementById("password");
const short =document.getElementById("short");

const cheik =document.getElementById("repeatPassword");
const ch =document.getElementById("ch");
const submit=document.getElementById("submit");

password.oninput =function(){
    if (password.value.length < 6) {

        short.innerHTML = "short pass";
    }else
        short.innerHTML = "";
        
}
cheik.oninput=function(){
    if (password.value==cheik.value) {
        ch.innerHTML="";
        submit.style.display="block";


        
    }else
    {
        ch.innerHTML="not match";
        submit.style.display="none";
    }



}