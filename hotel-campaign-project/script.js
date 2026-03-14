const form = document.getElementById("form")
const msg = document.getElementById("msg")

form.addEventListener("submit", function(e){

e.preventDefault()

msg.innerText = "Reserva enviada com sucesso!"

})