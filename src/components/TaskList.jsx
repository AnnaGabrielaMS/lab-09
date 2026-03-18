import { useContext } from "react";
import TaskItem from "./TaskItem";
import { GerenciadorTarefasContext } from "../contexts/GerenciadorTarefasContext";

export default function TaskList() {

    const { listTarefas, filtro } = useContext(GerenciadorTarefasContext);

    const tarefasFiltradas = listTarefas.filter(t => {
        if (filtro === "concluidas") return t.status === "concluida";
        if (filtro === "pendentes") return t.status === "pendente";
        return true;
    });

    if (tarefasFiltradas.length === 0) return <p>Nenhuma tarefa encontrada</p>;

    return (
        <ul>
            {tarefasFiltradas.map((tarefa) => (
                <TaskItem key={tarefa.id} tarefa={tarefa} />
            ))}
        </ul>
    );
}