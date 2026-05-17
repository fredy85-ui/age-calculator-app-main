const calculator = document.querySelector(".calculator")

const input = document.querySelectorAll(".calculator__input");
const errorDate= document.querySelector(".error-date");

const listaMeses=[ 2 ,4 , 6 ,9 ,11]

/*resultado variables*/
const ageYear= document.querySelector(".result__year--age");
const ageMonth= document.querySelector(".result__month--age");
const ageDay= document.querySelector(".result__day--age");

let intervaloYear ;
let intervaloMonth ;
let intervaloDay;

function errores(error,item) {
    const errorEmpty = item.closest(".calculator__inputs-box").querySelector(`${error}`);
    const errorLabel = item.closest(".calculator__inputs-box").querySelector(".calculator__label");
    const errorInput= item.closest(".calculator__inputs-box").querySelector("input");
    errorEmpty.classList.remove("desactivar-error")
    errorLabel.classList.add("error-label")
    errorInput.classList.add("error-input")
    
}

function febrero(year, month , day) {
    const biciesto = (year%4==0 && year%100!=0) || year%400==0;
    if(month===2 && biciesto){
        return day>29
    }
    if(month===2){
        return day>28
    }
    return false
}

function dayValid(month , day) {
    if(listaMeses.includes(month)){
        return day>30
    } 

    return false;
    
}

function limpiar() {
    ageDay.textContent="--"
    ageMonth.textContent="--"
    ageYear.textContent="--"
    clearInterval(intervaloYear)
    clearInterval(intervaloMonth)
    clearInterval(intervaloDay)
    input.forEach(item => {
        const limpiarError = item.closest(".calculator__inputs-box").querySelectorAll("span");
        const limpiarLabel = item.closest(".calculator__inputs-box").querySelector("label");
        limpiarLabel.classList.remove("error-label")
        item.classList.remove("error-input")

        limpiarError.forEach(element => {
            element.classList.add("desactivar-error")
            
        });
    });
    
}

function logica(year , month , day) {
    const today = new Date()
    const dateDay= today.getDate();
    const dateMonth=today.getMonth()+1;
    const dateYear=today.getFullYear();
    let resultDay=0;
    let resultMonth=0;
    let resultYear=0;

    resultYear = dateYear -year
    resultMonth = dateMonth - month
    resultDay = dateDay -day

    if(resultMonth<0){
        resultYear = resultYear-1;
        resultMonth = resultMonth +12;
    }
    

    if(resultDay<0){
        if(listaMeses.includes(dateMonth-1)){
            resultDay= resultDay +30 
        }else{
            resultDay = resultDay +31;
        }
        resultMonth =resultMonth -1
    }

    if(resultYear<0){
        errorDate.classList.remove("desactivar-error")
        return; 
        
        
    }
    let  upYear =0
    let upMonth=0
    let upDay=0
    intervaloYear= setInterval(() => {
        ageYear.textContent=`${upYear}`
        if (upYear===resultYear) {
            clearInterval(intervaloYear)
        }
        upYear +=1
    }, 100);
    intervaloMonth= setInterval(() => {
        ageMonth.textContent=`${upMonth}`
        if (upMonth===resultMonth) {
            clearInterval(intervaloMonth)
        }
        upMonth +=1
    }, 100);
    intervaloDay= setInterval(() => {
        ageDay.textContent=`${upDay}`
        if (upDay===resultDay) {
            clearInterval(intervaloDay)
        }
        upDay +=1
    }, 100);


}


calculator.addEventListener("submit" , (e)=>{
    e.preventDefault();
    limpiar();
    const day =parseInt(document.getElementById("day").value);
    const month =parseInt(document.getElementById("month").value);
    const year =parseInt(document.getElementById("year").value);
    /* */
    const dayRange= day>0 && day<32
    const monthRange= month>0 && month<13
    const yearRange= year>1926 && year<2027
    const comprobrarFebrero=febrero(year , month , day)
    const comprobrarValidDay=dayValid(month , day)
    let calcular=false;

    
    input.forEach(item => {

        if(item.value==""){
            errores(".error-empty" , item)
        }else if(!dayRange || !monthRange || !yearRange){
            if(item.id==="day" && !dayRange){
                errores(".error-valid" , item)
            }
            if(item.id==="month" && !monthRange){
                errores(".error-valid" , item)
            }
            if(item.id==="year" && !yearRange){
                errores(".error-valid" , item)
            }
                    
        }else{
            calcular=true
        }
    });
    if((comprobrarFebrero || comprobrarValidDay) && monthRange && dayRange && yearRange   ){
        errorDate.classList.remove("desactivar-error")
        calcular=false
    }
    if(calcular){
        logica(year , month , day)

    }

})

input.forEach(element => {
    element.addEventListener("input" , (e)=>{
        element.value = element.value.replace(/\D/g, "");
        if(element.id==="day"){
            element.value= element.value.slice(0 , 2)
        }
        if(element.id==="month"){
            element.value= element.value.slice(0 , 2)
        }
        if (element.id==="year") {
            
            element.value= element.value.slice(0 , 4)
        }
    })
});
