import styled from 'styled-components'
import './App.css'
import { Quotes } from './features/quotes/Quotes'
import logo from './logo.svg'
import { getBoards } from './api/boards'

const Title = styled.h1`
  font-size: 1.5em;
  text-align: center;
  color: #bf4f74;
`

const App = () => {
  getBoards()
  return (
    <div className='App'>
      <Title> 123 </Title>
      <header className='App-header'>
        <img
          src={logo}
          className='App-logo'
          alt='logo'
        />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <Quotes />
        <span>
          <span>Learn </span>
          <a
            className='App-link'
            href='https://reactjs.org'
            target='_blank'
            rel='noopener noreferrer'
          >
            React
          </a>
          <span>, </span>
          <span>, </span>
          <a
            className='App-link'
            href='https://redux-toolkit.js.org'
            target='_blank'
            rel='noopener noreferrer'
          >
            Redux Toolkit
          </a>
          <span>, </span>
          <a
            className='App-link'
            href='https://react-redux.js.org'
            target='_blank'
            rel='noopener noreferrer'
          >
            React Redux
          </a>
          ,<span> and </span>
          <a
            className='App-link'
            href='https://reselect.js.org'
            target='_blank'
            rel='noopener noreferrer'
          >
            Reselect
          </a>
        </span>
      </header>
    </div>
  )
}

export default App
