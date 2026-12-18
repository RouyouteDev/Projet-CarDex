const img = document.querySelector(".img-flag")
const king = document.querySelector(".footer-img-dinoco")

img.addEventListener("click", (event) =>{
    king.style.transform = "translateX(1000%)"
    let temp = JSON.parse(localStorage.succes)
    temp[4][1] = 1
    localStorage.succes = JSON.stringify(temp)
    setTimeout(()=>{
        king.style.display = "none"
    }, 5500)
})