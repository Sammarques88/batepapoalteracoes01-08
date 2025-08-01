<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Sala - Conexus</title>
  <link rel="stylesheet" href="style.css" />
</head>
<?php Include "../parciais/header.php";?>
<body>
  <div class="sala">
    <header>
      <h2>Salas Ao Vivo - Conexus</h2>
      <button id="btnSair">Sair da Sala</button>
      <div id="cronometro"></div>
    </header>

    <div class="principal">
      <div class="video">
        <div id="userAvatar" class="avatar-circle"></div>
        <div class="controles">
          <button class="btn falso" title="Câmera desativada" disabled>🎥</button>
          <button class="btn falso" title="Microfone desativado" disabled>🎤</button>
          <button class="btn falso" title="Áudio desativado" disabled>🎧</button>
        </div>
      </div>

      <div class="usuarios" id="usuarios"></div>

      <div class="chat">
        <div id="mensagens" class="mensagens"></div>
        <form id="formMensagem">
          <input type="text" id="mensagem" placeholder="Digite sua mensagem..." autocomplete="off" />
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  </div>

  <script src="script.js"></script>
</body>
<?php Include "../parciais/footer.php";?>
</html>