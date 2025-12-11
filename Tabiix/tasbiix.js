const counter = document .querySelector  ("#counter")
const btnIncr = document .querySelector  ("#btnIncr")
const btnDecr = document .querySelector  ("#btnDecr")
const btnReset = document .querySelector  ("#btnReset")


let currentvalue = 0

btnIncr.addEventListener ("click" ,() => {
    currentvalue ++
    counter .innerHTML = currentvalue

    if(currentvalue ===10){
        counter.styl.color = "red"
    }else {
        counter.styl.color ="black"
    }

})


 
btnDecr.addEventListener ("click" ,() => {
    currentvalue --
    counter .innerHTML = currentvalue

    if (currentvalue >0 ) {
        currentvalue--
        counter.innerHTML = currentvalue
    }
})


btnReset.addEventListener ("click" ,() => {
    currentvalue = 0
    counter .textContent= currentvalue



})


