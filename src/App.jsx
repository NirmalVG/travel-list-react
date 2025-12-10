import { useState } from "react"
import "./App.css"
import Form from "./components/Form/Form"
import Logo from "./components/Logo/Logo"
import PackingList from "./components/PackingList/PackingList"
import Stat from "./components/Stat/Stat"

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: true },
  { id: 3, description: "Charger", quantity: 1, packed: false },
]

function App() {
  const [items, setItems] = useState(initialItems)

  const handleAddItems = (item) => {
    setItems((items) => [...items, item])
  }

  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id))
  }

  function handleToggleItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    )
  }

  function handleClearList() {
    const confirmed = window.confirm("Are you sure you want to clear the list?")
    if (confirmed) setItems([])
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDeleteItem}
        onToggleItem={handleToggleItem}
        onClearList={handleClearList}
      />
      <Stat items={items} />
    </div>
  )
}

export default App
