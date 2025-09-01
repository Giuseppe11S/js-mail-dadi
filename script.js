/* Crea una lista di email di invitati ad una festa.
Chiedi all’utente la sua email,
controlla che sia nella lista di chi può accedere,
stampa un messaggio appropriato sull’esito del controllo, utilizzando un ciclo for.
‼️ Non è consentito usare nessun metodo proprio degli array (come includes, per esempio).
Si può fare? Certo che si basta ragionare un po’.
Nota: 
Non è necessario provvedere alla validazione delle email */

const userEmail = [
  "marco.rossi@gmail.com",
  "laura.bianchi@outlook.com",
  "giuseppe.verdi@gmail.com",
  "francesca.neri@outlook.com",
  "andrea.ferrari@gmail.com",
  "silvia.galli@outlook.com",
  "luca.moretti@gmail.com",
  "martina.russo@outlook.com",
  "fabio.conti@gmail.com",
  "elena.marini@outlook.com"
];

// Prompt per chiedere all'utente la sua email
let inputEmail = prompt('Inserisci la tua email');

// Variabile che serve per trovare se l'utente fa parte della lista o no
let trovato = false;

// Ciclo per cercare all'interno dell'array
for(let i = 0; i < userEmail.length; i++){
  if(inputEmail === userEmail[i]){
    trovato = true;
    break;
  }
}

if(trovato){
  console.log('Puoi accedere')
} else if (!trovato){
  console.log('Non puoi accedere')
};