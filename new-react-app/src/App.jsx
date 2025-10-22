import WelcomeMessage from './components/WelcomeMessage'
import Counter from './components/Counter'
import UserProfile from './components/UserProfile'
import UserForm from './components/UserForm'
import './App.css'

function App() {

  return (
    <>
      <Counter/>

      {/* <WelcomeMessage name='Natalia'/> */}
      {/* <WelcomeMessage name='Reign'/> */}
      {/* <UserProfile/> */}
      <UserForm/>
    </>
  )
}

export default App
