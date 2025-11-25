import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [pets, setpets] = useState([]);
  const [adoptedcounter, setadoptedcounter] = useState(0)
  const [newName, setNewName] = useState('')
  const [newType, setNewType] = useState('')

  useEffect(() => {
    setTimeout(() => {
      setpets([
        {id: 1, name: 'lolo', type: 'dog'},
        {id: 2, name: 'luna', type: 'cat'},
        {id: 3, name: 'milo', type: 'rabbit'}
      ])
      
    }, 1000);
  }, [])

  return (
    <>
      <div>
        <h1>Adopt a Pet !!</h1>
        <h2>Total adopted pets: {adoptedcounter}</h2>
        <ul>
          {pets.map((pet) => {
            <>
            <li key={pet.id}>{pet.name} the {pet.type}</li>
            <button onClick={(() => setadoptedcounter(adoptedcounter))}>Adopt</button>
        </>
          })}
        </ul>
        <form
        onSubmit={(e) => {
          e.preventDefault()
            const newPet = {
              id: pets.length + 1,
              name: newName,
              type: newType,
            };
            setpets([...pets, newPet]);
            setNewName('');
            setNewType('');
        }}
          >
          <input type="text" placeholder='Pet Name' value={newName} onChange={(e) => setNewName(e.target.value)} />
          <input type='text' placeholder='New Type' value={newType} onChange={(e) => setNewType(e.target.value)} />
          <button type='submit'></button>

        </form>
      </div>
    </>
)
}

export default App
