
import { Route, Routes } from 'react-router-dom'
import './App.css'
import AdminPage from './pages/admin/AdminPage'
import ShowAllProduct from './pages/ShowAllProduct'
import Cartpage from './pages/Cartpage'
import User from './pages/User'


function App() {
  

  return (
  <div>
    <Routes>


           <Route path='/' element={<User/>} />
           <Route path='/cart' element={<Cartpage/>} />
           <Route path='/admin' element={<AdminPage/>} />
           <Route path='/showproduct' element={<ShowAllProduct/>} />
       

         
    </Routes>
  </div>
  )
}

export default App
