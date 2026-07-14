const fontF=document.getElementById("fontFamily");
const fontSize=document.getElementById("fontSize");
const italic=document.getElementById("italic");
const bold=document.getElementById("bold");
const underline=document.getElementById("underline");
const text=document.getElementById("text");


fontF.onchange=function(){

    text.style.fontFamily=fontF.value;
    

}
fontSize.onchange=function(){

    text.style.fontSize=fontSize.value;
}
italic.onclick=function(){
    
    if (italic.checked) {
        text.style.fontStyle = "italic";
    } else {
        text.style.fontStyle = "normal";
    }
};
bold.onclick=function(){
    
    if (bold.checked) {
        text.style.fontWeight = "bold";
    } else {
        text.style.fontWeight = "normal";
    }
};
underline.onclick=function(){
    
    if (underline.checked) {
        text.style.textDecoration = "underline";
    } else {
        text.style.textDecoration = "none";
    }
};


