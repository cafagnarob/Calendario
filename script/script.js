// APPUNTAMENTI
// un appuntamento sarà una STRINGA->'12:00 - Commercialista', '20:30 - Cinema', ecc...
// per fare cio abbiamo bisogno di un Array di Array
// [ mese
// [giorno 1] [giorno 2] [3] [4] [5] [6] [7]
// [etc.] [] [] [] [] [] []
// [] [] [] [] [] [] []
// [] [] [] [] [] [] []
// [] [] []
// ]
// per gli appuntamenti all'interno di un Array inseriamo una STRINGA '12:00 - Commercialista'
// Creiamo la cassettiera, inizialmente vuota
const appointments = []
// la cassettiera all'inizio è un array vuoto alla linea 158 la riempiamo di altri array vuoti

// CALENDARIO STRUTTURA
// per prima cpsa cerchiamo di riempire l'h1 con il nome del mese corrente

// ogni volta che apriamo la pagina il browser dovra capire la data corrente (dal sistema operativo)
// per farlo, creiamo un OGGETTO DI TIPO DATA
const now = new Date()
// stiamo utilizzando una funzione costruttore per creare un oggetto di tipo DATE e assegnamo una costante.
// now è una fotografia dell'istante del caricamento della pagina.
// now è pieno di oggetti
console.log(now.getTime())
// quello che esce nella console è il numero di millisecondo dal 1 gennaio 1970 ad oggi.

// creiamo un array di mesi
const monthsInItalian = [
  "gennaio",
  //   0
  "febbraio",
  //   1
  "marzo",
  //   2
  "aprile",
  //   3
  "maggio",
  //   4
  "giugno",
  //   5
  "luglio",
  //   6
  "agosto",
  //   7
  "settembre",
  //   8
  "ottobre",
  //   9
  "novembre",
  //   10
  "dicembre ",
  //   11
]

// now non espone solo il numero di millisecondi, ma noi utilizzeremo now per capire in che mese siamo

const calculateCurrentMonthForH1 = function () {
  // riempriamo l'h1 con il mese corrente
  // prendiamo il riferimento della pagina dell'h1

  const h1 = document.querySelector("h1")
  //   abbiamo preso il primo H1 (in questo caso è anche l'ultimo) <h1></h1>
  console.log("il valore di now.getMonth è " + now.getMonth())
  // con il metodo getMonth possiamo risalire al mese. ma con indici 0,1,2 infatti oggi è marzo è in console il risultato è 2
  const currentMonthIndex = now.getMonth()
  // come detto risultato è 2
  const currentMonth = monthsInItalian[currentMonthIndex]
  //   inseriamo l'ndice del mese attuale all'interno delle graffe e da lì estrapoliamo il mese attuale in italiano.
  h1.innerText = currentMonth
  //   inseriamo il testo del array di mesi nell'h1 <h1> Marzo </h1>
}
calculateCurrentMonthForH1()

// ora dobbiamo creare la griglia del calendario
// marzo ne ha 31 ma non sarà sempre cosi come sappiamo
// per sapere quanti giorni ci sono nel mese attuale dobbiamo prendere il primo giorno del mese successivo, togliere 1 giorno e cosi sappiamo l'ultimo giorno del mese attuale
// 1 aprile - 1 giorno = 31 marzo (31 è il numero di giorni a marzo )

const numberOfDaysInCurrentMonth = function () {
  // calcoliamo il primo giorno del mese successivo
  // per farlo generiamo un new Date() nel futuro
  // troviamo il mese corrente
  const currentMonthIndex = now.getMonth()
  // 2 marzo
  const currentYear = now.getFullYear()
  // 2026
  // ora con queste info posso creare la data nel futuri del primo giorno del mese successivo
  // voglio creare una data es.-> new Date(2026,3,1) yyyy mm dd -> 1 aprile 2026
  //   new Date(currentYear, currentMonthIndex + 1, 1)
  //   questa data troverebbe sempre il 1 del mese successivo a quello attuale
  //   oggi abbiamo trovato il 1 aprile ma io voglio ottenere il 31 marzo.
  const lastDayOfMonth = new Date(currentYear, currentMonthIndex + 1, 0)
  //   questo è il 31 marzo, se l'ultima cifra è 1 è il primo giorno del mese, se è 0 è l'ultimo giorno del mese corrente.
  //   si utilizza +1 poiche ci serve il mese successivo a quello attuale.
  // ora che ho ottenuto questo posso estrapolare il numero del giorno -> questo è il numero di cella da creare.
  const numberOfDays = lastDayOfMonth.getDate()
  // 31... il return è un numero
  return numberOfDays
}
const numberOfCells = numberOfDaysInCurrentMonth()
// ritorna un NUMERO, precisamente il numero di giorni nel mese corrente e quindi il numero di celle da creare nel calendario.
console.log(`il mese corrente, Marzo ha ${numberOfCells} giorni`)

