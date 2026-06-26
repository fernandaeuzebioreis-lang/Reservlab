const formReservas = document.getElementById("formReservas");
const botaoListarReservas = document.getElementById("btnListarReservas");
const corpoTabelaReserva = document.getElementById("tblReservas");
const resultadoReservas = document.getElementById("resultadoReservas");

async function listarReservas() {
    try {
        const resposta = await fetch("/reservas/listar");
        const dadosResposta = await resposta.json();
        const reservas = dadosResposta.dados;

        corpoTabelaReserva.innerHTML = "";

        if (!reservas || reservas.length === 0) {
            corpoTabelaReserva.innerHTML = `
                <tr>
                    <td colspan="8">Nenhuma reserva cadastrada.</td>
                </tr>
            `;
            return;
        }

        for (let i = 0; i < reservas.length; i++) {
            const reserva = reservas[i];

            const nomeUsuario = reserva.usuario_nome || `Usuário ID ${reserva.usuario_id}`;
            const nomeSala = reserva.sala_nome || `Sala ID ${reserva.sala_id}`;

            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${reserva.id}</td>
                <td>${nomeUsuario}</td>
                <td>${nomeSala}</td>
                <td>${reserva.data_reserva}</td>
                <td>${reserva.hora_inicio}</td>
                <td>${reserva.hora_fim}</td>
                <td>${reserva.motivo}</td>
                <td>${reserva.status_reserva}</td>
                <td>
                    <button type="button" onclick="#">Editar</button>
                    <button type="button" onclick="excluirReserva(${reserva.id})">Excluir</button>
                </td>
            `;

            corpoTabelaReserva.appendChild(linha);
        }
    } catch (erro) {
        if (resultadoReservas) {
            resultadoReservas.textContent = "Erro ao listar reservas.";
        }
        console.log("Erro ao listar reservas:", erro.message);
    }
}

botaoListarReservas.addEventListener("click", listarReservas);

async function excluirReserva(id) {
    const confirmar = confirm("Deseja realmente excluir esta reserva?");

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`/reservas/excluir/${id}`, {
            method: "DELETE"
        });

        const dadosResposta = await resposta.json();
        resultadoReservas.textContent = JSON.stringify(dadosResposta, null, 2);
        listarReservas();

    } catch (erro) {
        resultadoReservas.textContent = "Erro ao excluir reserva.";
        console.log("Erro ao excluir reserva:", erro.message);
    }
}

formReservas.addEventListener("submit", async function(event) {

    event.preventDefault();

    const usuario_id = document.getElementById("usuario_id").value;
    const sala_id = document.getElementById("sala_id").value;
    const data_reserva = document.getElementById("data_reserva").value;
    const hora_inicio = document.getElementById("hora_inicio").value;
    const hora_fim = document.getElementById("hora_fim").value;
    const motivo = document.getElementById("motivo").value;
    const obs = document.getElementById("obs").value;

    // Converter status para o ENUM correto do banco
    const statusMap = {
        "Confirmada": "ativa",
        "Cancelada": "cancelada",
        "Concluída": "concluida"
    };
    const status_reserva = statusMap[document.getElementById("status_reserva").value] || "ativa";

    // Converter limpeza_pos para boolean
    const limpeza_pos = document.getElementById("limpeza_pos").value === "Sim" ? true : false;

    const dadosReserva = {
        usuario_id: usuario_id,
        sala_id: sala_id,
        data_reserva: data_reserva,
        hora_inicio: hora_inicio,
        hora_fim: hora_fim,
        motivo: motivo,
        status_reserva: status_reserva,
        obs: obs,
        limpeza_pos: limpeza_pos
    };

    try {
        const resposta = await fetch("/reservas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosReserva)
        });

        const dadosResposta = await resposta.json();

        if (resultadoReservas) {
            resultadoReservas.textContent = JSON.stringify(dadosResposta, null, 2);
        }

        formReservas.reset();
        listarReservas();
    } catch (erro) {
        if (resultadoReservas) {
            resultadoReservas.textContent = "Erro ao cadastrar reserva.";
        }
        console.log("Erro ao cadastrar reserva:", erro.message);
    }
});