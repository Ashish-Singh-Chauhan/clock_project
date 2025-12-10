
let loc=document.querySelector("#location")
let date=document.querySelector("#date")
let month=document.querySelector("#month")
let year=document.querySelector("#year")
let hour=document.querySelector("#hour")
let min=document.querySelector("#min")
let sec=document.querySelector("#sec")
let mill=document.querySelector("#mill")

function rload(){
  let todays_date= new Date();
date.textContent=`${todays_date.getDate()}`
month.textContent=`${todays_date.getMonth()}`
year.textContent=`${todays_date.getFullYear()}`
hour.textContent=`${todays_date.getHours()}`
min.textContent=`${todays_date.getMinutes()}`
sec.textContent=`${todays_date.getSeconds()}`
loc.textContent=`${Intl.DateTimeFormat().resolvedOptions().timeZone}`
// mill.textContent=`${todays_date.getMilliseconds()}`
}
rload();
setInterval(rload,1000);