// ora che so quanti giorni ha il mese corrente posso creare le celle del calendario
// dovro crearne 31 per marzo

// facciamo una funzione che crea le celle

const createCalendarCells = function () {
  // in questa funzione appenderemo alla sezione vuota del calendario 'numberOfCells' celle
  // prendiamo un riferimento alla section vuota in html
  const emptySectionInHTML = document.getElementById("calendar")
  // per number of cells volte
  for (let i = 0; i < numberOfCells; i++) {
    // qui creiamo una sola cella e la ripetiamo per la lunghezza dei giorni del mese

    // creiamo una cella
    const dayCell = document.createElement("div")
    // <div></div>
    // aggiungiamo al div vuoto una classe CSS 'day', che lo rende inlineblock, dimensionato ecc.
    dayCell.classList.add("day")
    // la cella day è preconfezionata da CSS
    // ora creiamo il contenuto, che avrà il numero del giorni -> dobbiamo creare e inserire un H3
    const dayCellValue = document.createElement("h3")
    // <h3></h3>
    // inserisco dentro questo h3 il giorno corrente

    // ??????????
    // dayCellValue.innerText = i
    // ??????????
    // bisogna scrivere i+1 poiche i è l'indice ma noi abbiamo bisogno del numero preciso del giorno
    dayCellValue.innerText = i + 1

    // appendiamo l'h3 al div della cella
    dayCell.appendChild(dayCellValue)
    // <div class='day'> <h3> 1</h3> </div>

    // CHICCA: prima di appendere dayCell al calendario, controlliamo se questa è proprio la cella della giornata attuale.
    // proviamo ad assegnare al giorno corrente uno stile particolare  per evidenziarlo.
    // quindi ad un solo Div (quello del giorno attuale) dobbiamo affidare una classe Css,
    // per fare questo possiamo fare un if

    if (i + 1 === now.getDate()) {
      // dobbiamo mettere i+1 poiche i è l'indice quindi indica il giorno precedente all'attuale
      dayCell.classList.add("color-epic")
      //   color-epic è la classe CSS da affidare a questa cella
    }

    // ultima cosa prima di appendere la cella nella section la rendiamo cliccabile. la cella non esiste in HTML (ancora) non posso sfruttare onclick o altri metodi, devo fare  il metodo via javascript.

    //a dayCell diamo un addeventlistner, indichiamo quale evento (in questo caso 'click') e dichiariamo cosa uccede al click (function(){})

    dayCell.addEventListener("click", function () {
      console.log("cella cliccata!", i + 1)

      //   però prima di evidenziata la cella cliccata voglio deselezionare le celle potenzialmente già 'selected' -> TOLGO TUTTE LE CLASSI SELECTED GIA APPLICATE
      const previousSelected = document.querySelector(".day.selected")
      // questa se esiste è la cella precedentemente selezionata
      if (previousSelected !== null) {
        //  se c'è gia una cella selezionata....la deseleziono
        previousSelected.classList.remove("selected")
        // le tolgo la class CSS 'selected' per toglire il bordo viola.

        // voglio portare il suo numero nella sezione del form in basso a sx
        // prendiamo un riferimento alla sezione del form in basso a sx
        const spnaWithDay = document.getElementById("newMeetingDay")
        // adesso sovrascrivo il titolo provvisorio
        spnaWithDay.innerText = i + 1
        // sostituisco l'etichetta della cella
        spnaWithDay.classList.add("hasDay")
        // aggiungo una classe Css a spanWithDDay per modificarne l'aspetto.
      }

      //   voglio evidenziare la cella cliccata
      dayCell.classList.add("selected")

      //   aggiungiamo una classe al dayCell
      // richiamiamo la funzione  fillAppointmentsList cosi quando clicchiamo su una cella vediamo la lista di appuntamenti
      //   questa funziona è dichiarata qui ma scritta e formulata successivamente (penultima funzione)

      // ora mostro la sezione degli appuntamenti se ci sono gli appuntamenti altrimenti la nascondo
      if (appointments[i].length > 0) {
        fillAppointmentsList()
        showAppointments()
      } else {
        hideAppointments()
      }
    })

    // appendo la daycell alla section del calendario (vuota)
    emptySectionInHTML.appendChild(dayCell)

    // inoltre per ogni giorno del calendario, creo un cassetto nella cassettiera
    appointments.push([])
    // i nostri cassetti sono array vuoti all'internop di un array vuoto (cassettiera)
  }
}
createCalendarCells()
// con questo abbiamo finito la creazione della pagina del calendario con i giorni e il mese corrente

