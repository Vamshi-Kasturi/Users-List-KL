import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import UsersList from './Components/UsersList'

function App() {

  return (
    <>
    <h1>Users List</h1>
    <div className="app-bg"><UsersList /></div>
    </>
  )
}

export default App
