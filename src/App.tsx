import './App.css'
import Header from './components/Header/Header'
import { Boards } from './features'
import { AddBoardModal } from './features/boards/AddBoardModal/AddBoardModal'

const App = () => {
  return (
    <div className='main'>
      <Header />
      <Boards />
    </div>
  )
}

export default App
