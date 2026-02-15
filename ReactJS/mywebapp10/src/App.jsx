import { useState } from 'react'

function App() {
  const [students, setStudents] = useState([
    "Amit",
    "Neha",
    "Rahul"
  ])
  const [name, setName] = useState('')

  const addStudent = () => {
    if (name.trim() === '') return
    setStudents([...students, name])
    setName('')
  }

  const removeStudent = (index) => {
    const updatedList = students.filter((_, i) => i !== index)
    setStudents(updatedList)
  }

  return (
    <div className="container">
      <h1>Student List</h1>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>Add Student</button>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student}
            <button onClick={() => removeStudent(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
