
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Footer from './components/Footer'
import SinglePage from './pages/SinglePage'
import AddCart from './pages/AddCart'
import WhishList from './pages/WhishList'


function App() {
 

  return (
    <>
    <Header/>
     <Routes>
    <Route path='/' element={<Home/>}/>
      <Route path='/:id/singlepage' element={<SinglePage/>}/>
        <Route path='/addcart' element={<AddCart/>}/>
          <Route path='/whishlist' element={<WhishList/>}/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
