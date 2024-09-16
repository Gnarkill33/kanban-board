import './App.css'
import Header from './components/Header/Header'
import { Sidebar } from '@/widgets/sidebar/ui'
import EmptyBoard from './features/boards/EmptyBoard/EmptyBoard'

const App = () => {
  return (
    <div className='main'>
      <Sidebar />
      <Header />
      <EmptyBoard />
    </div>
  )
}

export default App
