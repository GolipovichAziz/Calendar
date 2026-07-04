const today = new Date()

const day = today.getDate()
const month = today.getMonth()
const year = today.getFullYear()

const pad = (num) => String(num).padStart(2, '0');
const fulldate = `${year}-${pad(month + 1)}-${pad(day)}`;


import{
    openAside,
    openAddEvent,
} from "./modules/modal.js";

import{
    addEvent,
    EditEvent,
} from "./modules/storage.js";

document.getElementById("openAside").addEventListener("click", () => {
    openAside(document.getElementById("aside"), true)
})
document.getElementById("closeAside").addEventListener("click", () => {
    openAside(document.getElementById("aside"), false)
})

document.getElementById("addEventOpenModal").addEventListener("click", () => {
    openAddEvent(document.getElementById("modal"), true)
})

document.getElementById("modal").addEventListener("click", (e) => {
    if(e.target == document.getElementById("modal")){
        openAddEvent(document.getElementById("modal"), false)
    }
})

document.getElementById("addEvent").addEventListener("click", () => {
    addEvent(fulldate)
    openAddEvent(document.getElementById("modal"), false)
    genrateYear(year, month, day, today)
})

document.getElementById("editModal").addEventListener("click", (e) =>{
    if(e.target == document.getElementById("editModal")){
        EditEvent(document.getElementById("editModal"), false)
    }
})

import{
    genrateYear,
    renderCalendar,
    renderEventDays,
    scroll,
} from "./modules/calendar.js"

genrateYear(year, month, day, today, fulldate)

document.getElementById("leftScroll").addEventListener("click", () => {
    let text = document.getElementById("titleMonth").textContent.slice(-4)
    scroll("left", +text, month, day, today, fulldate)
})
document.getElementById("rightScroll").addEventListener("click", () => {
    let text = document.getElementById("titleMonth").textContent.slice(-4)
    scroll("right", +text, month, day, today, fulldate)
})


addEventListener("keydown", (e) =>{
    console.log(e.keyCode)

    if(e.keyCode == 27){
        openAside(document.getElementById("aside"), false)
        openAddEvent(document.getElementById("modal"), false)
        EditEvent(document.getElementById("editModal"), false)
    }
})

let dark = false
document.getElementById("OpendarkMode").addEventListener("click", () =>{
    dark ? document.getElementById("darkMode").href = "" : document.getElementById("darkMode").href = "/css/darkMode.css"
    dark = !dark
})
