let inputel=document.querySelector('.btn');
let plusel=document.querySelector('.plus');
let resel=document.querySelector('.res');
let stocksel=document.querySelector('.stocks');
let arr=[];

plusel.addEventListener("click",function(){
    let val=inputel.value;
    if(val===""){
        return 
    }
    if(arr.length >= 3){
        return 
    }
    arr.push(val);
    inputel.value="";
    let tag="";
    for(let i=0;i<arr.length;i++){
        tag = tag + `<span> ${arr[i]} , </span>`
    }
    stocksel.innerHTML=tag
});