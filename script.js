
const questions = [

    // ==========================================
    // 1. INTRODUÇÃO AO WINDOWS
    // ==========================================

    {
        category: "Introdução ao Windows",
        question: "Imagine que você acabou de ligar um computador. Antes de abrir qualquer programa, o Windows já está trabalhando. Qual é a principal função dele nesse momento?",
        options: [
            "Criar automaticamente documentos para o usuário.",
            "Gerenciar os recursos do computador e permitir a interação com o usuário.",
            "Acessar todos os sites disponíveis na internet.",
            "Substituir os componentes físicos do computador."
        ],
        answer: 1,
        explanation: "O Windows é um sistema operacional. Ele gerencia os recursos do computador, como memória, processador e dispositivos, além de permitir que o usuário execute programas e realize tarefas."
    },

    {
        category: "Introdução ao Windows",
        question: "Uma empresa precisa escolher um sistema operacional para seus computadores. Qual característica pode ser uma vantagem do Windows nessa situação?",
        options: [
            "O Windows funciona exclusivamente em computadores fabricados pela Microsoft.",
            "O Windows dispensa qualquer tipo de atualização.",
            "O Windows é o único sistema operacional que permite utilizar a internet.",
            "Sua ampla compatibilidade com programas, equipamentos e periféricos utilizados em ambientes domésticos e profissionais."
        ],
        answer: 3,
        explanation: "Uma das vantagens do Windows é sua ampla compatibilidade com softwares, periféricos e equipamentos de diferentes fabricantes. Também possui grande presença no mercado e ampla disponibilidade de suporte."
    },

    {
        category: "Introdução ao Windows",
        question: "Qual alternativa apresenta uma comparação correta entre Windows, Linux e macOS?",
        options: [
            "São sistemas operacionais diferentes, com características, vantagens e limitações próprias.",
            "Linux e macOS são aplicativos que funcionam somente dentro do Windows.",
            "Todos possuem exatamente a mesma interface e os mesmos recursos.",
            "O Windows é gratuito e de código aberto, enquanto os outros são pagos."
        ],
        answer: 0,
        explanation: "Windows, Linux e macOS são sistemas operacionais. Cada um possui características próprias, formas de utilização, compatibilidade e modelos de distribuição diferentes."
    },

    // ==========================================
    // 2. ÁREA DE TRABALHO E ÍCONES
    // ==========================================

    {
        category: "Área de Trabalho",
        question: "Ao iniciar o Windows e entrar na sua conta, você encontra uma tela com papel de parede, ícones e barra de tarefas. Como essa tela é chamada?",
        options: [
            "Painel de Controle.",
            "Gerenciador de Dispositivos.",
            "Área de Trabalho.",
            "Explorador de Arquivos."
        ],
        answer: 2,
        explanation: "A Área de Trabalho é o ambiente principal de interação com o Windows. Nela podem aparecer atalhos, pastas, arquivos, papel de parede e barra de tarefas."
    },

    {
        category: "Área de Trabalho",
        question: "Você observa um pequeno desenho do Google Chrome na Área de Trabalho. O que esse desenho representa?",
        options: [
            "Um componente físico do computador.",
            "Um ícone que representa um programa ou um atalho para acessá-lo.",
            "Uma pasta obrigatoriamente contendo todos os arquivos da internet.",
            "Uma janela que já está aberta."
        ],
        answer: 1,
        explanation: "Ícones são representações gráficas de elementos, como aplicativos, arquivos, pastas e recursos do sistema. Um ícone pode representar diretamente um item ou ser um atalho para ele."
    },

    {
        category: "Área de Trabalho",
        question: "Qual é a principal diferença entre um atalho e o programa original?",
        options: [
            "O atalho sempre ocupa mais espaço que o programa.",
            "O atalho é uma versão mais atualizada do programa.",
            "O atalho só pode ser utilizado na Área de Trabalho.",
            "O atalho facilita o acesso ao item original, sem precisar ser o próprio programa."
        ],
        answer: 3,
        explanation: "O atalho é uma referência que facilita o acesso a um arquivo, pasta ou programa. Excluir um atalho normalmente não exclui o item original."
    },

    {
        category: "Área de Trabalho",
        question: "Você deseja abrir um aplicativo cujo atalho está na Área de Trabalho. Qual ação normalmente deve realizar?",
        options: [
            "Clicar duas vezes sobre o ícone.",
            "Arrastar o ícone para a Lixeira.",
            "Pressionar Ctrl + X sobre o ícone.",
            "Clicar com o botão direito e escolher Excluir."
        ],
        answer: 0,
        explanation: "Em geral, um clique duplo com o botão esquerdo do mouse abre o aplicativo, arquivo ou pasta representado pelo ícone."
    },

    {
        category: "Área de Trabalho",
        question: "Um aluno excluiu um atalho do Google Chrome que estava na Área de Trabalho. O que podemos afirmar?",
        options: [
            "O computador perderá o acesso à internet.",
            "Todos os navegadores serão desinstalados.",
            "O programa original não será necessariamente excluído; apenas o atalho poderá ter sido removido.",
            "O Windows será automaticamente desinstalado."
        ],
        answer: 2,
        explanation: "Excluir um atalho não significa excluir o programa original. O aplicativo normalmente continua instalado e pode ser aberto por outros caminhos, como o Menu Iniciar."
    },

    // ==========================================
    // 3. BARRA DE TAREFAS
    // ==========================================

    {
        category: "Barra de Tarefas",
        question: "Você está trabalhando com três programas abertos e precisa alternar entre eles. Qual elemento do Windows facilita essa tarefa?",
        options: [
            "A Lixeira.",
            "A barra de tarefas.",
            "O papel de parede.",
            "O protetor de tela."
        ],
        answer: 1,
        explanation: "A barra de tarefas permite acessar aplicativos fixados e alternar entre janelas abertas, facilitando o trabalho com vários programas."
    },

    {
        category: "Barra de Tarefas",
        question: "Você minimizou o Bloco de Notas e agora deseja voltar a utilizá-lo. Qual procedimento é adequado?",
        options: [
            "Desligar o computador e ligá-lo novamente.",
            "Excluir o ícone do Bloco de Notas.",
            "Abrir a Lixeira.",
            "Clicar no botão correspondente ao Bloco de Notas na barra de tarefas."
        ],
        answer: 3,
        explanation: "Quando uma janela é minimizada, o programa normalmente continua em execução. É possível restaurá-la clicando em seu botão na barra de tarefas."
    },

    {
        category: "Barra de Tarefas",
        question: "Qual destas informações normalmente pode ser encontrada na área de notificação da barra de tarefas?",
        options: [
            "Relógio, indicadores de rede e volume.",
            "Somente os arquivos excluídos.",
            "Apenas o conteúdo dos documentos abertos.",
            "Exclusivamente os programas desinstalados."
        ],
        answer: 0,
        explanation: "A área de notificação pode apresentar o relógio, calendário, volume, conexão de rede, estado da bateria e ícones de aplicativos em segundo plano."
    },

    // ==========================================
    // 4. MENU INICIAR
    // ==========================================

    {
        category: "Menu Iniciar",
        question: "Você precisa abrir a Calculadora, mas não encontra seu ícone na Área de Trabalho. Qual é uma solução prática?",
        options: [
            "Abrir a Lixeira e procurar o programa.",
            "Criar uma nova pasta com o nome Calculadora.",
            "Abrir o Menu Iniciar e utilizar a pesquisa para localizar o aplicativo.",
            "Alterar a resolução da tela."
        ],
        answer: 2,
        explanation: "O Menu Iniciar oferece acesso aos aplicativos instalados e permite pesquisar programas, arquivos e configurações."
    },

    {
        category: "Menu Iniciar",
        question: "Além de localizar aplicativos, quais outras opções podem ser acessadas pelo Menu Iniciar?",
        options: [
            "Somente os documentos salvos no computador.",
            "Configurações, conta do usuário e opções de energia, entre outros recursos.",
            "Apenas os jogos instalados.",
            "Somente os arquivos da pasta Downloads."
        ],
        answer: 1,
        explanation: "O Menu Iniciar reúne diversos recursos do Windows, como aplicativos, pesquisa, configurações, opções de conta e comandos de energia."
    },

    {
        category: "Menu Iniciar",
        question: "Você abriu o Menu Iniciar e deseja desligar o computador ao final do expediente. Onde normalmente encontrará essa opção?",
        options: [
            "Na área de notificação do relógio.",
            "No Explorador de Arquivos.",
            "Na barra de título de uma janela.",
            "No menu de energia do Menu Iniciar."
        ],
        answer: 3,
        explanation: "As opções de energia, como desligar, reiniciar e suspender, normalmente são acessadas pelo botão de energia no Menu Iniciar."
    },

    // ==========================================
    // 5. JANELAS DO WINDOWS
    // ==========================================

    {
        category: "Janelas do Windows",
        question: "Você abriu o Bloco de Notas e ele apareceu em uma área retangular na tela. Esse espaço é chamado de:",
        options: [
            "Janela.",
            "Atalho.",
            "Pasta.",
            "Ícone."
        ],
        answer: 0,
        explanation: "Uma janela é uma área da interface utilizada para apresentar e interagir com um programa, documento ou recurso do Windows."
    },

    {
        category: "Janelas do Windows",
        question: "Qual elemento de uma janela normalmente apresenta o nome do programa ou do documento aberto?",
        options: [
            "Borda inferior.",
            "Barra de tarefas.",
            "Barra de título.",
            "Área de notificação."
        ],
        answer: 2,
        explanation: "A barra de título fica geralmente na parte superior da janela e apresenta o nome do aplicativo e, em muitos casos, o nome do documento aberto."
    },

    {
        category: "Janelas do Windows",
        question: "Qual é a função das bordas de uma janela?",
        options: [
            "Desligar o programa.",
            "Delimitar a janela e permitir alterar suas dimensões quando ela não está maximizada.",
            "Abrir automaticamente o Menu Iniciar.",
            "Mostrar exclusivamente o nome do usuário."
        ],
        answer: 1,
        explanation: "As bordas delimitam a janela. Quando ela está restaurada, normalmente é possível arrastar suas bordas ou cantos para modificar sua largura e altura."
    },

    {
        category: "Janelas do Windows",
        question: "Em uma janela do Windows, onde geralmente encontramos os botões minimizar, maximizar/restaurar e fechar?",
        options: [
            "Na parte inferior da Área de Trabalho.",
            "Dentro da Lixeira.",
            "No centro do documento.",
            "No canto superior direito da janela."
        ],
        answer: 3,
        explanation: "Nas janelas tradicionais do Windows, os botões de controle ficam geralmente no canto superior direito da barra de título."
    },

    {
        category: "Janelas do Windows",
        question: "Uma janela apresenta uma barra com opções como Arquivo, Editar e Exibir. Qual é a finalidade dessa barra?",
        options: [
            "Disponibilizar menus com comandos e funções do aplicativo.",
            "Mostrar a porcentagem de bateria.",
            "Exibir somente o horário do computador.",
            "Armazenar os arquivos permanentemente."
        ],
        answer: 0,
        explanation: "A barra de menus disponibiliza opções e comandos para realizar operações no aplicativo. Nem todos os programas utilizam uma barra de menus tradicional."
    },

    // ==========================================
    // 6. BOTÕES DE CONTROLE
    // ==========================================

    {
        category: "Botões de controle",
        question: "Você está utilizando o Bloco de Notas e precisa liberar espaço na tela sem encerrar o programa. Qual botão deve utilizar?",
        options: [
            "Fechar.",
            "Restaurar.",
            "Minimizar.",
            "Maximizar."
        ],
        answer: 2,
        explanation: "Minimizar retira temporariamente a janela da tela, mas mantém o aplicativo em execução. Ele pode ser acessado novamente pela barra de tarefas."
    },

    {
        category: "Botões de controle",
        question: "Uma janela está ocupando apenas parte da tela. Você deseja que ela utilize toda a área disponível. O que deve fazer?",
        options: [
            "Clicar em fechar.",
            "Clicar em maximizar.",
            "Clicar em minimizar.",
            "Arrastar a janela para a Lixeira."
        ],
        answer: 1,
        explanation: "Maximizar faz a janela ocupar a área disponível da tela, facilitando a visualização e utilização do aplicativo."
    },

    {
        category: "Botões de controle",
        question: "Você maximizou uma janela e agora deseja voltar ao tamanho que ela possuía anteriormente. Qual botão deve utilizar?",
        options: [
            "Minimizar.",
            "Fechar.",
            "Iniciar.",
            "Restaurar."
        ],
        answer: 3,
        explanation: "Restaurar faz a janela voltar ao tamanho e à posição anteriores à maximização, quando possível."
    },

    {
        category: "Botões de controle",
        question: "Qual é a principal diferença entre minimizar e fechar uma janela?",
        options: [
            "Minimizar mantém o programa em execução, enquanto fechar encerra a janela e pode encerrar o aplicativo.",
            "Minimizar exclui o programa, enquanto fechar apenas o esconde.",
            "Os dois comandos sempre produzem exatamente o mesmo resultado.",
            "Fechar aumenta o tamanho da janela."
        ],
        answer: 0,
        explanation: "Minimizar apenas oculta a janela, mantendo normalmente o programa em execução. Fechar encerra a janela e, dependendo do aplicativo, pode encerrar sua execução."
    },

    {
        category: "Botões de controle",
        question: "Você está trabalhando com uma janela restaurada e deseja deixá-la um pouco mais larga e mais baixa, sem ocupar a tela inteira. Qual recurso pode utilizar?",
        options: [
            "O botão fechar.",
            "O Menu Iniciar.",
            "As bordas e os cantos da janela.",
            "A área de notificação."
        ],
        answer: 2,
        explanation: "Uma janela restaurada pode ter suas dimensões modificadas arrastando suas bordas ou cantos. Isso permite ajustar seu tamanho conforme a necessidade."
    }

];


