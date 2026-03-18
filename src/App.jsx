import AddTask from './components/AddTask'
import Header from './components/Header'
import TaskList from './components/TaskList'
import TarefasProvider from './contexts/GerenciadorTarefasContext'

function App() {
  return (
    <TarefasProvider>
      <Header/>
      <AddTask/>
      <TaskList/>
    </TarefasProvider>
  )
}

export default App
