const formCadastrarCliente = document.getElementById('formCadastrarCliente');
const botaoListarClientes = document.getElementById('botaoListarClientes');
const botaoLimparClientes = document.getElementById('botaoLimparClientes');
const resultado = document.getElementById('resultado');
const tabelaClientes = document.getElementById('tabelaClientes');
const botaoSalvarCliente = document.getElementById('botaoSalvarCliente');

function limparFormularioCliente() {
    document.getElementById('idCliente').value = "";
    document.getElementById('nome').value = "";
    document.getElementById('email').value = "";
    document.getElementById('contato').value = "";
    document.getElementById('cargo').value = "";

    botaoSalvarCliente.textContent = "Cadastrar";
}

async function listarClientes() {
    try {
        const resposta = await fetch("/clientes");
        const dadosResposta = await resposta.json();
        const clientes = dadosResposta.dados;

        tabelaClientes.innerHTML = "";

        for (let i = 0; i < clientes.length; i++) {
            const cliente = clientes[i];

            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nome}</td>
                <td>${cliente.email}</td>
                <td>${cliente.contato}</td>
                <td>${cliente.cargo}</td>
                <td>
                    <button type="button" onclick="prepararEdicaoCliente(${cliente.id})">
                        Editar
                    </button>

                    <button type="button" onclick="excluirCliente(${cliente.id})">
                        Excluir
                    </button>
                </td>
            `;

            tabelaClientes.appendChild(linha);
        }

    } catch (erro) {
        resultado.textContent = "Erro ao listar clientes";
        console.error(erro.message);
    }
}

async function prepararEdicaoCliente(id) {
    try {
        const resposta = await fetch(`/clientes/${id}`);
        const dadosResposta = await resposta.json();
        const cliente = dadosResposta.dados;

        document.getElementById('idCliente').value = cliente.id;
        document.getElementById('nome').value = cliente.nome;
        document.getElementById('email').value = cliente.email;
        document.getElementById('contato').value = cliente.contato;
        document.getElementById('cargo').value = cliente.cargo;

        botaoSalvarCliente.textContent = "Atualizar";

    } catch (erro) {
        resultado.textContent = "Erro ao buscar cliente para edição";
        console.error(erro.message);
    }
}

async function excluirCliente(id) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir este cliente?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`/clientes/${id}`, {
            method: "DELETE"
        });

        const dadosResposta = await resposta.json();

        resultado.textContent = JSON.stringify(
            dadosResposta,
            null,
            2
        );

        listarClientes();

    } catch (erro) {
        resultado.textContent = "Erro ao excluir cliente";
        console.error(erro.message);
    }
}

formCadastrarCliente.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const id = document.getElementById('idCliente').value;
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const contato = document.getElementById('contato').value;
    const cargo = document.getElementById('cargo').value;

    const dadosCliente = {
        nome,
        email,
        contato,
        cargo
    };

    let url = "/clientes";
    let metodo = "POST";

    if (id !== "") {
        url = `/clientes/${id}`;
        metodo = "PUT";
    }

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosCliente)
        });

        const dadosResposta = await resposta.json();

        resultado.textContent = JSON.stringify(
            dadosResposta,
            null,
            2
        );

        limparFormularioCliente();
        listarClientes();

    } catch (erro) {
        resultado.textContent = "Erro ao salvar cliente";
        console.error(erro.message);
    }
});

botaoListarClientes.addEventListener("click", listarClientes);
botaoLimparClientes.addEventListener("click", limparFormularioCliente);

listarClientes();