// ==============================================
// ELEMENTOS DA PÁGINA
// ==============================================

const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const reviewBtn = document.getElementById("review-btn");

const studentName = document.getElementById("student-name");

const questionCounter = document.getElementById("question-counter");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");

const questionCategory = document.getElementById("question-category");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedback-title");
const feedbackText = document.getElementById("feedback-text");


// ==============================================
// VARIÁVEIS DO QUESTIONÁRIO
// ==============================================

let currentQuestion = 0;

let answers = new Array(questions.length).fill(null);

// Indica se o aluno está apenas revisando respostas.

let reviewMode = false;


// ==============================================
// INICIAR QUESTIONÁRIO
// ==============================================

startBtn.addEventListener("click", () => {

    introScreen.classList.remove("active");

    quizScreen.classList.add("active");

    renderQuestion();

});


// ==============================================
// EXIBIR QUESTÃO
// ==============================================

function renderQuestion() {

    const question = questions[currentQuestion];

    // Número da questão

    questionCounter.textContent =
        `Questão ${currentQuestion + 1} de ${questions.length}`;

    // Barra de progresso

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = `${progress}%`;

    progressPercent.textContent =
        `${Math.round(progress)}%`;

    progressTrack.setAttribute(
        "aria-valuenow",
        Math.round(progress)
    );

    // Conteúdo da questão

    questionCategory.textContent = question.category;

    questionText.textContent = question.question;

    optionsContainer.innerHTML = "";

    feedback.hidden = true;

    // Criar alternativas

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.classList.add("option");

        button.type = "button";

        const letter = String.fromCharCode(65 + index);

        const letterElement = document.createElement("span");

        letterElement.classList.add("option-letter");

        letterElement.textContent = letter;

        const textElement = document.createElement("span");

        textElement.textContent = option;

        button.appendChild(letterElement);

        button.appendChild(textElement);

        // Impedir alteração durante a revisão

        if (reviewMode) {

            button.disabled = true;

        } else {

            button.addEventListener("click", () => {

                selectAnswer(index);

            });

        }

        optionsContainer.appendChild(button);

    });

    // Recuperar resposta já selecionada

    if (answers[currentQuestion] !== null) {

        showFeedback(answers[currentQuestion]);

    }

    // Navegação

    previousBtn.disabled = currentQuestion === 0;

    updateNextButton();

}


