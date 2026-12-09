// Copia o e-mail do Samuel pra área de transferência.
document.getElementById("botao-copiar").addEventListener("click", async () => {
  const aviso = document.getElementById("aviso-copiado");
  try {
    await navigator.clipboard.writeText("samu19092004@gmail.com");
    aviso.hidden = false;
  } catch (erro) {
    aviso.textContent = "Não consegui copiar. O e-mail é samu19092004@gmail.com";
    aviso.hidden = false;
  }
});
