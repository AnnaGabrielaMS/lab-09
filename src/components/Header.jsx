import { useContext } from "react";
import { GerenciadorTarefasContext } from "../contexts/GerenciadorTarefasContext";

export default function Header() {

    const { listTarefas } = useContext(GerenciadorTarefasContext);
    const { setFiltro } = useContext(GerenciadorTarefasContext);


    return (
        <>
            <p>Total de tarefas: {listTarefas.length}</p>
            <p>Tarefas concluídas: {listTarefas.filter((t) => t.status === 'concluida').length}</p>

            <button onClick={() => setFiltro("todas")}>Todas</button>
            <button onClick={() => setFiltro("pendentes")}>Pendentes</button>
            <button onClick={() => setFiltro("concluidas")}>Concluídas</button>
        </>
    );
}