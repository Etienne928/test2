document.addEventListener("DOMContentLoader", ()=>{
    const description = {
        "droit.jpeg": "droit",
        "ENSIBS.jpeg": "droit",
        "IAE.jpeg": "IAE",
        "IUT.jpeg": "IUT",
        "Science.jpg": "SCience",
        "Ubs_paquebot.jpg": "paquebot",
        "Vannes.jpeg": "Vannes"
    };
    const zone = document.getElementById("description-text");
    document.addEventListener("click",(e) => {
            const nom = e.target.getAttribute("src");
            zone.textContent = description[nom] || "Aucune description disponible";
    });
});


