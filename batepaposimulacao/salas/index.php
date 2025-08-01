<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Conexus - Entrada</title>
  <link rel="stylesheet" href="style.css" />
</head>
<?php Include "../parciais/header.php";?>
<body>
  <div class="entrada">
    <h1>Bem-vindo ao Conexus</h1>
    <form id="formEntrada">
      <label>Digite seu nome ou apelido:</label>
      <input type="text" id="nomeUsuario" required />

      <label>Escolha um tema:</label>
      <select id="tema">
        <option value="ansiedade">Ansiedade</option>
        <option value="depressao">Depressão</option>
        <option value="alcoolismo">Alcoolismo</option>
        <option value="vicio_jogos">Vício em Jogos</option>
        <option value="tdah">TDAH</option>
        <option value="autismo">Autismo</option>
        <option value="autoconhecimento">Autoconhecimento</option>
      </select>

      <label>Escolha seu avatar (opcional):</label>
      <input type="file" id="avatar" accept="image/*" />

      <button type="submit">Entrar na sala</button>
    </form>
  </div>

  <script>
    const formEntrada = document.getElementById("formEntrada");
    const inputNome = document.getElementById("nomeUsuario");
    const selectTema = document.getElementById("tema");
    const inputAvatar = document.getElementById("avatar");

    formEntrada.addEventListener("submit", (e) => {
      e.preventDefault();

      const nome = inputNome.value.trim();
      if (!nome) return alert("Por favor, digite seu nome ou apelido.");

      const tema = selectTema.value;

      // Se tiver imagem, ler como base64 para sessionStorage
      if (inputAvatar.files && inputAvatar.files[0]) {
        const reader = new FileReader();
        reader.onload = function (event) {
          const avatarBase64 = event.target.result;
          salvarEIr(nome, tema, avatarBase64);
        };
        reader.readAsDataURL(inputAvatar.files[0]);
      } else {
        // Sem imagem, envia vazio para usar inicial
        salvarEIr(nome, tema, "");
      }
    });

    function salvarEIr(nome, tema, avatarSrc) {
      sessionStorage.setItem("usuario", nome);
      sessionStorage.setItem("tema", tema);
      sessionStorage.setItem("avatarSrc", avatarSrc);
      window.location.href = "sala.php";
    }
  </script>
</body>
<?php Include "../parciais/footer.php";?>
</html>


