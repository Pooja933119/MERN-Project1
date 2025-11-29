
import axios from 'axios';
import { useAuth } from "../store/auth";
import {  Link } from "react-router-dom";
import { AdminUpdate } from "./AdminUpdate";

export const AdminUsers = () =>{
  
    const {authorizationToken,users,isLoading} = useAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    if(isLoading){
        return <h1>Loading...</h1>
    }

    //delete user
    const onDeleteUser =async (id) => {
        await axios(`http://localhost:5000/api/admin/users/delete/${id}`,{
            method:'DELETE',
            headers:{
                Authorization:authorizationToken
            } 
        }).then(response=>{
           if(response.status === 200){
             alert('User Deleted Successfully')
           }
        }).catch(error=>{
            console.log(error)
        })
    }

    
    return<>
        {users.map((curEl,index)=>{
            const {email,phone,username} = curEl;
            return <div className="card" key={index}>
               <h2>Email : {email} </h2>
               <h3>Phone : {phone} </h3>
               <h3>Username : {username}</h3>
               <button>
                <Link to={`/admin/users/${curEl._id}`}>Edit</Link>
               </button>
               <button onClick = {()=>onDeleteUser(curEl._id)}>Delete</button>
            </div>
        })}
    </>
}