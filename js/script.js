//DICHIARAZIONE VARIABILI

const countdownOutput = document.getElementById("countdown");
const instructions = document.getElementById("instructions");
const numbersList = document.getElementById("numbers-list")
const answersForm = document.getElementById("answers-form");
const button = document.querySelector(".btn")

//GENERAZIONE NUMERI RANDOM

//creiamo una funzione che genera numeri randominci in range
function getRandomNumInRange (min, max){
    return Math.floor(Math.random() * (max - min +1)) + min;
}

//ora una funzione che genera un tot di numeri random che non si possono riepetere
function  getArrayRandomNumInRange (minNum, maxNum, tot) {
    //creiamo un array vuoto dove i numeri andarro inseriti
    const numArray = [];
    //avviamo un ciclo while che si reitira finché la lunghezza dell'array non arriva al tot
    while(numArray.length < tot){
        //creiamo una costante dove salvare temporaneamnte il numero random
        const randomNum = getRandomNumInRange(minNum, maxNum);
        //controlliamo se quel numero non sia già contenuto dell'array
        if(!numArray.includes(randomNum)){
        //se non lo è lo pushamo dentro    
        numArray.push(randomNum);
        }
    }
    //ritorniamo la stringa di array con il tot di numeri
    return numArray;
}

//richiamo la funzione e la inseriamo negli appositi <li>

numbersList.innerHTML = `<li>${getArrayRandomNumInRange(1, 50, 5).join(' ')}</li>`;

//COUNTDOWN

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
        //togliamo da schermo i nuemri da ricordare
        numbersList.classList.add("d-none");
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

