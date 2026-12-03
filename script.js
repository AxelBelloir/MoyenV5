const DIV_principal = ["overlay","DIV_home","DIV_login","DIV_average","DIV_chess"];
let dataSend = "login";




async function envoyerDonnees(payload) {
  const response = await fetch("https://mon-serveur-python.onrender.com/api/traiter", {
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
