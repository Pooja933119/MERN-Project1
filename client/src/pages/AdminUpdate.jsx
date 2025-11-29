import { useAuth } from "../store/auth";
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const AdminUpdate = () =>{
    const [userById,setUserById] = useState("");  
    const {authorizationToken} = useAuth();
    const [userData,setUserData] = useState(true);
    const params = useParams();
    const navigate = useNavigate();

    const [upadatedUser,setUpdatdeUser] = useState({
         username:"",
         email:"",
         phone:"",
         isAdmin:""
    });
    if(userData && userById){
        setUpdatdeUser({
                username:userById.username,
                email:userById.email,
                phone:userById.phone,
                isAdmin:userById.isAdmin
        })
        setUserData(false);
    }

    
    const handleInput = (e) =>{
       const name = e.target.name;
       const value = e.target.value;
        setUpdatdeUser({
            ...upadatedUser,
            [name]:value
        })
    }
    const handleSubmit = async (e) =>{
        console.log(params.id)
        e.preventDefault();
        await axios(`http://localhost:5000/api/admin/users/update/69256a93578a766d5aba32ed`,{
            method:'PATCH',
            headers:{
                'Content-Type': 'application/json',
                Authorization:authorizationToken
            },
            data : JSON.stringify(upadatedUser),
            
        }).then(response=>{
           if(response.status === 200){
              alert("update Success");
              navigate('/admin/users')
           }
        }).catch(error=>{
           alert(error)
        })
        // try{
        //     await axios(`http://localhost:5000/api/admin/users/update/${params.id}`,{
        //     method:"PATCH",
        //     headers:{
        //         'Content-Type': 'application/json',
        //         Authorization:authorizationToken
        //     },
        //     body:JSON.stringify(upadatedUser)
        //     }).then(response=>{
        //        console.log(response);
        //     }).catch(error=>{
        //         console.log(error)
        //     })
        // }catch(error){
        //     console.log(error)
        // }
   }
    //update user 
    const getSingleUser = async () =>{
         
           try{
                  await axios(`http://localhost:5000/api/admin/users/${params.id}`,{
                            method:"GET",
                            headers:{
                                Authorization:authorizationToken
                            }
                        })
                        .then(response=>{
                          setUserById(response.data);
                        }).catch(error=>{
                            console.log(error)
                        })
            }catch(error){
                console.log(error)
            }
    }
    useEffect(()=>{
        getSingleUser();
    },[getSingleUser]);
    return(<>
        <h3>Update User</h3>
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                  Username : <input type="text" 
                                    name="username"
                                    value={upadatedUser.username}
                                    onChange={handleInput}></input>
                </div>
                <div>
                   Email <input type="email" 
                                name="email"
                                value={upadatedUser.email}
                                onChange={handleInput}></input>
                </div>
                <div>
                   Phone: <input type="phone" 
                                 name="phone"
                                 value={upadatedUser.phone}
                                 onChange={handleInput}></input>
                </div>
                <div>
                  Check Admin: <input type="radio" 
                                      id="isAdmin" 
                                      name="isAdmin" 
                                      value={upadatedUser.isAdmin}
                                    
                                      onChange={handleInput}></input>
                               <label>isAdmin</label>
                </div>
                <div>
                    <input type="submit" value="Submit"></input>
                </div>
            </form>
        </div>
    </>)
}