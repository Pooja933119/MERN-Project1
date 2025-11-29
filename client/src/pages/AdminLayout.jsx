import { Navigate, NavLink, Outlet } from "react-router-dom"
import { useAuth } from "../store/auth"

export const AdminLayout = () =>{
   const {user} = useAuth();
   const {isLoading} = useAuth();

   console.log(user);
   if(isLoading){
      return <h1>Loading...</h1>
   }
   if(!user.isAdmin){
      return <Navigate to='/'></Navigate>
   }
    return<>
       <header>
            <div className="container">
                <nav>
                   <ul className="nav-links">
                        <li>
                           <NavLink to='/admin/users'>Users</NavLink>
                        </li>
                        <li>
                           <NavLink to='/admin/contacts'>Contact</NavLink>
                        </li>
                    </ul>
                </nav>
            </div>
            </header>
       <Outlet/>
    </>
}