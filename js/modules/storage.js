let eventDays = []

if(localStorage.getItem("eventDays")){
    eventDays = JSON.parse(localStorage.getItem("eventDays"))
    console.log(eventDays)
}


export function addEvent(today){
    let date = document.getElementById("date").value
    let comment = document.getElementById("comment").value

    if(date == "" || comment == ""){
        alert("fill in the fields")
        return
    }


    if(date < today){
        alert("You can't highlight the past day.")
        return
        return
        reutn
    }


    const data = new Date(date)

    const day = data.getDate()
    const month = data.getMonth()
    const year = data.getFullYear()

    let eror = eventDays.find(item => item.day == day && item.month == month && item.year == year)

    if(eror){
        alert("you can't allocate an already allocated day.")
        return
    }


    let newEvent = {
        day: day,
        month: month,
        year: year,
        comment: comment
    }

    eventDays.push(newEvent)

    console.log(eventDays)

    localStorage.setItem("eventDays", JSON.stringify(eventDays))
}
 
export function EditEvent(target, closed, date, fulDate){
    closed ? target.style.top = "0px" : target.style.top = "-100%" 

    if(closed){
        const formattedDay = String(date.day).padStart(2, '0');
        const formattedMonth = String(date.month + 1).padStart(2, '0');
        document.getElementById("editDate").value = `${date.year}-${formattedMonth}-${formattedDay}`; 
        document.getElementById("editComment").value = date.comment
        console.log(date)


        document.getElementById("editAddEvent").addEventListener("click", () =>{
            
            let data = document.getElementById("editDate").value
            let comment = document.getElementById("editComment").value

            if(data == "" || comment == ""){
                alert("fill in the fields")
                return
            }

            if(fulDate > data){
                alert("You can't highlight the past day.")
                return
            }


            const trueDate = new Date(data);

            const day = trueDate.getDate();
            const month = trueDate.getMonth();
            const year = trueDate.getFullYear();


            for(let i = 0; i < eventDays.length; i++){
                

                if(date.day == eventDays[i].day && date.month == eventDays[i].month && date.year == eventDays[i].year){
                    let arry = eventDays.splice(i, 1)
                    console.log(arry, eventDays, date)


                    let eror = eventDays.find(item => item.day == day && item.month == month && item.year == year)

                    if(eror){
                        document.getElementById("modal").setAttribute("class", "error")
                        return
                    }

                    date.day = day
                    date.month = month
                    date.year = year
                    date.comment = comment

                    eventDays.push(date)
                    localStorage.setItem("eventDays", JSON.stringify(eventDays))
                    window.location.reload()

                }




                    
                    
            }

        })
    }
}


export function delEvent(index){

    eventDays = eventDays.filter(e => e !== eventDays[index])

    localStorage.setItem("eventDays", JSON.stringify(eventDays))
}