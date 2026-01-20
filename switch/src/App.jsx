import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Button from './components/Button.jsx'
import { ThemeContext, themes } from './contexts/themecontext.jsx'
import { UserContext, userData } from './contexts/userContext.jsx'

function App() {
const [theme, setTheme]=useState(themes.light);
const [user,setUser]=useState(userData);

const toggletheme=()=>{
  setTheme((state) =>(state=== themes.light ? themes.dark: themes.light))
}

  return (
    <div>
      <h1 >React Context</h1>
      <ThemeContext.Provider value={{theme,toggletheme}}>
        <UserContext.Provider value={{user}}>
              <Navbar />
        </UserContext.Provider>
          
          <Button  />
      </ThemeContext.Provider>
        
    </div>
  )
}

export default App
