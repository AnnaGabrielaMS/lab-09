import { createContext, useState } from "react";

export const GerenciadorTarefasContext = createContext(null);

export default function TarefasProvider({ children }) {

    const [listTarefas, setListTarefas] = useState([]);
    const [filtro, setFiltro] = useState("todas");

    function addTarefa(nome) {
        const novaTarefa = {
            nome,
            status: 'pendente',
            id: Date.now()
        };

        setListTarefas([...listTarefas, novaTarefa]);
    }

    function alteraStatus(id) {
    const novaLista = listTarefas.map((t) => t.id === id ? { ...t, status: t.status === 'pendente' ? 'concluida' : 'pendente' } : t);

    setListTarefas(novaLista);
}

    function removerTarefa(id) {
    const novaLista = listTarefas.filter(t => t.id !== id);
    setListTarefas(novaLista);
    }

    return (
        <GerenciadorTarefasContext.Provider 
            value={{ listTarefas, addTarefa, alteraStatus, removerTarefa, filtro, setFiltro}}
        >
            {children}
        </GerenciadorTarefasContext.Provider>
    );
}