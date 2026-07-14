const show1 = document.getElementById("show1");
const content1 = document.getElementById("content1");
const hide1 = document.getElementById("hide1");

show1.onclick=function(){

    content1.style.display="block";
    hide1.style.display="block";
    show1.style.display="none";

}
hide1.onclick=function(){
    content1.style.display="none";
    show1.style.display="block";
    hide1.style.display="none";
    


}