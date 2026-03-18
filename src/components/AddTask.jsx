import { useContext, useState } from "react";
import { GerenciadorTarefasContext } from "../contexts/GerenciadorTarefasContext";

export default function AddTask() {

    const { addTarefa } = useContext(GerenciadorTarefasContext);
    const [nome, setNome] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!nome.trim()) return;

        addTarefa(nome);
        setNome("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="add-tarefa">Digite o nome da sua tarefa: </label>

            <input
                type="text"
                id="add-tarefa"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <button type="submit">Adicionar</button>
        </form>
    );
}