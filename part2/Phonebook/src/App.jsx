import { use } from 'react'
import { useState } from 'react'

const Persons = ({persons}) => {
  return (
    <div>
    {persons.map(person => <div key={person.name}>{person.name} {person.phone}</div>)}
    </div>
  )
}

const PersonForm = ({submit,name,handlename,phone,handlephone}) => {
  return (
    <form onSubmit={submit}>
        <div>
          name: <input 
          value={name}
          onChange={handlename}
        />
        </div>
        <div>
          number: <input 
          value={phone}
          onChange={handlephone}
        />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
  )
}

const Filter = ({submit,search,handlesearch}) => {
  return (
    <form onSubmit={submit}>
        <div>
          filter shown with: <input 
          value={search}
          onChange={handlesearch}
        />
        </div>
      </form>
  )
}


const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [search, setNewSearch] = useState('')
  const [ShowAll, setShowAll] = useState(true)

  const filterPerson = (per, sear) => {
    return per.filter((el)=> el.name.toLowerCase().includes(sear.toLowerCase()))
  }

  const personsToShow = ShowAll ? persons : filterPerson(persons,search)

  const exists = (obj) => obj.name == newName

  const addName = (event) => {
    event.preventDefault()
    console.log(persons.some(exists));
    if (persons.some(exists)) {
      alert(newName + ' is already added to phonebook')
    } else {
      console.log('button clicked', event.target)
      const nameObject = {
        name: newName,
        phone: newPhone
      }
      setPersons(persons.concat(nameObject))
      setNewName('')
      setNewPhone('')
    }
  }

  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handlePhoneChange = (event) => {
    console.log(event.target.value)
    setNewPhone(event.target.value)
  }

  const handleSearchChange = (event) => {
    setNewSearch(event.target.value)
    if(search==''){
      setShowAll(true)
    }
    else{
      setShowAll(false)
    }
  }

  const Nothing = (event) => {
    event.preventDefault()
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter submit={Nothing} search={search} handlesearch={handleSearchChange}></Filter>
      <h2>add a new</h2>
      <PersonForm submit={addName} name={newName} handlename={handleNameChange} phone={newPhone} handlephone={handlePhoneChange} ></PersonForm> 
      <h2>Numbers</h2>
      <Persons persons={personsToShow}></Persons>
    </div>
  )
}

export default App