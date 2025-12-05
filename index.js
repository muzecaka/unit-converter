const inputNumToConvert = document.getElementById("num-convert")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const speedEl = document.getElementById("speed-el")



convertBtn.addEventListener("click", function(){
   let lengthMeterFeet = ""
   lengthMeterFeet = `${inputNumToConvert.value} meters = ${(inputNumToConvert.value * 3.281).toFixed(3)} feet | ${inputNumToConvert.value} feet = ${(inputNumToConvert.value * 0.304).toFixed(3)} meters`
   lengthEl.textContent = lengthMeterFeet
   
   let volumeLiterGallon = ""
   volumeLiterGallon = `${inputNumToConvert.value} liters = ${(inputNumToConvert.value * 0.264).toFixed(3)} gallons | ${inputNumToConvert.value} gallons = ${(inputNumToConvert.value * 3.788).toFixed(3)} meters`
   volumeEl.textContent = volumeLiterGallon
   
   let massKiloPound = ""
   massKiloPound = `${inputNumToConvert.value} kilos = ${(inputNumToConvert.value * 2.204).toFixed(3)} pounds | ${inputNumToConvert.value} pounds = ${(inputNumToConvert.value * 0.454).toFixed(3)} kilos`
   massEl.textContent = massKiloPound

   let speedKmhMph = ""
   speedKmhMph = `${inputNumToConvert.value} km/h = ${(inputNumToConvert.value * 0.621).toFixed(3)} mph | ${inputNumToConvert.value} mph = ${(inputNumToConvert.value * 1.609).toFixed(3)} km/h`
   speedEl.textContent = speedKmhMph
   
})