import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import { Boards } from './features'
import Task from './features/boards/Task/Task'
const App = () => {
  return (
    <div className='main'>
      <Sidebar boards={mockForSidebar} />
      <Header />
      <Boards />
      <Task title="Название задачи"/>
    </div>
  )
}

export default App
