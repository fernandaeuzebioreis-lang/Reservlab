const formCadastrarSalas = document.getElementById("formCadastrarSalas");
const buscaCEP = document.getElementById("buscarEndereco");

formCadastrarSalas.addEventListener('submit', async function (){

    const nome = document.getElementById("nomeSalas").value;
    const tipo  = document.getElementById("tipoSalas").value;
    const estado = document.getElementById("estadoSalas").value;
    const cidade = document.getElementById("cidadeSalas").value;
    const bairro = document.getElementById("bairroSalas").value;
    const logradouro = document.getElementById("logradouroSalas").value;
    const numero = document.getElementById("numeroSalas").value;
    const complemento = document.getElementById("complementoSalas").value;
    const cep = document.getElementById("cepSalas").value;
    const contato = document.getElementById("contatoSalas").value;

    const dadosDaSalas = {
        nome: nome,
        tipo: tipo,
        estado: estado,
        cidade: cidade,
        bairro: bairro,
        logradouro: logradouro,
        numero: numero,
        complemento: complemento,
        cep: cep,
        contato: contato
    }

    try{
        const resposta = await fetch("/salas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosDaSalas)
        });
    } catch(e) {
        console.log("erro" + e.message);
    }

});

async function consultaCEP(){
    const cepdigitado = document.getElementById("cepSalas").value;
    const logradouro = document.getElementById("logradouroSalas");
    const bairro = document.getElementById("bairroSalas");
    const estado = document.getElementById("estadoSalas");
    const cidade = document.getElementById("cidadeSalas");

    if(cepdigitado.length !== 8){
        alert("CEP inválido. Digite um CEP com 8 dígitos");
        return;
    }

    const respostaViaCEP = await fetch(`https://viacep.com.br/ws/${cepdigitado}/json`);
    const dados = await respostaViaCEP.json();

    logradouro.value = dados.logradouro;
    estado.value = dados.uf;
    cidade.value = dados.localidade;
    bairro.value = dados.bairro;

}

buscaCEP.addEventListener("click", consultaCEP);