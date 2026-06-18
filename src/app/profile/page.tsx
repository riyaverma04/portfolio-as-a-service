'use client'

import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

 const Profile =()=>{
    const router = useRouter();
    const logout = async()=>{
        console.log("logout called")
        try{
            const res = await axios.get('/api/users/logout');
            toast.success(res.data.message);
            router.push('/login')

        }catch(error: any){
            console.log("Error in logout: ", error);
            toast.error("Failed to logout");
        }
    }
    return(
        <>
        <div>hey</div>
        <button onClick={logout} className=" ">Logout</button>
       
     
        
        </>

    )


}



export default Profile;