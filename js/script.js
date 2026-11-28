const botaoTema = document.querySelector("#botao-tema");

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
});

const projetos = [
    {
        titulo: "Quiz Crepúsculo",
        descricao: "Quiz sobre a saga Crepúsculo em quatro fases, uma para cada livro, com o cenário mudando a cada fase. Feito em JavaScript puro como avaliação acadêmica.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        link: "https://vanessalonardelli.github.io/quiz-crepusculo/"
    },
        {
        titulo: "Pedra, Papel, Tesoura, Lagarto, Spock",
        descricao: "Versão com cinco opções do clássico, inspirada na série The Big Bang Theory, com diagrama das regras, placar e reinício sem recarregar a página. Feito em JavaScript puro.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        link: "https://vanessalonardelli.github.io/pedra-papel-tesoura/"
    },
    {
        titulo: "Sistema de Manutenção de Equipamentos (MongoDB)",
        descricao: "Projeto acadêmico em grupo da disciplina de Banco de Dados: adaptação do sistema de manutenção de equipamentos para o banco de dados não relacional MongoDB.",
        tecnologias: ["MongoDB"]
    },
    {
        titulo: "Sistema de Manutenção de Equipamentos (Oracle)",
        descricao: "Projeto acadêmico em grupo da disciplina de Banco de Dados: sistema para controle de equipamentos, manutenções e fornecedores, com banco de dados Oracle e relatórios em SQL.",
        tecnologias: ["SQL", "Oracle"]
    },
    {
        titulo: "Portfólio Pessoal",
        descricao: "Desenvolvido como projeto prático acadêmico utilizando HTML e CSS.",
        tecnologias: ["HTML", "CSS", "JavaScript"]
    },
    {
        titulo: "Gerenciamento de Estoque",
        descricao: "Projeto acadêmico desenvolvido em Python usando matrizes para gerenciamento de produtos, categorias e cliente em colaboração.",
        tecnologias: ["Python"]
    },
    {
        titulo: "Bot-Discord",
        descricao: "Projeto acadêmico desenvolvido em Java utilizando a biblioteca JDA, com funcionalidades automáticas para um servidor do Discord.",
        tecnologias: ["Java", "JDA"]
    },
    {
        titulo: "Nutricore",
        descricao: "Aplicativo de monitoramento de saúde desenvolvido como projeto pessoal e acadêmico, com recursos para acompanhamento de alimentação, atividades físicas e evolução do usuário, utilizando HTML, CSS, Kotlin, SQL e Firebase.",
        tecnologias: ["HTML", "CSS", "Kotlin", "SQL", "Firebase"]
    }
];

const listaProjetos = document.querySelector("#lista-projetos");

function criarCard(projeto) {
    const card = document.createElement("article");
    card.classList.add("projeto");

    const titulo = document.createElement("h3");
    titulo.textContent = projeto.titulo;

    const descricao = document.createElement("p");
    descricao.textContent = projeto.descricao;

    card.append(titulo, descricao);

    if (projeto.link) {
        const link = document.createElement("a");
        link.textContent = "Ver projeto";
        link.href = projeto.link;
        link.target = "_blank";
        link.rel = "noopener";
        card.append(link);
    }

    return card;
}

for (const projeto of projetos) {
    listaProjetos.append(criarCard(projeto));
}