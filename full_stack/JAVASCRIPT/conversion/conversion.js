let inputel = document.querySelector(".unit")
let btnel = document.querySelector(".btn")

let lenel = document.querySelector(".ln")
let vnel = document.querySelector(".vm")
let msel = document.querySelector(".ms")

btnel.addEventListener("click", function () {
    let val = Number(inputel.value)

    if (isNaN(val)) {
        alert("Please enter a number")
        return
    }

    // Length
    let metersToFeet = (val * 3.281).toFixed(3)
    let feetToMeters = (val / 3.281).toFixed(3)

    lenel.innerText =
        `${val} meters = ${metersToFeet} feet | ${val} feet = ${feetToMeters} meters`

    // Volume
    let litersToGallons = (val * 0.264).toFixed(3)
    let gallonsToLiters = (val / 0.264).toFixed(3)

    vnel.innerText =
        `${val} liters = ${litersToGallons} gallons | ${val} gallons = ${gallonsToLiters} liters`

    // Mass
    let kgToPounds = (val * 2.204).toFixed(3)
    let poundsToKg = (val / 2.204).toFixed(3)

    msel.innerText =
        `${val} kilos = ${kgToPounds} pounds | ${val} pounds = ${poundsToKg} kilos`
})
