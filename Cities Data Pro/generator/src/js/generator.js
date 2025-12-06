function randomItem(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function gerarNome() {
  const tipo = document.getElementById("tipo").value;
  let nome = "";

  if (tipo === "rua") nome = "Rua " + randomItem(ruas);
  if (tipo === "avenida") nome = "Avenida " + randomItem(avenidas);
  if (tipo === "bairro") nome = randomItem(bairros);
  if (tipo === "cidade") nome = randomItem(cidades);
  if (tipo === "distrito") nome = randomItem(distritos);

  document.getElementById("resultado").innerText = nome;
}
