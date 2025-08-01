// =======================================================
// LÓGICA DO MENU MOBILE (ORIGEM: CÓDIGO DO HEADER)
// =======================================================
const menuBtn = document.getElementById('menu-mobile');
const menuNav = document.getElementById('menu-mobile-nav');

// =======================================================
// LÓGICA DO CHAT (ORIGEM: SEU CÓDIGO JavaScript)
// =======================================================
const formMensagem = document.getElementById("formMensagem");
const mensagens = document.getElementById("mensagens");
const campoMensagem = document.getElementById("mensagem");
const avatarDiv = document.getElementById("userAvatar");
const cronometro = document.getElementById("cronometro");
const usuariosDiv = document.getElementById("usuarios");
const btnSair = document.getElementById("btnSair");

let usuario = sessionStorage.getItem("usuario") || "Visitante";
let tema = sessionStorage.getItem("tema") || "geral";
let avatarSrc = sessionStorage.getItem("avatarSrc") || "";

const nomesBots = ["Luna", "Caio", "Vera", "Leo", "Mika", "Ana"];
const moderador = "Moderador";

let chatLiberado = false;
let tentativasOfensivas = 0;
const palavrasProibidas = ["merda", "droga", "desgraça", "porra", "puta", "caralho", "bosta"];

function exibirAvatar() {
    avatarDiv.innerHTML = "";
    if (avatarSrc) {
        const img = document.createElement("img");
        img.src = avatarSrc;
        img.alt = usuario;
        avatarDiv.appendChild(img);
    } else {
        avatarDiv.textContent = usuario.charAt(0).toUpperCase();
    }
}

function criarUsuarios() {
    usuariosDiv.innerHTML = "";

    const modDiv = document.createElement("div");
    modDiv.textContent = moderador.charAt(0).toUpperCase();
    modDiv.title = moderador;
    modDiv.style.backgroundColor = "#f39c12";
    usuariosDiv.appendChild(modDiv);

    nomesBots.forEach((nome) => {
        const botDiv = document.createElement("div");
        botDiv.textContent = nome.charAt(0).toUpperCase();
        botDiv.title = nome;
        usuariosDiv.appendChild(botDiv);
    });

    const userDiv = document.createElement("div");
    userDiv.textContent = usuario.charAt(0).toUpperCase();
    userDiv.title = usuario;
    userDiv.style.backgroundColor = "#27ae60";
    usuariosDiv.appendChild(userDiv);
}

function verificarPalavrasProibidas(texto) {
    return palavrasProibidas.some(p => texto.toLowerCase().includes(p));
}

function adicionarMensagem(remetente, texto) {
    const msg = document.createElement("div");
    msg.innerHTML = `<strong>${remetente}:</strong> ${texto}`;
    mensagens.appendChild(msg);
    mensagens.scrollTop = mensagens.scrollHeight;
}

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function gerarRespostaBot(tema) {
    const respostas = {
        ansiedade: ["Respiro fundo e tento focar em algo positivo.", "Caminho e ouço música.", "Terapia me ajuda muito.", "Conversar alivia."],
        depressao: ["Falo com alguém de confiança.", "Lembro que é só uma fase.", "Rotina leve ajuda.", "Amigos são fundamentais."],
        alcoolismo: ["Vejo amigos lutando com isso.", "É um escape perigoso.", "Família apoia muito.", "Reconhecer é o primeiro passo."],
        vicio_jogos: ["Já perdi horas jogando.", "Equilíbrio é tudo.", "Tento controlar melhor.", "A rotina sofre com isso."],
        tdah: ["Uso alarmes e listas.", "Foco é difícil.", "Rotina estruturada salva.", "Técnicas de concentração ajudam."],
        autismo: ["Cada pessoa é única.", "Empatia é essencial.", "Precisamos ouvir mais.", "Diversidade é riqueza."],
        autoconhecimento: ["Tenho refletido mais.", "Escrevo diário.", "Terapia ajuda demais.", "Sempre dá pra aprender mais."],
        geral: ["Tenho pensado nisso.", "Tema importante.", "Refletir ajuda.", "Compartilhar esclarece."]
    };
    const lista = respostas[tema] || respostas["geral"];
    return lista[Math.floor(Math.random() * lista.length)];
}

