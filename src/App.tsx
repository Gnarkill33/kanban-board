import './App.css'
import Header from './components/Header/Header'
import { Boards } from './features'
import Task from './features/boards/Task/Task'
const App = () => {
  return (
    <div className='main'>
      <Header />
      <Boards />
      <Task />
    </div>
  )
}

export default App
