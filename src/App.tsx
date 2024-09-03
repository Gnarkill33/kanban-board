import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mocksForSidebar } from './components/Sidebar/mocksForSidebar'
import { Boards } from './features'

const App = () => {
  return (
    <>
      <Sidebar textForLinks={mocksForSidebar} />
      <div className='main'>
        <Header />
        <Boards />
      </div>
    </>
  )
}

export default App