// ora gestiamo l'interazione con il form:
// il form ha uno spazio per selezionare il giorno (che gia si riempie correttamente), per selezionare l'ora e per scrivere un nome per l'appuntamento quello che manca è interagire con il suo evento di submit e inserire la stringe dell'evento nel cassettino giusto dell'Array cassettiera

// prendiamo un riferimento al form
const form = document.getElementById("meeting-form")
form.addEventListener("submit", function () {
  // decidiamo cosa fare quando il form viene inviato
  e.preventDefaul()
  // fermiamo il comportamento di default (ricarica pagina)
  // raccogliamo i dati del form

  // prendo prima i riferimento del due campi input!
  const newMeetingTimeInput = document.getElementById("newMeetingTime")
  const newMeetingNameInput = document.getElementById("newMeetingName")
  //   grazie a loro posso recuperare il valore dell'input-> proprietà.value
  const newMeetingTime = newMeetingTimeInput.value
  const newMeetingName = newMeetingNameInput.value
  // compongo la stringa relativa all'evento
  const appointment = `${newMeetingTime}-${newMeetingName}`
  // invio la stringa dell'evento nell Array corrispondente al giorno cliccato
  //   come trovo il cassetto giusto? io ho gia trasportato  in basso  a sx il numero corrispondente
  // recuperiamo questo valore
  const spanWithDDay = document.getElementById("newMeetingDay")
  //   questo è lo span contenento il valore del giorno in basso a sx
  // ora recupero il suo valore testuale con innerText
  const meetingDay = spanWithDDay.innerText
  //   esempio '31' (è una stringa) (il giorno selezionato)
  //   questo è l'etichetta del giorno non l'indice dell array
  //   da stringa devo portarlo a number ma soprattutto selezionare il giusto indice (vALORE-1)
  // questo è l'indizio più importante in quale cassetto riportare la stringa evento
  let meetingDayAsNumber = parseInt(meetingDay)
  //   da '31' a 31 (number)
  meetingDayAsNumber--
  // sottraggo 1 e individuo il giusto cassettino (array)
  appointments[meetingDayAsNumber].push(appointment)
  //   all'interno di APPOINTMENTS (attenzione alla S) di indice il giorno selezionato [meetingDayAsNumber] inserisco il mio appuntamento ('stringa con input ora e text')

  //   AGGIUNGIAMO IL DOT ALLA CELLA CON UN APPUNTAMENTO
  //   ora coloriamo la cella nel calendario in cui  abbiamo aggiunto l'appuntamento con un dot o altro
  // un trutto è individuare la cella che ha come class CSS 'selected'
  // creiamo uno span vuoto
  const dot = document.createElement("span")
  // aggiungiamo una classe Css per aggiungere stile
  dot.classList.add("dot")
  // inserisco questa span nella cella attualmente 'selected'
  //   prima pero prendiamo un riferimento della cella con classe 'selected'
  const selectedCell = document.querySelector(".selected")
  //   appendo il dot
  selectedCell.appendChild(dot)

  //   dobbiamo che attivare la funzione che mostra un <ul> degli eventi della giornata
  fillAppointmentsList()

  // gia che ci siamo mostriamo la sezione appuntamenti del giorno, che viene dichiaratanella funzione successivo
  // dobbiamo anche riempire la lista degli appuntamenti con gli eventi del giorno.
  showAppointments()

  //   svuoto il form perche ho gia salvato i dati
  form.reset()
})

const fillAppointmentsList = function () {
  // questa sezione si occupa di riempire la <ul> al momento vuota nel footer
  // quella che dovrebbe mostrarci gli appuntamenti del giorno esistenti
  const list = document.getElementById("appointmentsList")
  //   dobbiamo riempire con gli appuntamenti della giornata
  // prendo il calendario della cella 'selected', tolgo 1 al numero e apro il cassettino corrispondente
  const indiceCassettino = parseInt(selectedCell.innerText) - 1
  //   il valore di h3, es '31', trasformo in number (31)
  //   apro il cassetto dellacassettiera
  const arrayofAppointments = appointments[indiceCassettino]
  //   array di appuntamenti della giornata
  // ora riempiamo la lista
  const newLi= 

  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
  //   ????????????
}

// CREIAMO UNA PICCOLA FUNZIONE CHE MOSTRA LA FUNZIONE DEGLI APPUNTAMENTI DEL GIORNO CHE AVREBBE DISPLAY :NONE
const showAppointments = function () {
  // devo recuperare  dal DOM il div con id 'appointments'
  const appointmentsDiv = document.getElementById("appointments")
  // essendo questo elemento targhettato con un ID dobbiamo superare la specificità quindi andiamo ad aggiungere uno stile inline
  appointmentsDiv.style.display = "block"
}

const hideAppointments = function () {
  // questa funzione nasconde la sezione appuntamenti del giorno se non ci sono appuntamenti (la lista di appuntamenti vuoti)
  appointmentsDiv.style.display = "none"
}
