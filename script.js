const characters = [
    {
        id: "sheldon",
        name: "Sheldon Cooper",
        actor: "Jim Parsons",
        role: "Físico Teórico (Caltech)",
        category: "cientistas",
        image: "https://static.tvmaze.com/uploads/images/original_untouched/175/439561.jpg",
        initials: "SC",
        bio: "Gênio da física teórica com QI altíssimo, memória eidética e uma lista rigorosa de regras sociais, horários e um lugar exclusivo no sofá.",
        quote: "Bazinga!"
    },
    {
        id: "leonard",
        name: "Leonard Hofstadter",
        actor: "Johnny Galecki",
        role: "Físico Experimental (Caltech)",
        category: "cientistas",
        image: "https://static.tvmaze.com/uploads/images/original_untouched/175/439562.jpg",
        initials: "LH",
        bio: "Melhor amigo e colega de apartamento de Sheldon. Mais sociável que os outros rapazes, é o elo que conecta o grupo geek ao mundo fora do laboratório.",
        quote: "Nossos filhos serão inteligentes e bonitos."
    },
    {
        id: "penny",
        name: "Penny",
        actor: "Kaley Cuoco",
        role: "Atriz / Representante Farmacêutica",
        category: "amigos",
        image: "https://m.media-amazon.com/images/M/MV5BMTUxMTkyODI1MF5BMl5BanBnXkFtZTYwOTE5ODc2._V1_.jpg",
        initials: "P",
        bio: "Vizinha carismática de Leonard e Sheldon. Traz bom senso, espontaneidade e inteligência emocional para equilibrar as teorias científicas do grupo.",
        quote: "Querido, eu sou de Nebraska — eu sei como lidar com coisas estranhas."
    },
    {
        id: "howard",
        name: "Howard Wolowitz",
        actor: "Simon Helberg",
        role: "Engenheiro Aeroespacial & Astronauta",
        category: "cientistas",
        image: "https://th.bing.com/th/id/OIP.5bsh9reDk1V4r509DCO2RAAAAA?r=0&rs=1&pid=ImgDetMain",
        initials: "HW",
        bio: "Engenheiro formado no MIT e o único do quarteto original sem doutorado — embora tenha ido ao espaço pela NASA. Famoso pelas camisas gola alta e fivelas.",
        quote: "Eu sou um astronauta! Posso falar sobre isso sempre que quiser."
    },
    {
        id: "raj",
        name: "Rajesh \"Raj\" Koothrappali",
        actor: "Kunal Nayyar",
        role: "Astrofísico (Caltech)",
        category: "cientistas",
        image: "https://1.bp.blogspot.com/-Xjbi9chbNNY/UwmLvJqI2FI/AAAAAAAAAWk/wA4u1BiVKAE/s1600/images+(40).jpg",
        initials: "RK",
        bio: "Astrofísico romântico de Nova Déli. No início da série sofria de mutismo seletivo na presença de mulheres, superando o bloqueio ao longo das temporadas.",
        quote: "Não é culpa minha se eu sou sensível e tenho um ótimo gosto!"
    },
    {
        id: "bernadette",
        name: "Bernadette Rostenkowski-Wolowitz",
        actor: "Melissa Rauch",
        role: "Microbiologista",
        category: "cientistas",
        image: "https://static.tvmaze.com/uploads/images/original_untouched/175/439566.jpg",
        initials: "BR",
        bio: "Doutora em microbiologia com voz doce e personalidade firme. Trabalhou como garçonete na Cheesecake Factory antes de brilhar na indústria farmacêutica.",
        quote: "Eu posso ser pequena, mas falo muito alto quando preciso!"
    },
    {
        id: "amy",
        name: "Amy Farrah Fowler",
        actor: "Mayim Bialik",
        role: "Neurocientista",
        category: "cientistas",
        image: "https://static.tvmaze.com/uploads/images/original_untouched/175/439565.jpg",
        initials: "AF",
        bio: "Neurobiologista brilhante que entra na vida de Sheldon após um teste de compatibilidade online. Juntos conquistam o Prêmio Nobel de Física.",
        quote: "Por favor, passe a manteiga!"
    },
    {
        id: "stuart",
        name: "Stuart Bloom",
        actor: "Kevin Sussman",
        role: "Dono da Loja de Quadrinhos",
        category: "amigos",
        image: "https://th.bing.com/th/id/OIP.l4Ud7JuLUd4AihzF7NMuMwHaHa?r=0&rs=1&pid=ImgDetMain",
        initials: "SB",
        bio: "Artista talentoso formado em Belas Artes que comanda a loja de quadrinhos frequentada pelo grupo. Sempre aparece nos momentos mais inesperados.",
        quote: "Estou bem... fisicamente, pelo menos."
    }
];

