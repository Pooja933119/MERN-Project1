import axios from "axios";
import {createContext, useContext, useEffect, useState} from "react";

//1. createContext
// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

//2. create AuthPRovider Token
export const AuthProvider =  ({children}) =>{
    const [token,setToken] = useState(localStorage.getItem('token'));
    const [user,setUser] = useState("");
    const [service,setService] = useState([]);
    const [contacts,setContacts] = useState("");
    const [users,setUsers] = useState([]);
    const [isLoading,setIsLoading] = useState(true);
    
    const authorizationToken = `Bearer ${token}`
  
    const storeTokenInLS = (serverToken) =>{
        setToken(serverToken)
        return localStorage.setItem("token",serverToken)   
    }
    // Provide Logout
    let isLoggedIn = !!token;

    const logoutUser = () =>{
       setToken("");
       return localStorage.removeItem('token')
    }

        //Authentication : currently logged in data
   
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const userAuthentication = async () =>{
        try{
             await axios("http://localhost:5000/api/auth/user",{
                method:"GET",
                headers:{
                    Authorization:authorizationToken
                }
             })
             .then(response=>{
                if(response.status === 200){
                    setIsLoading(false);
                    //console.log(response.data.userData);
                    setUser(response.data.userData);
                }
             }).catch(error=>{
                setIsLoading(false);
               /// console.log(error)
             })
        }catch(error){
            setIsLoading(false);
             //console.log(error);
        }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const services =async () =>{
       try{
             await axios("http://localhost:5000/api/data/services",{
                method:"GET",
             }).then(response=>{
                if(response.status === 200){
                      // console.log(response)
                    setService(response.data.response);
                }
             }).catch(error=>{
                //console.log(error)
             })
       }catch(error){
        console.log(error);
       }
    }

   //getAllContact

   const getAllContacts =async () =>{
       try{
                await axios(`http://localhost:5000/api/admin/contacts`,{
                    method:'GET',
                    headers:{
                        Authorization:authorizationToken
                    }
                }).then(response=>{
                    if(response.status === 200){
                        setContacts(response.data)
                    }
                })
       }catch(error){
        console.log(error);
       }
   }
  const getAllUsers = async () => { 
        await axios('http://localhost:5000/api/admin/users',{
            method:'GET',
            headers: {
                Authorization:authorizationToken
            }
        }).then(async response=>{
           const data = await response.data;
           setUsers(data);
           setIsLoading(false);
        }).catch(error=>{
            console.log(error);
            setIsLoading(false);
        })
    } 
   
    useEffect(()=>{
        userAuthentication();
        services();
        getAllContacts();
        getAllUsers();
    },[userAuthentication,services]);

    return <AuthContext.Provider value={{service,user,isLoggedIn,
                                         storeTokenInLS,logoutUser,users,
                                         authorizationToken,contacts,isLoading}}>
        {children}
    </AuthContext.Provider>
}

//deliver
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () =>{
    const authProvider = useContext(AuthContext)
    if(!authProvider){
        throw new Error("useAuth used outside of provider")
    }
    return authProvider
}
