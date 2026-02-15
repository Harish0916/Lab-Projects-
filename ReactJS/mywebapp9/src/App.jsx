import { useState } from 'react'

function App() {
  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Grapes",
    "Pineapple"
  ]

  const [search, setSearch] = useState('')

  const filteredItems = items.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">
      <h1>Item Filter</h1>

      <input
        type="text"
        placeholder="Search item..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
export default App
