import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Navbar from './componwnta/navbar'
import Home from './pages/home'
import About from './pages/about'
import Projects from './pages/projects'
import ContactUs from './pages/contactUs' 
import './App.css'

function App() {


  return (
   <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/projects' element={<Projects/>}/>
      <Route path='/contactUs' element={<ContactUs/>}/>
    </Routes>
   </BrowserRouter>
  )
}

export default App