// ==============================================
// SELECIONAR RESPOSTA
// ==============================================

function selectAnswer(selectedIndex) {

    if (reviewMode) return;

    answers[currentQuestion] = selectedIndex;

    showFeedback(selectedIndex);

    updateNextButton();

}


// ==============================================
// AUTOCORREÇÃO E FEEDBACK
// ==============================================

function showFeedback(selectedIndex) {

    const question = questions[currentQuestion];

    const isCorrect = selectedIndex === question.answer;

    const options = optionsContainer.querySelectorAll(".option");

    options.forEach((option, index) => {

        option.classList.remove(
            "selected",
            "correct",
            "wrong"
        );

        // Destacar resposta correta

        if (index === question.answer) {

            option.classList.add("correct");

        }

        // Destacar resposta errada escolhida

        if (index === selectedIndex && !isCorrect) {

            option.classList.add("wrong");

        }

        // Destacar resposta correta escolhida

        if (index === selectedIndex && isCorrect) {

            option.classList.add("selected");

        }

    });

    // Feedback

    feedback.hidden = false;

    feedback.className = isCorrect
        ? "feedback success"
        : "feedback error";

    if (isCorrect) {

        feedbackTitle.textContent =
            "✓ Muito bem! Resposta correta.";

    } else {

        const correctLetter = String.fromCharCode(
            65 + question.answer
        );

        feedbackTitle.textContent =
            `✗ Resposta incorreta. A alternativa correta é ${correctLetter}.`;

    }

    feedbackText.textContent = question.explanation;

}


