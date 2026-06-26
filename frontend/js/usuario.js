const formCadastrarUsuario = document.getElementById("formCadastrarUsuario");
const botaoBuscarPorId = document.getElementById("botaoBuscarPorId");
const botaoListarUsuarios = document.getElementById("botaoListarUsuarios");
const resultado = document.getElementById("resultado");

formCadastrarUsuario.addEventListener("submit", async function (evento) {
    //evento.preventDefault();

    const nome =  document.getElementById("nome").value;
    const email =  document.getElementById("email").value;
    const contato =  document.getElementById("contato").value;
    const cargo =  document.getElementById("cargo").value;

    const dados_usuario = {
        nome: nome,
        email: email,
        contato: contato,
        cargo: cargo
    };
    
    try{
        const resposta = await fetch("/usuario", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify(dados_usuario)
        })

        const dadosresp = await resposta.json();
        resultado.textContent = JSON.stringify(dadosresp, null, 2)
    } catch(e){
        resultado.textContent = "Erro ao cadastrar usuário";
        console.log(e.message);
    }

    });
    


