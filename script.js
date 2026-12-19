// VagaSegura — JavaScript temporário de demonstração.
// As regras de verdade vão rodar no back-end em Python com Flask;
// este arquivo só mostra como a tela vai se comportar.

// Regras de demonstração: palavras que indicam cada sinal de alerta.
// Cada regra tem as palavras procuradas e o texto mostrado no resultado.
const rules = [
  {
    words: ["pix", "taxa", "pagamento", "pague"],
    label: "Pedido de Pix, taxa ou pagamento"
  },
  {
    words: ["crie uma conta", "criar conta", "conta no banco", "conta em banco"],
    label: "Pedido para criar conta em banco"
  },
  {
    words: ["código de verificação", "codigo de verificacao", "senha"],
    label: "Pedido de código de verificação ou senha"
  }
];

// Quando a pessoa clica no botão, roda a verificação abaixo.
document.querySelector("#check").addEventListener("click", () => {
  // Pega o texto digitado e deixa tudo em minúsculas
  // para comparar sem erro de maiúscula/minúscula.
  const text = document.querySelector("#job").value.toLowerCase();

  // Mantém só as regras em que alguma palavra aparece no texto.
  const found = rules.filter(rule =>
    rule.words.some(word => text.includes(word))
  );

  // Área da página onde o resultado vai aparecer.
  const result = document.querySelector("#result");

  // Caso 1: campo vazio, pede para colar a vaga primeiro.
  if (!text.trim()) {
    result.className = "low";
    result.innerHTML = "<strong>Cole primeiro o link ou texto da vaga.</strong>";

  // Caso 2: achou sinal de alerta, mostra risco alto e lista os motivos.
  } else if (found.length) {
    result.className = "high";
    result.innerHTML =
      "<strong>Risco alto — pare e confira.</strong><ul>" +
      found.map(rule => "<li>" + rule.label + "</li>").join("") +
      "</ul>Não pague, não crie conta e não envie código. " +
      "Volte à plataforma oficial.";

  // Caso 3: nenhum sinal conhecido,
  // avisa sem garantir que a vaga é segura.
  } else {
    result.className = "low";
    result.innerHTML =
      "<strong>Nenhum destes três sinais apareceu.</strong><br>" +
      "Isso não garante que a vaga é segura; " +
      "confira a empresa e o domínio do link.";
  }
});
