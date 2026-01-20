const speed = sp => `you are going at a speed of ${sp}`
console.log(speed(40))

const speed1 = (lim,act) =>{
    if(lim > act){
        console.log("you are crossing limit")
    }else{
        console.log("you are not crossing limit")
    }
}
speed1(40,60)

const arr=[20,30,40,50,60]

const func = arr.map((dis)=>{
    return Math.round(dis*1.6)
})

console.log(func)