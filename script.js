// Aguarda o carregamento da página
document.addEventListener("DOMContentLoaded", function () {
  // Seleciona os elementos do aplicativo
  const marcador = document.getElementById("marcador");
  const produto = document.getElementById("produto");
  const instrucao = document.getElementById("instrucao");

  // Estado inicial do aplicativo
  produto.hidden = true;

  instrucao.textContent = "Aponte a câmera para o marcador do produto.";

  // Evento executado quando o marcador é reconhecido
  marcador.addEventListener("markerFound", function () {
    // Exibe as informações do produto
    produto.hidden = false;

    // Atualiza a mensagem de orientação
    instrucao.textContent = "Produto reconhecido com sucesso!";

    instrucao.style.backgroundColor = "rgba(25, 110, 65, 0.90)";

    console.log("Marcador identificado.");
    console.log("Produto: Perfume Feminino");
  });

  // Evento executado quando o marcador deixa de ser reconhecido
  marcador.addEventListener("markerLost", function () {
    // Oculta as informações do produto
    produto.hidden = true;

    // Retorna à mensagem inicial
    instrucao.textContent = "Aponte a câmera para o marcador do produto.";

    instrucao.style.backgroundColor = "rgba(0, 0, 0, 0.75)";

    console.log("Marcador fora do campo de visão.");
  });

  // Informa caso ocorra um erro no acesso à câmera
  window.addEventListener("camera-error", function () {
    instrucao.textContent =
      "Não foi possível acessar a câmera. Verifique as permissões.";

    instrucao.style.backgroundColor = "rgba(150, 30, 30, 0.90)";
  });

  console.log("Casa Mix AR iniciado.");
});
