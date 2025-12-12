//Dichiariamo le variabili

const countdownOutput = document.getElementById("countdown");
const instructions = document.getElementById("instructions");
const numbersList = document.getElementById("numbers-list")
const answersForm = document.getElementById("answers-form");
const button = document.querySelector(".btn")

//andiamo a settare una variabile per i secondi 
let seconds = 30;

//mettiamo a schermo il countdown
countdownOutput.innerText = seconds;

//andiamo a settirare una variabile per countdown
const countdow = setInterval( () => {
    //Se i socondi scendono a 0
    if(seconds === 0){
        //blocchiamo la ripetizione temporale
        clearInterval(countdow);
        //rendiamo visibile il form coni numeri e il bottone
        answersForm.classList.remove("d-none");
        //togliamo da schermo il countdown
        countdownOutput.classList.add("d-none")
        //e le instruzioni
        instructions.innerText = "Inserisci i numeri che hai memorizzzato e guarda se hai vinto";

      //Altrmenti se non sono acnora a 0  
    } else {
        //decrementiamo i secondi
        seconds = --seconds;
        //teniamo a schermo il countdown
        countdownOutput.innerText = seconds;


        

    }

},1000)