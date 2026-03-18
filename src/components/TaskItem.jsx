import { useContext } from "react";
import { GerenciadorTarefasContext } from "../contexts/GerenciadorTarefasContext";

export default function TaskItem({ tarefa }) {

    const { alteraStatus, removerTarefa } = useContext(GerenciadorTarefasContext);

    return (
        <li>
            <p>Tarefa: {tarefa.nome}</p>
            <p>Status: {tarefa.status}</p>
            <button onClick={() => alteraStatus(tarefa.id)}>
                {tarefa.status === "pendente" ? "Mudar para concluída" : "Mudar para pendente"}
            </button>
            <button onClick={() => removerTarefa(tarefa.id)}>Remover</button>
        </li>
    );
}