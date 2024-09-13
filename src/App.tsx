import './App.css'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import { mockForSidebar } from './mock/mockForSidebar'
import EmptyContent from './features/boards/EmptyBoard/EmptyContent'

const App = () => {
  return (
    <div className='main'>
      <Sidebar boards={mockForSidebar} />
      <Header />
      <EmptyContent type={'emptyBoard'} />
    </div>
  )
}

export default App
