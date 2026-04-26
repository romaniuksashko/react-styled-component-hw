import { useState } from 'react'
import './App.css'

import recipies from "./recipies.json"

import { ListOfRecipies } from './components/ListOfRecipies/ListOfRecipies'

function App() {

  return (
    <>
      <ListOfRecipies data={recipies} />
    </>
  )
}

export default App
