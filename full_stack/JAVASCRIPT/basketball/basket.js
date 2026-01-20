let number1=12
let number2=4

document.getElementById("num1").innerText=number1
document.getElementById("num2").innerText=number2

document.getElementById("btn1").innerText="+1"
document.getElementById("btn2").innerText="+2"
document.getElementById("btn3").innerText="+3"

document.getElementById("btn4").innerText="+1"
document.getElementById("btn5").innerText="+2"
document.getElementById("btn6").innerText="+3"

function fun1(){
    number1+=1
    document.getElementById("num1").innerText=number1
}

function fun2(){
    number1+=2
    document.getElementById("num1").innerText=number1
}


function fun3(){
    number1+=3
    document.getElementById("num1").innerText=number1
}

function fun4(){
    number2+=1
    document.getElementById("num2").innerText=number2
}

function fun5(){
    number2+=2
    document.getElementById("num2").innerText=number2
}

function fun6(){
    number2+=3
    document.getElementById("num2").innerText=number2
}




