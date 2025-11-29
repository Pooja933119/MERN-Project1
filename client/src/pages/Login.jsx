import { useState } from "react"
import axios from "axios";
import {useNavigate} from "react-router-dom";
import {useAuth} from '../store/auth';

export const Login = () =>{
   const navigate = useNavigate();
   const {storeTokenInLS} = useAuth();
    const [user,setUser] = useState({
        email:"",
        password:""
    });
    const handleInput = (e) =>{
        let name = e.target.name;
        let value = e.target.value;

        setUser({
            ...user,
            [name]:value
        })
    }
    const handleSubmit =async (e) =>{
        e.preventDefault();
       // console.log(user)
        await axios('http://localhost:5000/api/auth/login',{
            method:"POST",
            data:JSON.stringify(user),
            headers:{
                "Content-Type":"application/json"
            }
        }).then((response)=>{
            if(response.status === 200){
                const res_data = response.data; 
                // localStorage.setItem("token",res_data.token);
               //useContext
                alert("Login Success");
                storeTokenInLS(res_data.token);
                setUser({email:"",password:""})
                navigate('/')
            }
        }).catch(error=>{
           // console.log(error)
        })
    }
    return(<>
        <section>
        <main>
        <div className="registration-form">
            <div>
                 <h3>Login Form</h3><br></br>
                 <form onSubmit={handleSubmit}>
                    <div className="register-input">
                        <label>Email : </label>
                        <input type="email" 
                            name="email"
                            value={user.email}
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