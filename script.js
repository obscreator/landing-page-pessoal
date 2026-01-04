const btnContato = document.getElementById("btnContato");

btnContato.addEventListener("click", () => {
  document.getElementById("contato").scrollIntoView({
    behavior: "smooth"
  });
});

document.getElementById("formContato").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Formulário pronto para integração!");
});
