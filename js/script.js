import { collectionList } from "./dico.js";
const btns = document.querySelectorAll(".gacha-button");

const displayResult = document.querySelector(".dispayresults")
const statsContainer = document.createElement("div")
const pCar = document.createElement("p")
const pCountry = document.createElement("p")
const pCarRarity = document.createElement("p")
const pBooster = document.createElement("p")
const pBoosterRarity = document.createElement("p")
const imgCar = document.createElement("img")

statsContainer.classList.add("card-stats")
imgCar.classList.add("card-img")
pCar.classList.add("card-car")
pCountry.classList.add("card-country")
pCarRarity.classList.add("card-car-rarity")
pBooster.classList.add("card-booster")
pBoosterRarity.classList.add("card-booster-rarity")
statsContainer.append(pCar, imgCar, pCountry, pCarRarity, pBooster, pBoosterRarity)

if (localStorage.getItem("succes") === null){
    let succes = [["Ouvrir un paquet" , 0], ["Cocorico, ouvrir un paquet fr" , 0], ["Collectionneur en herbe" , 0],["Chasseur rare" , 0],[ "easter egg", 0]]
    localStorage.setItem("succes", JSON.stringify(succes))
    console.log("ajout au localstorage")
}
else{
    const succes = localStorage.succes
}
