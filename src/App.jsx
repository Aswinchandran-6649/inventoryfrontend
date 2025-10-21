import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'
import ProductList from './pages/ProductList'
import './App.css'
import Header from './component/Header'
import Footer from './component/Footer'

function App() {


  return (
    <>
      <Header/>
       <Routes>
        <Route path='/' element={<ProductList/>}/>
        <Route path='/add' element={<AddProduct/>}/>
        <Route path='/edit/:id' element={<EditProduct/>}/>
       </Routes>
       <Footer/>
    </>
  )
}

export default App
