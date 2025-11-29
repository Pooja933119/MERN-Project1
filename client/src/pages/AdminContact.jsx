import axios from "axios";
import { useAuth } from "../store/auth"


export const AdminContact = () =>{
    const {contacts} = useAuth();
    const {authorizationToken,isLoading} = useAuth();
    if(isLoading){
       return <h1>Loading...</h1>
    }
    const handleDelete =async (id) =>{
        try{
            await axios(`http://localhost:5000/api/admin/contact/delete/${id}`,{
            method:'DELETE',
            headers:{
                Authorization:authorizationToken
            } 
         }).then(response=>{
            if(response.status === 200){
                 alert("Contact Deleted Successfully")
            }
          }).catch(error=>{
            alert(error)
         })
        }catch(error){
            console.log(error)
        }
    }
    return(<>
        <h2>Admin Contact</h2>
        {contacts?.map((curEl,index)=>{
          const {username,email,message} = curEl;  
           return(<>
                <div className="card" key={index}>
                    <h3>Username : {username}</h3>
                    <h3>Email : {email}</h3>
                    <h3>Message: {message}</h3>
                    <button onClick={()=>handleDelete(curEl._id)}>Delete</button>
                </div>
           </>)
        })}
    </>)
}