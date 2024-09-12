import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import { Boards } from './features'
// import StartNewBoard from './features/boards/StartNewBoard/StartNewBoard'
import EmptyBoard from './features/boards/EmptyBoard/EmptyBoard'


const App = () => {
  return (
    <div className='main'>
      <Sidebar boards={mockForSidebar} />
      <Header />
      <Boards />
      <EmptyBoard />
      {/* <StartNewBoard /> */}
    </div>
  )
}

export default App
