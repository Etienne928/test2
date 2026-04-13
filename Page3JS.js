function AffichageTexte(){
    document.getElementById("siteJS").innerHTML =
    "Adresse : 17 Bd Flandres Dunkerque 1940, 56100 Lorient";
    document.getElementById("siteJS").style.fontSize="30px";
    document.getElementById("siteJS").style.color="black";
    document.getElementById("siteJS").style.backgroundColor="blue";
}
function AffichageTexte1(){
    document.getElementById("button-consul").addEventListener("click", function () {
        document.getElementById("consultationJS").textContent =
            new Date().toLocaleString("fr-FR",{
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
    }); 
}
