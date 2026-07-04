let Fullyear = []
let event = []

let whichMonth = 0
let whichYear = 0

import {
    EditEvent,
    delEvent,
} from "./storage.js"

import {
    openAddEvent
} from "./modal.js"


export function genrateYear(year, month, day, today, fulDate){
    Fullyear = []

    whichYear = year

    for(let i = 1; i < 13; i++){


        let TheMonth = {
            monthName: "",
            days: 0,
            startAtWeek: 0,
            year: 0
        }


        const daysInMonth = new Date(year, i, 0).getDate();
        let firstDay = new Date(year, i - 1, 1).getDay();
        firstDay = firstDay == 0 ? 6 : firstDay - 1
        const monthName = new Date(year, i - 1).toLocaleString('en-US', { month: 'long' });


        
        TheMonth.monthName = monthName
        TheMonth.days = daysInMonth
        TheMonth.startAtWeek = firstDay
        TheMonth.year = year
        Fullyear.push(TheMonth)
    }
    console.log(Fullyear)
    renderCalendar(day, year, month, fulDate)
    renderEventDays(year, month, day, fulDate)
}



export function renderCalendar(day, year, month, fulDate){
    whichMonth = month

    let box = document.getElementById("calendar")
    box.innerHTML = ""

    document.getElementById("titleMonth").textContent = Fullyear[month].monthName + " " + Fullyear[month].year

    
    let remains = Fullyear[month].days - Fullyear[month].startAtWeek
    for(let i = 0; i < Fullyear[month].startAtWeek; i++){
        let div = document.createElement("div")
        div.setAttribute("class", "another")
        div.textContent = remains += 1
        box.appendChild(div)
    }

    
    for(let i = 0; i < Fullyear[month].days; i++){

        let div = document.createElement("div")
        div.textContent = i + 1

        const checkYer = new Date()
        const checkyear = checkYer.getFullYear()

        if(i + 1 == day && checkyear == year){
            div.setAttribute("class", "today")
        }else if(i + 1 < day && checkyear == year){
            div.setAttribute("class", "passed")
        }



        if(localStorage.getItem("eventDays")){
            event = JSON.parse(localStorage.getItem("eventDays"))
            event.forEach(element => {
                if(element.year == year && element.month == month && element.day == i + 1){
                    div.classList.add("event")
                }
            });
        }

        div.addEventListener("click", (e) =>{


            if(e.target.classList.value == "event"){
                event.forEach(element => {
                    if(element.day == +e.target.textContent && element.month == month && element.year == year){
                        EditEvent(document.getElementById("editModal"), true, element, fulDate)
                    }
                });
            }else if(e.target.classList.value == ""){

                openAddEvent(document.getElementById("modal"), true)
                const formattedDay = String(+e.target.textContent).padStart(2, '0');
                const formattedMonth = String(month + 1).padStart(2, '0');
                document.getElementById("date").value = `${year}-${formattedMonth}-${formattedDay}`;

            }


        })


    
        box.appendChild(div)
    }

    color(whichMonth)
}

export function renderEventDays(year, month, day, fulDate){
    let box = document.getElementById("eventDays")
    box.innerHTML = ""


    for(let i = 0; i < event.length; i++){

        const monthName = new Date(year, event[i].month).toLocaleString('en-US', { month: 'long' });

        let dey = document.createElement("div")
        dey.setAttribute("class", "eventBox")

        let firstBox = document.createElement("div")
        let h4 = document.createElement("h4")
        h4.textContent = `${event[i].day} ${monthName} ${event[i].year}`
        let p = document.createElement("p")
        
        p.textContent = event[i].comment

        firstBox.appendChild(h4)
        firstBox.appendChild(p)

        let iconBox = document.createElement("div")
        let del = document.createElement("i")
        let edit = document.createElement("i")
        del.setAttribute("class", "fa-regular fa-trash-can del")
        edit.setAttribute("class", "fa-regular fa-pen-to-square edit")

        iconBox.appendChild(edit)
        iconBox.appendChild(del)

        dey.appendChild(firstBox)
        dey.appendChild(iconBox)

        box.appendChild(dey)



        edit.addEventListener("click", () => {
            EditEvent(document.getElementById("editModal"), true, event[i], fulDate)

        })

        del.addEventListener("click", () => {
            delEvent(i)
            genrateYear(year, month, day, fulDate)
        })
        
    }
}

export function scroll(direction, year, month, day, today, fuldate){
    if(direction == "right"){
        
    if(whichMonth + 1 >= 12){
        if(whichMonth = 0 == month && whichYear + 1 == year){
            genrateYear(year + 1, month, day, today, fuldate)
        }else if(whichMonth = 0 != month && whichYear + 1 == year){
            genrateYear(year, month = 0, day = 0, today, fuldate)
        }else if(whichYear + 1 != year){
            genrateYear(year + 1, month = 0, day = 0, today, fuldate)
        }
    }else if(whichMonth + 1 == month && whichYear == year){
        renderCalendar(day, year, month)
    }else if(whichMonth + 1 != month){
        renderCalendar(day = 0, year, whichMonth + 1)
    }

    }else if(direction == "left"){

        if(whichMonth - 1 == -1){
            if(whichMonth = 11 == month && whichYear - 1 == year){
                genrateYear(year -1, month = 11, day, today, fuldate)
            }else if(whichMonth = 11 != month && whichYear - 1 == year){
                genrateYear(year - 1, month = 11, day = 0, today, fuldate)
            }else if(whichYear - 1 != year){
                genrateYear(year - 1, month = 11, day = 0, today, fuldate)
            }
        }else if(whichMonth - 1 == month && whichYear == year){
            renderCalendar(day, year, month)
        }else if(whichMonth - 1 != month){
            renderCalendar(day = 0, year, whichMonth -1)
        }
    

    }

}   





function color(date){
    let head = document.getElementById("header")
    let body = document.getElementById("aside")


    if(date == 0 || date == 1 || date == 11){
        head.style.background = `url(/assets/images/0.jpg)`
        body.style.background = `url(/assets/images/0.jpg)`
    }else if(date == 2 || date == 3 || date == 4){
        head.style.background = `url(/assets/images/2.jpg)`
        body.style.background = `url(/assets/images/1.jpg)`
    }else if(date == 5 || date == 6 || date == 7){
        head.style.background = `url(/assets/images/3.jpg)`
        body.style.background = `url(/assets/images/4.jpg)`
    }else if(date == 8 || date == 9 || date == 10){
        head.style.background = `url(/assets/images/5.jpg)`
        body.style.background = `url(/assets/images/6.jpg)`
    }
}