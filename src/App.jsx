import React from 'react'
import Home from './pages/Home'
import { Route,Routes} from 'react-router-dom'
import  Layout  from './pages/Layout'
import Resume from './pages/ResumeBuilder'
import Preview from './pages/Preview'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
const App = () => {
  return (
     <>
     <Routes>
      <Route path='/' element={<Home/>}/>
        <Route path='app' element={<Layout/>} >
          <Route index element={<Dashboard/>}/>
          <Route path='builder/:resumeId' element={<Resume/>}/>
        </Route>
      <Route path='view/:resumeid' element={<Preview/>}/>
      <Route path='login' element={<Login/>}/>



     </Routes>
     </>
  )
}

export default App

