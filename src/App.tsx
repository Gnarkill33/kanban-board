import './App.css'
import Header from './components/Header/Header'
import { Boards } from './features'
import EmptyBoard from './features/boards/EmptyBoard/EmptyBoard'

const App = () => {
  return (
    <div className='main'>
      <Header />
      <Boards />
      <EmptyBoard />
    </div>
  )
}

export default App
