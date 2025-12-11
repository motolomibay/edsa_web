import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Events from './pages/Events'
import Home from './pages/Home'
import News from './pages/News'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/news" element={<News />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