// ==============================================
// ATUALIZAR BOTÃO DE NAVEGAÇÃO
// ==============================================

function updateNextButton() {

    const hasAnswer =
        answers[currentQuestion] !== null;

    nextBtn.disabled = !hasAnswer;

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = reviewMode
            ? "Voltar ao resultado"
            : "Ver resultado →";

    } else {

        nextBtn.textContent = "Próxima →";

    }

}


// ==============================================
// QUESTÃO ANTERIOR
// ==============================================

previousBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

    }

});


// ==============================================
// PRÓXIMA QUESTÃO
// ==============================================

nextBtn.addEventListener("click", () => {

    if (answers[currentQuestion] === null) {

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion();

    } else {

        if (reviewMode) {

            reviewMode = false;

            showResults();

        } else {

            showResults();

        }

    }

});


// ==============================================
// CALCULAR RESULTADOS
// ==============================================

function calculateResults() {

    let correct = 0;

    const categories = {};

    questions.forEach((question, index) => {

        const category = question.category;

        if (!categories[category]) {

            categories[category] = {
                total: 0,
                correct: 0
            };

        }

        categories[category].total++;

        if (answers[index] === question.answer) {

            correct++;

            categories[category].correct++;

        }

    });

    const incorrect = questions.length - correct;

    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    return {
        correct,
        incorrect,
        percentage,
        categories
    };

}


