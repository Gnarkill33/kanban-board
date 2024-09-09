import './App.css'
import Header from './components/Header/Header'
import { Boards } from './features'

const App = () => {
  return (
    <div className='main'>
      <Header />
      <Boards />
    </div>
  )
}

export default App
