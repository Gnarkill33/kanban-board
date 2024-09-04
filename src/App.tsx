import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import { Boards } from './features'

const App = () => {
  return (
    <>
      <Sidebar boardNames={mockForSidebar} />
      <div className='main'>
        <Header />
        <Boards />
      </div>
    </>
  )
}

export default App
