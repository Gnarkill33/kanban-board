import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import { Boards } from './features'
import Task from './features/boards/Task/Task'
const taskMock = {id: '1', title: 'Task title', description: 'Task desc', status: 'new', columnId: '1'}
const App = () => {
  return (
    <div className='main'>
      <Sidebar boards={mockForSidebar} />
      <Header />
      <Boards />
      <Task {...taskMock} />
    </div>
  )
}

export default App
