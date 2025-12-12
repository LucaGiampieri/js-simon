//DICHIARAZIONE VARIABILI

const countdownOutput = document.getElementById("countdown");
const instructions = document.getElementById("instructions");
const numbersList = document.getElementById("numbers-list")
const answersForm = document.getElementById("answers-form");
const form = document.getElementById("answers-form");
const inputNumber = document.querySelectorAll("#input-group input");
const message = document.getElementById("message");
const button = document.querySelector(".btn");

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

//invoco la funzione e la salvo in un array
const numbers = getArrayRandomNumInRange(1, 50, 5);

//aggiungiamo un <li> per ogni numero
for (let i = 0; i < numbers.length; i++) {
    //creiamo un <li> e lo mettiamo in una varibile
    const li = document.createElement('li'); 
    //inseriamo il numero dentro
    li.textContent = numbers[i];  
    //lo aggiungiamo alla lista          
    numbersList.appendChild(li);             
}

//COUNTDOWN

//andiamo a settare una variabile per i secondi 
let seconds = 3;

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
    // un secondo
},1000)

//andiamo ad atttivare il button del form



form.addEventListener("submit", (event) => {
    // blocchiamo comportamento di base del form
    event.preventDefault();
    //creo un array vuoto in cui inserire u nemeri azzeccati
    const guessedNumbers = []
    //creiamo un ciclo per andare a verificare i numeri
    for (let i = 0; i < inputNumber.length; i++ ){
        //andiamo a creare una variabile dove salvare il numero dell'utente
        const userNum = Number(inputNumber[i].value);
        //andiamo a verificare se il numero dell'utente corrisponde a uno quelli generati randomicamente
       if( numbers.includes(userNum) && !guessedNumbers.includes(userNum)){
        //se combiaca lo salviamo
        guessedNumbers.push(userNum)
       }
    }
    //disabilitiamo il bottone
    button.disabled = true;
    
     // messaggio se non ci sono numeri che combaciano
    if (guessedNumbers.length === 0) {
        message.innerText = "Non hai indovinato nessun numero. Ritenta!";
        //se combaciano tutti i numeri
    } else if (guessedNumbers.length === numbers.length) {
        message.innerText = "Complimenti! Hai indovinato TUTTI i numeri!";
        //coloriamo di verde
        message.classList.add("text-success");
        //tolgiamo il rosso
        message.classList.remove("text-danger");
    } else {
        //se ci sono solo alcuni numeri che combaciano
        message.innerText = 
            "Hai indovinato " + guessedNumbers.length + " numero/i: " + guessedNumbers;
            //togliamo il rosso in modo che rimanga nero (nerutro)
            message.classList.remove("text-danger")
    }  
})

