const succes = JSON.parse(localStorage.getItem("succes"));
const suces1 = document.querySelector(".succes1");
const suces2 = document.querySelector(".sucess2");
const suces3 = document.querySelector(".success3");
const suces4 = document.querySelector(".succes4");
const suces5 = document.querySelector(".succes5");

suces1.textContent = `${succes[0][1]} / 5`;
// suces2.textContent = `${succes[1][1]} / 1`
suces3.textContent = `${succes[2][1]} / 10`
suces4.textContent = `${succes[3][1]} / 5 `
suces5.textContent = `${succes[4][1]} / 1`