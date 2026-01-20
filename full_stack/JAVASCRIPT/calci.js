let num1=4
let num2=2

document.getElementById("num1").innerText=num1
document.getElementById("num2").innerText=num2

function add(){
let ans=num1+num2
document.getElementById("res").innerText=ans
}



function sub(){
    let ans=num1-num2
    document.getElementById("res").innerText=ans
    }


    function mul(){
        let ans=num1*num2
        document.getElementById("res").innerText=ans
        }

        function div(){
            let ans=num1/num2
            document.getElementById("res").innerText=ans
            }