// ==============================================
// MENSAGEM DE DESEMPENHO
// ==============================================

function getPerformanceMessage(percentage) {

    if (percentage >= 90) {

        return {
            description: "Excelente! Você demonstrou ótimo domínio do conteúdo.",
            feedback:
                "Você compreendeu muito bem os elementos do Windows, " +
                "a Área de Trabalho, a barra de tarefas, o Menu Iniciar " +
                "e o funcionamento das janelas. Continue praticando e " +
                "explorando outros recursos do sistema."
        };

    }

    if (percentage >= 70) {

        return {
            description: "Muito bom! Você assimilou a maior parte do conteúdo.",
            feedback:
                "Você demonstrou uma boa compreensão dos principais " +
                "recursos do Windows. Revise os assuntos em que teve " +
                "dificuldade e pratique os comandos diretamente no computador."
        };

    }

    if (percentage >= 50) {

        return {
            description: "Bom começo! Ainda existem alguns conceitos para consolidar.",
            feedback:
                "Você já compreendeu parte dos conteúdos da aula, mas " +
                "precisa reforçar alguns conhecimentos. Recomendamos " +
                "revisar a função dos ícones, os elementos das janelas " +
                "e os botões de controle."
        };

    }

    if (percentage >= 30) {

        return {
            description: "Você está construindo seus conhecimentos!",
            feedback:
                "Alguns conceitos ainda precisam ser trabalhados. " +
                "Retome a explicação da aula e repita as atividades " +
                "práticas, principalmente a exploração da interface " +
                "e o controle das janelas."
        };

    }

    return {
        description: "Vamos reforçar o conteúdo e tentar novamente!",
        feedback:
            "O resultado indica que é importante revisar os fundamentos " +
            "apresentados na aula. Não desanime! Explore novamente a " +
            "Área de Trabalho, o Menu Iniciar, a barra de tarefas e " +
            "pratique os botões de controle das janelas com orientação."
    };

}


