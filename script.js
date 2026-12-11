
async function envoyerDonnees(payload,road) {
  const response = await fetch("https://manager-cd7v.onrender.com"+road, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erreur HTTP : ${response.status}`);
  }

  const resultat = await response.json();
  return resultat;
}
let timeoutAlerte = null;
let timeoutMasquage = null;

function divText(text) {
  const divAlerte = document.querySelector(".DIV_text");
  const paragraphe = document.getElementById("DIV_text_p");

  clearTimeout(timeoutAlerte);
  clearTimeout(timeoutMasquage);

  paragraphe.textContent = text;
  divAlerte.style.display = "block";
  divAlerte.classList.add("est-cache");

  // Force le navigateur à appliquer l'état caché avant d'animer l'apparition
  void divAlerte.offsetWidth;
  divAlerte.classList.remove("est-cache");

  timeoutAlerte = setTimeout(() => {
    divAlerte.classList.add("est-cache");

    // Cache complètement après la fin de la transition (0.35s = 350ms)
    timeoutMasquage = setTimeout(() => {
      divAlerte.style.display = "none";
    }, 350);
  }, 3000);
}


const DIV_principal = ["overlay","DIV_home","DIV_login","DIV_average","DIV_chess"];
let dataSend = "login";


function createPage(){ // Change la page de Login vers Create et inversement (sans dupliquer en html)
  const elmentTOcreate = ["create", "create", "back login", "create"];
  const elmentTOlogin = ["login", "login", "create", "login"];
  let elment;
  if(dataSend == "login"){elment = elmentTOcreate;} else {elment = elmentTOlogin;}
  dataSend = elment[0];
  document.getElementById("H2_login").textContent = elment[1];
  document.getElementById("BUT_login1").textContent = elment[2];
  document.getElementById("BUT_login2").textContent = elment[3];
}
function reinsertionText(){
  dataSend = "login";
  document.getElementById("H2_login").textContent = "login";
  document.getElementById("BUT_login1").textContent = "create";
  document.getElementById("BUT_login2").textContent = "login";
}
function openDIV(DIV){ // Ferme les ancienne div et ouvre la nouvelle
  if(DIV != "DIV_login"){ 
    for(let i = 0; i < DIV_principal.length;++i){
      document.getElementById(DIV_principal[i]).style.display =  "none";
    }
  } else { document.getElementById("overlay").style.display = "block";}
  reinsertionText();
  document.getElementById(DIV).style.display = "block";
}

async function login(){
  const dataToSend = {
    "name":document.getElementById("IN_login1").value,
    "pass":document.getElementById("IN_login2").value,
  };
  const data = await envoyerDonnees(dataToSend,"/api/"+dataSend);
  if(data["connect"]){
    document.getElementById("BUT_login_settings").textContent = dataToSend["name"];
    document.getElementById("BUT_login").style.display = "none";
    document.getElementById("BUT_login_settings").style.display = "block";
    openDIV("DIV_home");
    console.log(data["text"]);
    divText(data["text"]);
  }
}
async function testServ() {
  const divAlerte = document.querySelector(".DIV_text");
  const paragraphe = document.getElementById("DIV_text_p");

  clearTimeout(timeoutAlerte);
  clearTimeout(timeoutMasquage);

  paragraphe.textContent = "Connexion au serveur en cours...";
  divAlerte.style.display = "block";
  divAlerte.classList.add("est-cache");
  void divAlerte.offsetWidth;
  divAlerte.classList.remove("est-cache");

  try {
    const data = await envoyerDonnees({}, "/api/test");
    divText(data.text || "Serveur connecté !");
  } catch (erreur) {
    console.error(erreur);
    divText("Erreur de connexion au serveur. Attendez que nos equipes interviennent");
  }
}
testServ();
  