function novaRodadaModerador() {
    const perguntas = {
        ansiedade: "E como você tem se sentido ultimamente em relação à ansiedade?",
        depressao: "Você tem conseguido encontrar apoio nos dias mais difíceis?",
        alcoolismo: "O que você diria para alguém começando a beber excessivamente?",
        vicio_jogos: "Que alternativas você tem buscado fora dos jogos?",
        tdah: "Quais estratégias têm te ajudado na organização?",
        autismo: "Você já conviveu com alguém dentro do espectro? Como foi?",
        autoconhecimento: "O que você gostaria de entender mais sobre si mesmo?",
        geral: "Vamos continuar conversando sobre isso?"
    };

    adicionarMensagem(moderador, perguntas[tema] || "Vamos continuar conversando sobre isso?");
    chatLiberado = true;
    iniciarContagem(90);
}

function iniciarContagem(segundos) {
    let tempo = segundos;
    cronometro.textContent = `Tempo restante: ${tempo}s`;

    const interval = setInterval(() => {
        tempo--;
        cronometro.textContent = `Tempo restante: ${tempo}s`;

        if (tempo <= 0) {
            clearInterval(interval);
            chatLiberado = false;
            cronometro.textContent = "Aguardando nova pergunta do moderador...";

            esperar(3000).then(() => {
                novaRodadaModerador();
            });
        }
    }, 1000);
}

async function iniciarConversaModerador() {
    const perguntaInicial = {
        ansiedade: "Como você lida com momentos de ansiedade no seu dia a dia?",
        depressao: "O que mais te ajuda quando está se sentindo para baixo?",
        alcoolismo: "Como você vê o impacto do álcool na vida das pessoas?",
        vicio_jogos: "Jogos já te atrapalharam na rotina? Como?",
        tdah: "Como é sua concentração em tarefas diárias?",
        autismo: "Como você enxerga as diferenças no modo de pensar e sentir das pessoas com TEA?",
        autoconhecimento: "O que você aprendeu sobre si mesmo recentemente?"
    };

    adicionarMensagem(moderador, perguntaInicial[tema] || "Qual sua opinião sobre o tema?");
    chatLiberado = true;
    iniciarContagem(90);

    await esperar(4000);

    for (let i = 0; i < nomesBots.length; i++) {
        if (!chatLiberado) break;
        const delay = 2000 + Math.floor(Math.random() * 2000);
        await esperar(delay);
        if (chatLiberado) {
            adicionarMensagem(nomesBots[i], gerarRespostaBot(tema));
        }
    }
}

// =======================================================
// EVENT LISTENERS UNIFICADOS
// =======================================================

// Lógica do menu mobile
// A verificação `if (menuBtn && menuNav)` garante que o código
// só será executado se os elementos existirem na página.
if (menuBtn && menuNav) {
    menuBtn.onclick = function() {
        menuBtn.classList.toggle('open');
        menuNav.classList.toggle('open');
    }
}

// Lógica do chat
formMensagem.addEventListener("submit", (e) => {
    e.preventDefault();
    const texto = campoMensagem.value.trim();
    if (!texto) return;

    if (usuario === moderador && texto.toLowerCase().startsWith("/liberar")) {
        if (chatLiberado) {
            adicionarMensagem(moderador, "O chat já está liberado!");
        } else {
            chatLiberado = true;
            adicionarMensagem(moderador, "Chat liberado novamente para todos.");
            iniciarContagem(90);
        }
        campoMensagem.value = "";
        return;
    }

    if (!chatLiberado && usuario !== moderador) {
        alert("O chat está bloqueado. Apenas o moderador pode falar.");
        return;
    }

    if (verificarPalavrasProibidas(texto)) {
        tentativasOfensivas++;
        alert(`Linguagem imprópria detectada (${tentativasOfensivas}/3).`);
        if (tentativasOfensivas >= 3) {
            alert("Você foi banido por uso inadequado.");
            sessionStorage.clear();
            window.location.href = "index.php";
        }
        return;
    }

    adicionarMensagem(usuario, texto);
    campoMensagem.value = "";
});

btnSair.addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "index.php";
});

document.addEventListener("DOMContentLoaded", () => {
    if (!sessionStorage.getItem("usuario")) {
        window.location.href = "index.php";
        return;
    }

    usuario = sessionStorage.getItem("usuario");
    tema = sessionStorage.getItem("tema");
    avatarSrc = sessionStorage.getItem("avatarSrc");

    exibirAvatar();
    criarUsuarios();
    iniciarConversaModerador();
});