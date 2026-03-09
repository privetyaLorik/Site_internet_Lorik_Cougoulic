document.getElementById("mail_barre").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;

    console.log("Email récupéré :", email);

    // vide la barre après envoi
    document.getElementById("email").value = "";
});

