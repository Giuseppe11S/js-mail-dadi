/* 
Gioco dei dadi
Generare un numero random da 1 a 6, sia per il giocatore sia per il computer.
Stabilire il vincitore, in base a chi fa il punteggio più alto */


// Genera un numero casuale da 1 a 6 per l'user
let userBet = Math.floor(Math.random() * 6) + 1;
console.log('Il tuo numero è:', userBet);

// Genera un numero casuale da 1 a 6 per il computer
let computerBet = Math.floor(Math.random() * 6) + 1;
console.log('Il numero del computer è:', computerBet);

if(userBet > computerBet){
    console.log('Hai vinto!');
} else if(userBet < computerBet){
    console.log('Hai perso!');
} else {
    console.log('Pareggio!');
}
