import './App.css'
import Header from './components/Header/Header'
import { Sidebar } from '@/widgets/sidebar/ui'

const App = () => {
  return (
    <div className='main'>
      <Sidebar />
      <Header />
    </div>
  )
}

export default App
