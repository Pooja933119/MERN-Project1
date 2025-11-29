import { useState } from "react"
import axios from "axios";
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../store/auth';

export const Register = () =>{
    const navigate = useNavigate();
    const {storeTokenInLS} = useAuth();
    const [user,setUser] = useState({
        username:"",
        password:"",
        phone:"",
        email:""
    });
    const handleInput = (e) =>{
        let name = e.target.name;
        let value = e.target.value;

        setUser({
            ...user,
            [name]:value
        })
    }
    const handleForm =async (e) => {
        e.preventDefault();
      //  console.log(user)
        await axios('http://localhost:5000/api/auth/register',{
                method: 'POST',
                data : JSON.stringify(user),
                headers: {
                    'Content-Type': 'application/json'
                }
        }).then((response)=>{
           if(response.status === 200){
            const res_data = response.data; 
            storeTokenInLS(res_data.token);
            // localStorage.setItem("token",res_data.token);
            setUser({username:"",password:"",phone:"",email:""})
            navigate("/");
           }
        }).catch((error)=>{
           // console.log(error)
        })
    }
    return(<>
        <section>
            <main>
                <div className="registration-form">
                   <div>
                     <h3>Registration Form</h3>
                    <form onSubmit={handleForm}>
                        <div className="register-input">
                            <label>Username : </label>
                            <input type="text"
                                   name="username"
                                   value={user.username}
                                   onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                            <label>Email : </label>
                            <input type="email"
                                   name="email"
                                   value={user.email}
                                   onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                            <label>Phone : </label>
                            <input type="phone"
                                    name="phone"
                                    value={user.phone}
                                    onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                             <label>Password : </label>
                             <input type="password"
                                    name="password"
                                    value={user.password}
                                    onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                             <input type="submit" value="Submit"></input>
                        </div>
                    </form>
                   </div>
                </div>
            </main>
        </section>
    </>)
}