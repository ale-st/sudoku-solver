import { Routes, Route } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { Home } from './pages/Home'
import { SudokuProvider } from './context/SudokuContext'
import { Levels } from './pages/Levels'
import { Theory } from './pages/Theory'
import { Settings } from './pages/Settings'
import { Help } from './pages/Help'

function App() {

  return ( 
    <div className="flex min-h-screen w-full overflow-x-hidden bg-bg-page font-sans text-text-primary">
      <SudokuProvider>

      <main className="ml-16 flex-1">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/levels" element={<Levels />} />
          <Route path="/theory" element={<Theory />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </main>
      </SudokuProvider>
    </div>
  )
}

export default App
