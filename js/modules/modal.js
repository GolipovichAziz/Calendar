export function openAside(target, closed){
    closed ? target.style.left = "0px" : target.style.left = "-1000px" 
}

export function openAddEvent(target, closed){
    closed ? target.style.top = "0px" : target.style.top = "-100%" 
}
