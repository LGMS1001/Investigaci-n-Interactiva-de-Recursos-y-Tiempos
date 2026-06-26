const tarjetas = document.querySelectorAll(".card-recurso, .card-gantt");
tarjetas.forEach(card => {

card.addEventListener("click", ()=>{

const modal = document.getElementById(card.dataset.modal);

modal.style.display="flex";

});

});

const cerrar = document.querySelectorAll(".cerrar");

cerrar.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.parentElement.parentElement.style.display="none";

});

});

window.addEventListener("click",(e)=>{

document.querySelectorAll(".modal").forEach(modal=>{

if(e.target===modal){

modal.style.display="none";

}

});

});