import { useEffect, useState } from "react"
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Cities from "./pages/Cities"
import Memories from "./pages/Memories"
import AddMemory from "./pages/AddMemory"
import About from "./pages/About"
import { memories as initialMemories } from "./data/initialData"
import MemoryDetail from "./pages/MemoryDetail"

function App() {
  const [memories, setMemories] = useState(() => {
    const savedMemories = localStorage.getItem("rotazekaMemories")

    if (savedMemories) {
      return JSON.parse(savedMemories)
    }

    return initialMemories
  })

  useEffect(() => {
    localStorage.setItem("rotazekaMemories", JSON.stringify(memories))
  }, [memories])

  const addMemory = (newMemory) => {
    setMemories((prevMemories) => [newMemory, ...prevMemories])
  }

  const deleteMemory = (id) => {
    setMemories((prevMemories) =>
      prevMemories.filter((memory) => memory.id !== id)
    )
  }

  const toggleFavorite = (id) => {
    setMemories((prevMemories) =>
      prevMemories.map((memory) =>
        memory.id === id
          ? { ...memory, favorite: !memory.favorite }
          : memory
      )
    )
  }
  const updateMemory = (updatedMemory) => {
    setMemories((prevMemories) =>
      prevMemories.map((memory) =>
        memory.id === updatedMemory.id ? updatedMemory : memory
      )
    )
  }


  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <main className="max-w-7xl mx-auto p-8">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                memories={memories}
                deleteMemory={deleteMemory}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/cities"
            element={<Cities memories={memories} />}
          />

          <Route
            path="/memories"
            element={
              <Memories
                memories={memories}
                deleteMemory={deleteMemory}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/add-memory"
            element={<AddMemory addMemory={addMemory} />}
          />

          <Route
            path="/edit-memory/:id"
            element={
              <AddMemory
                memories={memories}
                updateMemory={updateMemory}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route
            path="/memory/:id"
            element={
              <MemoryDetail
                memories={memories}
                updateMemory={updateMemory}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App