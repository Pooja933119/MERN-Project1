import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Service } from './pages/Service';
import { Register } from './pages/Register';
import { Login } from './pages/Login';
import { Navbar } from './components/navbar';
import { PageNotFound } from './pages/PageNotFound';
import { Logout } from './pages/Logout';
import { AdminLayout } from './pages/AdminLayout';
import { AdminContact } from './pages/AdminContact';
import { AdminUsers } from './pages/AdminUsers';
import { AdminUpdate } from './pages/AdminUpdate';

function App() {
  return (
    <>
       <BrowserRouter>
       <Navbar/>
        <Routes>
            <Route 
                  path="/"
                  element={<Home/>}></Route>
            <Route
                  path='/about'
                  element={<About/>}></Route>
            <Route 
                  path='/contact'
                  element={<Contact/>}></Route>
            <Route
                  path='/service'
                  element={<Service/>}></Route>    
            <Route
                  path='/register'
                  element={<Register/>}></Route>
            <Route
                  path='/login'
                  element={<Login/>}></Route>     
            <Route
                  path='/logout'
                  element={<Logout/>}></Route>         
            <Route
                  path='*'
                  element={<PageNotFound/>}></Route>
            <Route
                  path="/admin"
                  element={<AdminLayout/>}>
                  <Route path='users' element={<AdminUsers/>}></Route>
                  <Route path='users/:id' element={<AdminUpdate/>}></Route>
                  <Route path='contacts' element={<AdminContact/>}></Route>
            </Route>
        </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