// ==============================================
// EXIBIR RESULTADOS
// ==============================================

function showResults() {

    const results = calculateResults();

    quizScreen.classList.remove("active");

    resultScreen.classList.add("active");

    // Nome do aluno

    const name = studentName.value.trim();

    document.getElementById("result-greeting").textContent =
        name ? `Parabéns, ${name}!` : "Parabéns!";

    // Pontuação

    document.getElementById("score-percentage").textContent =
        results.percentage;

    document.getElementById("correct-count").textContent =
        results.correct;

    document.getElementById("incorrect-count").textContent =
        results.incorrect;

    document.getElementById("total-count").textContent =
        questions.length;

    // Mensagem final

    const performance = getPerformanceMessage(
        results.percentage
    );

    document.getElementById("score-description").textContent =
        performance.description;

    document.getElementById("final-feedback").textContent =
        performance.feedback;

    // Desempenho por assunto

    renderCategoryResults(results.categories);

    // Voltar ao topo

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// ==============================================
// DESEMPENHO POR ASSUNTO
// ==============================================

function renderCategoryResults(categories) {

    const container =
        document.getElementById("category-results");

    container.innerHTML = "";

    Object.entries(categories).forEach(([name, data]) => {

        const percentage = Math.round(
            (data.correct / data.total) * 100
        );

        let status;

        if (percentage >= 80) {

            status = "Bom domínio do assunto";

        } else if (percentage >= 50) {

            status = "Conhecimento parcial — vale revisar";

        } else {

            status = "Precisa de maior aprofundamento";

        }

        const item = document.createElement("div");

        item.classList.add("category-item");

        const info = document.createElement("div");

        info.classList.add("category-info");

        const title = document.createElement("strong");

        title.textContent = name;

        const score = document.createElement("span");

        score.textContent =
            `${data.correct}/${data.total} acertos (${percentage}%)`;

        info.appendChild(title);

        info.appendChild(score);

        const track = document.createElement("div");

        track.classList.add("category-track");

        const fill = document.createElement("div");

        fill.classList.add("category-fill");

        fill.style.width = `${percentage}%`;

        track.appendChild(fill);

        const statusText = document.createElement("p");

        statusText.classList.add("category-status");

        statusText.textContent = status;

        item.appendChild(info);

        item.appendChild(track);

        item.appendChild(statusText);

        container.appendChild(item);

    });

}


// ==============================================
// REVISAR RESPOSTAS
// ==============================================

reviewBtn.addEventListener("click", () => {

    currentQuestion = 0;

    reviewMode = true;

    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    renderQuestion();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==============================================
// REINICIAR A AVALIAÇÃO
// ==============================================

restartBtn.addEventListener("click", () => {

    currentQuestion = 0;

    answers = new Array(questions.length).fill(null);

    reviewMode = false;

    studentName.value = "";

    resultScreen.classList.remove("active");

    introScreen.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==============================================
// CONFERÊNCIA DO BANCO DE QUESTÕES
// ==============================================

console.log("Avaliação Aula 1 - PSIDE");

console.log("Total de questões:", questions.length);

console.log(
    "Total de assuntos:",
    new Set(questions.map(question => question.category)).size
);

console.log(
    "Distribuição das respostas corretas:",
    questions.reduce((distribution, question) => {

        const letter = String.fromCharCode(
            65 + question.answer
        );

        distribution[letter] =
            (distribution[letter] || 0) + 1;

        return distribution;

    }, {})
);
