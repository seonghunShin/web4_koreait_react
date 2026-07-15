import './App.css'
import CounterBox from './components/CounterBox'
import DocumentTitle from './components/DocumentTitle'
import FocusInput from './components/FocusInput'
import NameForm from './components/NameForm'
import TimerBox from './components/TimerBox'

function App() {

  return (
    <main className='app'>
      <CounterBox />
      <NameForm />
      <FocusInput />
      <DocumentTitle />
      <TimerBox />
    </main>
  )
}

export default App
