import { useAuth } from "../store/auth"

export const Service = () =>{
    const {service} = useAuth();
    
    
    return(<>
        <h1>Services</h1>
        {service?.map((curEl,index)=>{
            const { title,body } = curEl;
           
            return(<>
                 <div className="card" key={index}>
                     <h2>Title: {title}</h2>
                     <h2>Body : {body}</h2>
                 </div>
            </>)
        })}
    </>)
}