const iconicQuotes = [
    { text: "\"Bazinga!\"", author: "Sheldon Cooper" },
    { text: "\"Toc, toc, toc, Penny! Toc, toc, toc, Penny! Toc, toc, toc, Penny!\"", author: "Sheldon Cooper" },
    { text: "\"Esse é o meu lugar. Em um mundo em constante mudança, ele é o único ponto de consistência.\"", author: "Sheldon Cooper" },
    { text: "\"Eu não sou louco, minha mãe me fez exames.\"", author: "Sheldon Cooper" },
    { text: "\"Física é a poesia da natureza, só que com mais equações.\"", author: "Leonard Hofstadter" },
    { text: "\"Por favor, passe a manteiga!\"", author: "Amy Farrah Fowler" },
    { text: "\"Gato macio, gato quentinho, bolinha de pelo...\"", author: "Penny & Sheldon" }
];

const gridEl = document.getElementById("characters-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modalEl = document.getElementById("character-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalImg = document.getElementById("modal-img");
const modalFallback = document.getElementById("modal-fallback");
const modalRole = document.getElementById("modal-role");
const modalName = document.getElementById("modal-name");
const modalActor = document.getElementById("modal-actor");
const modalBio = document.getElementById("modal-bio");
const modalQuote = document.getElementById("modal-quote");

let lastFocusedElement = null;

function renderCharacters(filter = "todos") {
    const list =
        filter === "todos"
            ? characters
            : characters.filter((char) => char.category === filter);

    gridEl.innerHTML = "";

    list.forEach((char) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "person";
        card.setAttribute("aria-label", `Ver detalhes de ${char.name}`);

        const img = document.createElement("img");
        img.className = "person-img";
        img.src = char.image;
        img.alt = char.name;
        img.loading = "lazy";

        const fallback = document.createElement("div");
        fallback.className = "person-fallback";
        fallback.textContent = char.initials;
        fallback.hidden = true;

        img.addEventListener("error", () => {
            img.hidden = true;
            fallback.hidden = false;
        });

        const overlay = document.createElement("div");
        overlay.className = "person-overlay";

        const nameSpan = document.createElement("span");
        nameSpan.className = "person-name";
        nameSpan.textContent = char.name;

        const roleSpan = document.createElement("span");
        roleSpan.className = "person-role";
        roleSpan.textContent = char.role;

        overlay.append(nameSpan, roleSpan);
        card.append(img, fallback, overlay);

        card.addEventListener("click", () => openCharacterModal(char, card));
        gridEl.appendChild(card);
    });
}

function openCharacterModal(char, triggerEl) {
    lastFocusedElement = triggerEl;

    modalImg.hidden = false;
    modalFallback.hidden = true;
    modalImg.src = char.image;
    modalImg.alt = char.name;
    modalFallback.textContent = char.initials;

    modalImg.onerror = () => {
        modalImg.hidden = true;
        modalFallback.hidden = false;
    };

    modalRole.textContent = char.role;
    modalName.textContent = char.name;
    modalActor.textContent = `Interpretado(a) por ${char.actor}`;
    modalBio.textContent = char.bio;
    modalQuote.textContent = `"${char.quote}"`;

    modalEl.hidden = false;
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
}

function closeCharacterModal() {
    modalEl.hidden = true;
    modalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderCharacters(btn.dataset.filter);
    });
});

modalCloseBtn.addEventListener("click", closeCharacterModal);

modalEl.addEventListener("click", (event) => {
    if (event.target === modalEl) {
        closeCharacterModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modalEl.hidden) {
        closeCharacterModal();
    }
});

