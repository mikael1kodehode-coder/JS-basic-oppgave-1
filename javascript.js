/******************************************************************************
OPPGAVE 1

Din første oppgave er å koble denne JavaScript-filen til index.html-filen
ved å bruke en av metodene vi viste i første forelesning.

<-- Finn index.html-filen i filutforskeren og koble den til denne filen,
javascript.js
******************************************************************************/

// Løs denne oppgaven i index.html

/******************************************************************************
OPPGAVE 2

I forrige undervisning lærte vi hvordan man lager variabler som kan holde ulike
typer verdier. Lag noen variabler med følgende datatyper:
- String (tekst)
- Number (tall)
- Boolean (sann/usann)
- Array (liste)

Du kan velge hva innholdet i variablene skal være. Prøv å bruke både let og 
const når du definerer variablene.
******************************************************************************/

// Skriv koden for oppgave 2 her
// String
let stringExample = "Hei hei!";
console.log(stringExample);
stringExample = "Nå er denne stringen inne i variablen";
console.log(stringExample);

// Number
let numberExample = 1337;
console.log(numberExample);

const ageExample = 18;
// ageExample = 12;
console.log(ageExample);

// Boolean
let trueExample = true;
let falseExample = false;
console.log(trueExample);
console.log(falseExample);

// Array
let arrayShoppinglist = ["Melk", "Ost", "Mel", "Hakket Tomat", "Oliven olje"];
console.log(arrayShoppinglist);

console.log(arrayShoppinglist[0]);
console.log(arrayShoppinglist[1]);
console.log(arrayShoppinglist[2]);
console.log(arrayShoppinglist[3]);
console.log(arrayShoppinglist[4]);
/******************************************************************************
OPPGAVE 3

Prøv ut noen av operatorene vi så på i forrige forelesning:
- Matematiske operatorer: +, -, /, *
- Forkortede operatorer: ++, --, +=, -=

Skriv noen eksempler der du tester disse operatorene.
******************************************************************************/

// Skriv koden for oppgave 3 her
let numOne = 2;
let numTwo = 35;

console.log(numOne + numTwo);
console.log(numTwo - numOne);
console.log(numTwo / numOne);
console.log(numOne * numTwo);

let firstName = "Ola";
let lastName = "Nordmann";

console.log("Generisk norsk navn er" + " " + firstName + " " + lastName);

let numberIncrease = 5;

numberIncrease++;
numberIncrease++;
numberIncrease++;
numberIncrease++;

console.log("etter økelse", numberIncrease);

let value = 15;
value += 15;
console.log("etter addisjon ", value);

value -= 5;
console.log("etter subtraksjon", value);

value *= 2;
console.log("etter multiplkasjon", value);

value /= 10;
console.log("etter divisjon", value);

/******************************************************************************
OPPGAVE 4

Skriv en IF/ELSE-betingelse som sjekker følgende:
1. At userName ikke er tom ("").
2. At userAge er 18 eller eldre.
3. At userIsBlocked er false.

(TIPS: Bruk && (logisk OG) for å sjekke alle tre betingelsene i én IF-setning.)

- Hvis alle disse betingelsene er oppfylt, skal du sette variabelen
userIsLoggedIn til true og goToPage til "/home". Deretter skriver du ut en 
velkomstmelding med console.log.

- Hvis noen av betingelsene IKKE er oppfylt, skal du skrive ut en feilmelding
med console.log.

Prøv å endre verdiene på variablene for å sikre at IF/ELSE-setningen din 
håndterer alle tilfeller korrekt.
******************************************************************************/

let userName = "";
let userAge = 18;
let userIsLoggedIn = true;
let userIsBlocked = false;
let goToPage = "";

// Skriv koden for oppgave 4 her
if (userName !== "" && userAge >= 18 && userIsBlocked === false) {
  userIsLoggedIn = true;
  goToPage = "/home";
  console.log("Velkommen!" + userName + "! Du er nå logget inn.");
} else {
  console.log("Feil: Du oppfyller ikke kravene for innlogging.");
}

// Test-utskrift
console.log("userIsLoggedIn:", userIsLoggedIn);
console.log("goToPage:", goToPage);
/******************************************************************************
OPPGAVE 5

Lag en variabel kalt userTitle og sett innholdet til å være:
- "Mr." hvis userMale er true, eller
- "Mrs." hvis userMale er false.

Bruk en ternary conditional for dette:

const variabel = betingelse ? "hvis sann" : "hvis usann";

Prøv å endre userMale til både true og false og bruk console.log for å sjekke
at betingelsen din fungerer som den skal.
******************************************************************************/

const userMale = false;

// Skriv koden for oppgave 5 her

let userTitle = userMale ? "Mr." : "Mrs.";

// Test
console.log("userMale:", userMale);
console.log("userTitle:", userTitle);
