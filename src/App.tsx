import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import { Boards } from './features'
import EmptyBoard from './features/boards/EmptyBoard/EmptyBoard'

const App = () => {
  return (
    <div className='main'>
      <Sidebar boards={mockForSidebar} />
      <Header />
      <Boards />
      <EmptyBoard />
    </div>
  )
}

export default App
