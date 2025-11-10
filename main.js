const start = document.querySelector(".start");
const end = document.querySelector(".end");  
const procent = document.querySelector(".procent"); 
const time = document.querySelector(".time");   

const date1 = new Date("2025-11-10T15:00:00"); 
const date2 = new Date("2025-12-10T15:00:00");

start.innerHTML = "Начало: " + date1.toLocaleDateString();
end.innerHTML = "Конец: " + date2.toLocaleDateString();

function timer() {
const difDate = date2-date1;
const newDate = new Date();
const passTime = newDate - date1;
const res =((passTime/difDate)*100).toFixed(2);

procent.innerHTML = res + " %";
time.style.width = `${res}%`;
}

setInterval(timer,1000)