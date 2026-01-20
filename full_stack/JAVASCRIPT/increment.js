let cnt = 0
let txt="previous entries :"
let ren=document.getElementById("render")
function increment(){
    cnt=cnt+1
    document.getElementById("cnt").innerText=cnt
}
ren.innerText=txt 
function save(){
ren.innerText=ren.innerText + cnt + "-"
}