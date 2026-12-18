import { collectionList } from "./dico.js";

const displaycollection = document.querySelector(".collection")
const btnsG = document.querySelector(".btns-carrouselg")
const btnsD = document.querySelector(".btns-carrouseld")
const info = document.querySelector(".collection-info")
const cardsContainer = document.querySelector(".cards-container")

let collections = ["france", "allemagne", "italie", "royaume-uni", "suède", "espagne", "tchéquie", "états-unis", "japon", "corée du sud", "chine", "inde"]
let index = 0

function getCount(saved, country, brand, rarity, car){
    if (saved[country] === undefined || saved[country][brand] === undefined || saved[country][brand]["models"][rarity] === undefined){
        return 0
    }
    return saved[country][brand]["models"][rarity][car] || 0
}

function createP(className, text){
    let p = document.createElement("p")
    p.classList.add(className)
    p.textContent = `${text}`
    return p
}

function createCard(country, brand, rarity, car, count){
    let card = document.createElement("div")
    card.classList.add("dispayresults", "collection-card")
    if (count === 0){
        card.classList.add("locked") // 
        return card
    }
    card.classList.add("owned")

    let stats = document.createElement("div")
    stats.classList.add("card-stats")

    let img = document.createElement("img")
    img.classList.add("card-img")
    img.alt = car
    let path = `assets/imgs/images/${country}/${brand}/${car}`
    img.src = encodeURI(`${path}.jpg`)
    img.addEventListener("error", () => {
        if (img.src.endsWith(".jpg")){
            img.src = encodeURI(`${path}.png`)
        }
        else{
            img.style.visibility = "hidden"
        }
    })

    stats.append(
        createP("card-car", car),
        img,
        createP("card-country", country),
        createP("card-car-rarity", rarity),
        createP("card-booster", brand)
    )
    card.appendChild(stats)

    let nbr = document.createElement("span")
    nbr.classList.add("card-count")
    nbr.textContent = `x${count}`
    card.appendChild(nbr)
    return card
}

function displayCollection(){
    let saved = JSON.parse(localStorage.getItem("collection")) || {} 
    let country = collections[index]
    displaycollection.textContent = `${country}`
    cardsContainer.innerHTML = ""

    let totale = 0

    let owned = 0
    for (let brand of Object.keys(collectionList[country])){

        let item = collectionList[country][brand]
        let title = document.createElement("h2")
        title.classList.add("brand-title")
        title.textContent = `${item["booster"]}`
        let grid = document.createElement("div")
        grid.classList.add("brand-grid")

        for (let rarity of Object.keys(item["models"])){
            for (let car of item["models"][rarity]){
                let count = getCount(saved, country, brand, rarity, car)
                totale += 1
                
                if (count > 0){
                    owned += 1
                }
                grid.appendChild(createCard(country, brand, rarity, car, count))
            }
        }
        cardsContainer.append(title, grid)
    }
    info.textContent = `${owned} / ${totale} modèles découverts`
}

btnsG.addEventListener("click", (event) =>{
    index += 1
    if (index >= collections.length){
        index = 0
    }
    displayCollection()
})

btnsD.addEventListener("click", (event) =>{
    index -= 1
    if (index === -1){
        index = collections.length-1
    }
    displayCollection()
})

displayCollection()