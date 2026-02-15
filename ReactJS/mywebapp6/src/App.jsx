import { useEffect, useState } from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
  }, [])

  return (
    <div className="container">
      <h1>User List</h1>

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong><br />
              {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
