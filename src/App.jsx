import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AuthPage from './pages/AuthPage.jsx'
import { GuestLayout, AuthLayout } from './pages/LayoutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import BuilderPage from './pages/BuilderPage.jsx'
import PreviewPage from './pages/PreviewPage.jsx'
import Navigate from 'react-router-dom'


const App = () => {
  return (
    <Routes>
      {/* Login Routes */}
      <Route element={<GuestLayout />}>
        <Route path='/login' element={<AuthPage mode="login" />} />
        <Route path='/register' element={<AuthPage mode="register" />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<AuthLayout />}>
        <Route path='/' element={<HomePage />} />
        <Route path='/builder/:id' element={<BuilderPage />} />

        <Route path='/preview/:id' element={<PreviewPage />} />
      </Route>


      {/* Catch All */}
      <Route path='*' element={<Navigate to="/" replace />}></Route>
    </Routes>
  )
}

export default App