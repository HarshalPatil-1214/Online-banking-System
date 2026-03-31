import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './HomePage/Homepage'


import AddminLogin from './AddminLoginUI/AddminLogin'
import AddminDashbord from './AddminDashbord/AddminDashbord'

import ManagerLogin from './ManagerLoginUI/ManagerLogin'
import ManagerDashbord from './ManagerDashbord/ManagerDashbord'

import UserLogin from './UserLoginUI/UserLogin'
import UserDashbord from './UserDashbord/UserDashbord'



function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="" element={<Homepage />}></Route>

          <Route path="/Userlogin" element={<UserLogin />}></Route>
          <Route path="/UserDashbord" element={<UserDashbord/>}></Route>
          <Route path="/UserLogout" element={<Homepage/>}></Route>

          <Route path="/Managerlogin" element={<ManagerLogin />}></Route>
          <Route path="/ManagerDashbord" element={<ManagerDashbord />}></Route>
          <Route path="/ManagerLogout" element={<Homepage />}></Route>

          <Route path="/Addminlogin" element={<AddminLogin />}></Route>
          <Route path="/AddminDashbord" element={<AddminDashbord />}></Route>
          <Route path="/AddminLogout" element={<Homepage />}></Route>

        </Routes>
      </BrowserRouter>


    </>
  )
}

export default App
