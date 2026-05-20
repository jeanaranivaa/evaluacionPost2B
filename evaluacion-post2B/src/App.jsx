import { BrowserRouter as Router, Routes, Route } from "react-router"; // Importa el router y los componentes necesarios para definir rutas.

import Home from './pages/Home'
import Login from './pages/Login'
import Posts from './pages/Posts'

function App(){
  return(
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />}/>
          <Route path="/home" element={<Home />}/>
          <Route path="/posts" element={<Posts />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App