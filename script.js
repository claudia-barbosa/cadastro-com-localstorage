const inputId = document.getElementById("id");
const inputNome = document.getElementById("nome");
const inputCpf = document.getElementById("cpf");
const inputSalario = document.getElementById("salario");

const btnSalvar = document.getElementById("botao-cadastrar");

const listaFuncionarios = [];
const funcionariosSalvos = localStorage.getItem("funcionarios");
listaFuncionarios.push(...JSON.parse(funcionariosSalvos) || []);

const tabelaFuncionarios = document.getElementById("lista-funcionarios");

console.log("Funcionários cadastrados:", listaFuncionarios);
carregarFuncionarios()

document.getElementById("cadastro-form").addEventListener("submit", function (event) {
    event.preventDefault(); //  Impede o envio do formulário para evitar o recarregamento da página 

    if (btnSalvar.value == "Salvar Alterações") {
        listaFuncionarios[inputId.value].nome = inputNome.value;
        listaFuncionarios[inputId.value].cpf = inputCpf.value;
        listaFuncionarios[inputId.value].salario = inputSalario.value;
        localStorage.setItem("funcionarios", JSON.stringify(listaFuncionarios));

        tabelaFuncionarios.innerHTML = "";
        carregarFuncionarios()
        inputNome.value = "";
        inputCpf.value = "";
        inputSalario.value = "";

        btnSalvar.value = "Cadastrar";
        inputId.value = "";
    } else {
        const iNnome = inputNome.value;
        const iCpf = inputCpf.value;
        const iSalario = inputSalario.value;

        const funcionario = {
            nome: iNnome,
            cpf: iCpf,
            salario: iSalario
        };

        listaFuncionarios.push(funcionario);
        inputNome.value = "";
        inputCpf.value = "";
        inputSalario.value = "";


        tabelaFuncionarios.innerHTML = ""; // Limpa a tabela antes de adicionar os novos funcionários
        carregarFuncionarios()


        console.log("Funcionários cadastrados:", listaFuncionarios);

        localStorage.setItem("funcionarios", JSON.stringify(listaFuncionarios));
    }
});

function carregarFuncionarios() {
    for (let i = 0; i < listaFuncionarios.length; i++) {
        const element = listaFuncionarios[i];

        const meuTr = document.createElement("tr");
        const id = document.createElement("td");
        const nome = document.createElement("td");
        const cpf = document.createElement("td");
        const salario = document.createElement("td");

        id.textContent = i; // Adiciona o índice do funcionário como ID na tabela

        const opcoes = document.createElement("td");
        const btnApagar = document.createElement("span");
        btnApagar.textContent = "X";
        btnApagar.classList.add("btn-excluir");
        btnApagar.style.cursor = "pointer";
        btnApagar.addEventListener("click", function () {
            listaFuncionarios.splice(i, 1); // Remove o funcionário da lista
            localStorage.setItem("funcionarios", JSON.stringify(listaFuncionarios));
            tabelaFuncionarios.innerHTML = ""; // Limpa a tabela antes de adicionar os novos funcionários
            carregarFuncionarios(); // Recarrega a tabela
        });

        const btnEditar = document.createElement("img");
        btnEditar.src = "pencil.svg"; // Substitua pelo caminho da sua imagem de edição
        btnEditar.style.cursor = "pointer";
        btnEditar.classList.add("btn-editar");
        btnEditar.addEventListener("click", function () {
            inputId.value = i;
            inputNome.value = element.nome;
            inputCpf.value = element.cpf;
            inputSalario.value = element.salario;

            btnSalvar.value = "Salvar Alterações";

            listaFuncionarios[i].name = inputNome.value;
            listaFuncionarios[i].cpf = inputCpf.value;
            listaFuncionarios[i].salario = inputSalario.value;
        });

        opcoes.classList.add("box-opcoes");
        opcoes.appendChild(btnApagar);
        opcoes.appendChild(btnEditar);

        nome.textContent = element.nome;
        cpf.textContent = element.cpf;
        salario.textContent = element.salario;

        meuTr.appendChild(id);
        meuTr.appendChild(nome);
        meuTr.appendChild(cpf);
        meuTr.appendChild(salario);
        meuTr.appendChild(opcoes);

        tabelaFuncionarios.appendChild(meuTr);
    }
}

