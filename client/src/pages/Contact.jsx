import { useState } from "react"
import { useAuth } from "../store/auth";
import axios from "axios";
export const Contact= () =>{
    const {user} = useAuth();
    const [userData,setUserData] = useState(true);
    const [contact,setContact] = useState({
        username:"",
        email:"",
        message:""
    });
    
    if(userData && user){
       setContact({
         username: user.username,
         email:user.email,
         message:"" 
       });
       setUserData(false);
    }
    const handleInput = (e) =>{
        let name = e.target.name;
        let value = e.target.value;

        setContact({
            ...contact,
            [name]:value
        })
    }

    const handleForm =async (e) =>{
        e.preventDefault();
       // console.log(contact);
        await axios("http://localhost:5000/api/form/contact",{
                method:"POST",
                data:JSON.stringify(contact),
                headers:{
                   'Content-Type':'application/json'
                }
              })
              .then(response=>{
               // console.log(response);
              }).catch(error=>{
               // console.log(error)
              })
    }
    return(<>
        <section>
            <main>
                <div className="registration-form">
                   <div>
                     <h3>Contact Form</h3>
                    <form onSubmit={handleForm}>
                        <div className="register-input">
                            <label>Username : </label>
                            <input type="text"
                                   name="username"
                                   value={contact.username}
                                   onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                            <label>Email : </label>
                            <input type="email"
                                   name="email"
                                   value={contact.email}
                                   onChange={handleInput}></input>
                        </div>
                        <div className="register-input">
                             <label>Message : </label>
                             <textarea
                                    cols="30"
                                    rows="5"
                                    name="message"
                                    value={contact.message}
                                    onChange={handleInput}></textarea>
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