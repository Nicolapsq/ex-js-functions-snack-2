// Snack 1
// Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.
function somma(num1, num2) {
  return num1 + num2;
};

const risultato = somma(2, 2);

console.log(risultato);

// Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile
const somma = function(num1, num2) {
  return num1 + num2;
};

console.log(somma(2, 2));

// Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.

const somma = (num1, num2) => num1 + num2;

console.log(somma(3, 3))

// Snack 2
// Crea una arrow function che calcola il quadrato di un numero.
// Definisci una funzione chiamata quadrato che accetta un numero e restituisce il suo quadrato in una sola riga.

const quadrato = num => num * num;

console.log(quadrato(5));

// Snack 3
// Crea una funzione eseguiOperazione
// Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.

function eseguiOperazione(num1, num2, funzioneOperazione) {
  return funzioneOperazione(num1, num2);
};

// oppure

const eseguiOperazione = (num1, num2, funzioneOperazione) => funzioneOperazione(num1, num2);

const somma = (num1, num2) => num1 + num2
const moltiplica = (num1, num2) => num1 * num2

console.log(eseguiOperazione(2, 3, somma));
console.log(eseguiOperazione(2, 3, moltiplica));

// Snack 4
// Crea un generatore di funzioni creaTimer
// Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!"

function creaTimer(ms) {
  return function() {
    setTimeout(() => {
      console.log("Tempo Scaduto!")
    }, ms);
  }
};

const timer = creaTimer(1000);

timer();

// Snack 5
// Crea una funzione stampaOgniSecondo con setInterval.
// Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.

function stampaOgniSecondo(mess) {
  setInterval(() => {
    console.log(mess)
  }, 1000)
};

stampaOgniSecondo("E' passato un secondo")

// Snack 6
// Crea un contatore automatico con setInterval
// Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo.

function creaContatoreAutomatico(ms) {
  let contatore = 0;
  return function() {
    setInterval(() => {
      contatore++;
      console.log("Contatore", contatore);
    }, ms);
  }
};

const tempo = creaContatoreAutomatico(1000);
tempo();

// Snack 7
// Crea una funzione che ferma un timer dopo un certo tempo
// Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.

function eseguiEferma(mess, start, stop) {
  setTimeout(() => {
    const intervallo = setInterval(() => {
      console.log(mess);
    }, 1000);

    setTimeout(() => {
      clearInterval(intervallo);
      console.log("Stop!");
    }, stop);
  }, start);
};

eseguiEferma("Ciao", 1000, 3000);

// Bonus
// Snack 8
// Crea una funzione che simula un conto alla rovescia
// Scrivi una funzione contoAllaRovescia che accetta un numero n e stampa il conto alla rovescia da n a 0, con un intervallo di 1 secondo tra ogni numero. Quando arriva a 0, stampa "Tempo scaduto!" e interrompe il timer.

function contoAllaRovescia(n) {
  let counter = n;
   const intervalId = setInterval(() => {
    console.log(n);
    if (counter > 0) {
      console.log(counter);
      counter--;
    } else {
      console.log("Tempo scaduto!");
      clearInterval(intervalId);
    }
  }, 1000);
};

contoAllaRovescia(3);

// Snack 9
// Creare una funzione che esegue una sequenza di operazioni con ritardi
// Scrivi una funzione sequenzaOperazioni che accetta un array di operazioni (funzioni) e un tempo di intervallo.
// Ogni operazione deve essere eseguita in sequenza con un ritardo uguale al tempo di intervallo.

function sequenzaOperazioni(operazioni, intervallo) {
  operazioni.forEach((operazione, indice) => {
    setTimeout(() => {
      operazione();
    }, indice * intervallo);
  });
};

sequenzaOperazioni([
  () => console.log("Operazione 1"),
  () => console.log("Operazione 2"),
  () => console.log("Operazione 3"),
  ], 1000);

// Snack 10
// Creare un throttler per limitare l’esecuzione di una funzione
// Scrivi una funzione creaThrottler che accetta una funzione e un tempo `limite`.
// Restituisce una nuova funzione che, quando chiamata ripetutamente, esegue l'operazione originale al massimo una volta ogni n millisecondi.

function creaThrottler(funzione, limite) {
  let ultimoEsecuzione = 0;

  return function(...args) {
    const ora = Date.now();

    if (ora - ultimoEsecuzione >= limite) {
      ultimoEsecuzione = ora;
      funzione(...args);
    } else {
      console.log("Non eseguito");
    }
  };
}

const throttledLog = creaThrottler(() => console.log("Eseguito!"), 1000);

throttledLog();
throttledLog();

setTimeout(throttledLog, 1500);
