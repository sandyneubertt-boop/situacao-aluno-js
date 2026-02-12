console.log("JS carregou!");

function calcularMedia() {
  console.log("Clique chegou na função!");

  let nome = document.getElementById("inNome").value;
  let nota1 = Number(document.getElementById("inNota1").value);
  let nota2 = Number(document.getElementById("inNota2").value);

  let outMedia = document.getElementById("outMedia");
  let outSituacao = document.getElementById("outSituacao");

  // validação simples (evita NaN)
  if (!nome || isNaN(nota1) || isNaN(nota2)) {
    alert("Preencha o nome e as duas notas corretamente.");
    return;
  }

  let media = (nota1 + nota2) / 2;
  outMedia.textContent = "Média das Notas: " + media.toFixed(1);

  if (media >= 7) {
    outSituacao.textContent = "Parabéns " + nome + "! Você foi aprovado(a)";
    outSituacao.style.color = "blue";
  } else {
    outSituacao.textContent = "Ops " + nome + "... Você foi reprovado(a)";
    outSituacao.style.color = "red";
  }
}

let btResultado = document.getElementById("btResultado");
btResultado.addEventListener("click", calcularMedia);
console.log("Evento registrado no botão!");