// Gerador de frases icônicas
const quoteBoxEl = document.querySelector(".quote-box");
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
let currentQuoteIndex = 0;
let quoteTransitionTimer = null;

newQuoteBtn.addEventListener("click", () => {
    let nextIndex = currentQuoteIndex;
    while (nextIndex === currentQuoteIndex) {
        nextIndex = Math.floor(Math.random() * iconicQuotes.length);
    }
    currentQuoteIndex = nextIndex;
    const selected = iconicQuotes[currentQuoteIndex];

    if (quoteTransitionTimer) {
        clearTimeout(quoteTransitionTimer);
    }

    quoteBoxEl.classList.remove("is-entering");
    quoteBoxEl.classList.add("is-leaving");

    quoteTransitionTimer = setTimeout(() => {
        quoteTextEl.textContent = selected.text;
        quoteAuthorEl.textContent = `— ${selected.author}`;
        quoteBoxEl.classList.remove("is-leaving");
        void quoteBoxEl.offsetWidth;
        quoteBoxEl.classList.add("is-entering");
    }, 220);
});

// Pedra, Papel, Tesoura, Lagarto, Spock
const gameRules = {
    pedra: {
        tesoura: "Pedra amassa Tesoura",
        lagarto: "Pedra esmaga Lagarto"
    },
    papel: {
        pedra: "Papel cobre Pedra",
        spock: "Papel refuta Spock"
    },
    tesoura: {
        papel: "Tesoura corta Papel",
        lagarto: "Tesoura decapita Lagarto"
    },
    lagarto: {
        spock: "Lagarto envenena Spock",
        papel: "Lagarto come Papel"
    },
    spock: {
        tesoura: "Spock quebra Tesoura",
        pedra: "Spock vaporiza Pedra"
    }
};

const choiceLabels = {
    pedra: "Pedra 🪨",
    papel: "Papel 📄",
    tesoura: "Tesoura ✂️",
    lagarto: "Lagarto 🦎",
    spock: "Spock 🖖"
};

let playerScore = 0;
let drawScore = 0;
let cpuScore = 0;

const playerScoreEl = document.getElementById("player-score");
const drawScoreEl = document.getElementById("draw-score");
const cpuScoreEl = document.getElementById("cpu-score");
const gameResultEl = document.getElementById("game-result");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetGameBtn = document.getElementById("reset-game-btn");

choiceButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const playerChoice = btn.dataset.choice;
        const options = Object.keys(gameRules);
        const cpuChoice = options[Math.floor(Math.random() * options.length)];

        gameResultEl.classList.remove("win", "lose", "draw");

        if (playerChoice === cpuChoice) {
            drawScore += 1;
            drawScoreEl.textContent = drawScore;
            gameResultEl.classList.add("draw");
            gameResultEl.textContent = `Empate! Ambos escolheram ${choiceLabels[playerChoice]}.`;
            return;
        }

        if (gameRules[playerChoice][cpuChoice]) {
            playerScore += 1;
            playerScoreEl.textContent = playerScore;
            gameResultEl.classList.add("win");
            gameResultEl.textContent = `Você venceu! ${gameRules[playerChoice][cpuChoice]}.`;
        } else {
            cpuScore += 1;
            cpuScoreEl.textContent = cpuScore;
            gameResultEl.classList.add("lose");
            gameResultEl.textContent = `Sheldon venceu! ${gameRules[cpuChoice][playerChoice]}.`;
        }
    });
});

resetGameBtn.addEventListener("click", () => {
    playerScore = 0;
    drawScore = 0;
    cpuScore = 0;
    playerScoreEl.textContent = "0";
    drawScoreEl.textContent = "0";
    cpuScoreEl.textContent = "0";
    gameResultEl.classList.remove("win", "lose", "draw");
    gameResultEl.textContent = "Placar zerado! Escolha uma opção acima para jogar.";
});

// Menu mobile e link ativo no scroll
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = document.querySelectorAll(".nav-link");
const backToTopBtn = document.getElementById("back-to-top");

menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("open", !isExpanded);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("open");
    });
});

const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });

    backToTopBtn.hidden = window.scrollY < 400;
});

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Inicialização
renderCharacters("todos");
