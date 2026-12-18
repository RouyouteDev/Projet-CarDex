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

// ENCODE URI ????? 
function loadCarImage(path, name){
    imgCar.style.visibility = "visible"
    imgCar.alt = name
    imgCar.dataset.path = path
    imgCar.src = encodeURI(`${path}.jpg`)
}
let cardState = "closed";
const dispo = document.querySelector(".available-nbr")
const timer = document.querySelector("#its-the-final-countdown")
let openBooster = 10
if (localStorage.getItem("openBooster") !== null){ 
    openBooster = Number(localStorage.getItem("openBooster"))
}
let cpt = 0

function saveBooster(){ 
    localStorage.setItem("openBooster", openBooster) 
}

function getCollection(){ 
    return JSON.parse(localStorage.getItem("collection")) || {} 
}
function getLastCard(){
    return JSON.parse(localStorage.getItem("lastCard")) 
}
function saveCard(card){ 
    let collection = getCollection() 
    if (collection[card.country] === undefined){ 
        collection[card.country] = {}
    }
    if (collection[card.country][card.booster] === undefined){ 
        collection[card.country][card.booster] = {booster: card.booster, rarity: card.boosterRarity, models: {}} 
    }
    let models = collection[card.country][card.booster]["models"]
    if (models[card.carRarity] === undefined){ 
        models[card.carRarity] = {} 
    }
    if (models[card.carRarity][card.car] === undefined){ 
        models[card.carRarity][card.car] = 0 
    }
    models[card.carRarity][card.car] += 1 
    localStorage.setItem("collection", JSON.stringify(collection)) 
    localStorage.setItem("lastCard", JSON.stringify(card))
}

saveBooster()
dispo.textContent = `${localStorage.getItem("openBooster")}` 

function resetCardDisplay() {
    cardState = "closed";
    displayResult.style.width = "0";
    displayResult.style.height = "0";
    displayResult.style.backgroundImage = "none";
    pCar.textContent = ""
    pCountry.textContent = ""
    pCarRarity.textContent = ""
    pBooster.textContent = ""
    pBoosterRarity.textContent = ""
    imgCar.removeAttribute("src")
    if (statsContainer.parentNode === displayResult) {
        displayResult.removeChild(statsContainer)
    }
}

displayResult.addEventListener("click", (event) => {
    if (cardState === "back") {
        cardState = "front";
        displayResult.style.backgroundImage = 'url("assets/imgs/face-carte.png")';
        if (statsContainer.parentNode !== displayResult) {
            displayResult.appendChild(statsContainer)
        }
    } else if (cardState === "front") {
        resetCardDisplay();
    }
});

function selectBtn(elt){
    elt.addEventListener("click", (event) => {
        if (openBooster > 0){
            let country = elt.dataset.collection
            openBooster = openBooster - 1
            saveBooster() 
            dispo.textContent = `${localStorage.getItem("openBooster")}`
            let collection = collectionList[country]
            let res = []
            for (let modelRarityitem of Object.keys(collection)){
                res.push(collection[modelRarityitem]["rarity"])
            };
            if (res.length === 0){
                return
            }
            let rarity = modelRarity()
            while (!res.includes(rarity)){
                rarity = modelRarity()
            }
            let listBoosterAvailable = []
            for (let modelRarityitem of Object.keys(collection)){
                if (collection[modelRarityitem]["rarity"] === rarity){
                    listBoosterAvailable.push(collection[modelRarityitem])
                }
            }
            let item = listBoosterAvailable[Math.floor(Math.random() * listBoosterAvailable.length)]
            let rarityList = Object.keys(item["models"])
            let rarityItem = rarityList[Math.floor(Math.random() * rarityList.length)]
            let car = item["models"][rarityItem][Math.floor(Math.random() * item["models"][rarityItem].length)]
            if (rarityItem === "epique" || rarityItem === "legendary"){
                let temp = JSON.parse(localStorage.succes);
                temp[3][1] += 1;
                localStorage.succes = JSON.stringify(temp);
            }
            let card = {car: car, country: country, carRarity: rarityItem, booster: item["booster"], boosterRarity: item["rarity"]}
            saveCard(card)
            let lastCard = getLastCard()
            pCar.textContent = `${lastCard["car"]}` 
            pCountry.textContent = `${lastCard["country"]}` 
            pCarRarity.textContent = `${lastCard["carRarity"]}` 
            pBooster.textContent = `${lastCard["booster"]}`
            loadCarImage(`assets/imgs/images/${lastCard["country"]}/${lastCard["booster"]}/${lastCard["car"]}`, lastCard["car"])
            if (statsContainer.parentNode === displayResult) {
                displayResult.removeChild(statsContainer)
            }
            let temp = JSON.parse(localStorage.succes)
            temp[0][1] += 1
            temp[2][1] += 1
            localStorage.succes = JSON.stringify(temp)

            cardState = "back";
            displayResult.style.width = "12rem"
            displayResult.style.height = "18rem"
            displayResult.style.backgroundImage = 'url("assets/imgs/card.png")';
        }
    });
};


function modelRarity(){
    let res = Math.floor(Math.random() * 550);
    if (res === 549){
        return "mythic";
    }
    else if (res >= 530){
        return "legendary";
    }
    else if (res >= 500){
        return "epique";
    }
    else if (res >= 425){
        return "rare";
    }
    else if (res >= 300){
        return "common";
    }
    else{
        return "veryCommon";
    };
};

btns.forEach(selectBtn);

function translateTimer(timer) {
    let resM = 0;
    let resS = 0;

    while (timer >= 1000) {
        if (timer >= 1000 * 60) {
            resM += 1;
            timer -= 1000 * 60;
        }
        else {
            timer -= 1000;
            resS += 1;
        }
    }
    return [resM, resS];
}

setInterval(()=> {
    cpt += 1000
    let tempo = translateTimer(300000-cpt)
    timer.textContent = `${tempo[0]}:${String(tempo[1]).padStart(2, "0")}`
    if (tempo[0] === 0 && tempo[1] === 0){
        if (openBooster < 10){
            openBooster += 1
            saveBooster() 
        }
        dispo.textContent = `${localStorage.getItem("openBooster")}`
        cpt = 0
    }
}, 1000)

const displaycollection = document.querySelector(".collection")
const btnsG = document.querySelector(".btns-carrouselg")
let collections = ["france", "allemagne", "italie", "royaume-uni", "suède", "espagne", "tchéquie", "états-unis", "japon", "corée du sud", "chine", "inde"]
let index = 0
btnsG.addEventListener("click", (event) =>{
    index += 1
    if (index >= collections.length){
        index = 0
    }
    displaycollection.textContent = `${collections[index]}`
    btns[0].dataset.collection = collections[index]
})

const btnsD = document.querySelector(".btns-carrouseld")
btnsD.addEventListener("click", (event) =>{
    index -= 1
    if (index === -1){
        index = collections.length-1
    }
    displaycollection.textContent = `${collections[index]}`
    btns[0].dataset.collection = collections[index]
})

function displayLocalStorage(){
    console.log(localStorage)
}