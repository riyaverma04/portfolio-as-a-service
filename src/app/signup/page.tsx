"use client"
import { EyeIcon, EyeOff } from "lucide-react"
import { useState } from "react"
import axios from 'axios'
import { useRouter } from "next/navigation"

export default function Signup(){
  const router = useRouter();
    const [userDetails, setUserDetails]= useState({
        userName:"",
        email:"",
        password:""
    })
    const [togglePassword, setTogglePassword] = useState(false)

    

    const handleSignUP=async()=>{
        console.log(userDetails)
        try{
          const response = await axios.post("/api/users/signup", userDetails);
          console.log("Signup response: ", response.data)
         router.push("/login")

        }
        catch(error){
            console.log("Error in signup: ", error)
        }

        setUserDetails({
            userName:"",
            email:"",
            password:""
        })

    }
    return (
        <div className="flex items-center justify-center min-h-screen w-full">
            <div className="flex flex-col items-center justify-center min-h-screen  ">
            <h1 className="text-2xl font-bold">Signup </h1>
            <div className="flex flex-col gap-6 mt-6">
                <label className="$$input
                     $$validator flex  gap-3 items-center w-full border-1 rounded p-2 text-md " >
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="cyan"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </g>
  </svg>
  <input
    value={userDetails.userName}
    type="text"
    className="border-none outline-none bg-transparent w-full"
    required
    placeholder="Username"
    pattern="[A-Za-z][A-Za-z0-9\\-]*"
    minLength={3}
    maxLength={30}
    title="Only letters, numbers or dash"
    onChange={(e) => setUserDetails({...userDetails, userName: e.target.value})}
  />
</label>


<label className="$$input
     $$validator  flex  gap-3 items-center w-full border-1 rounded p-2 text-md ">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="cyan"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input
     value={userDetails.email}
     type="email" placeholder="mail@site.com" required  className="border-none outline-none bg-transparent w-full" onChange={(e) => setUserDetails({...userDetails, email: e.target.value})}/>
</label>
{/* <div className="$$validator-hint hidden">Enter valid email address</div> */}

<label className="$$input
     $$validator flex  gap-3 items-center w-full border-1 rounded p-2 text-md ">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="cyan"
    >
      <path
        d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"
      ></path>
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
    </g>
  </svg>
  <input
    
    type={togglePassword ? "text" : "password"}
        value={userDetails.password}
    className="border-none outline-none bg-transparent w-full"
    required
    placeholder="Password"
    minLength={8}
    pattern="(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
    onChange={(e) => setUserDetails({...userDetails, password: e.target.value})}
  />
  <div onClick={()=>setTogglePassword(!togglePassword)}>
    
    {togglePassword ? <EyeIcon  color="cyan" size={20}/>: <EyeOff  color="cyan" size={20}/>}
    

</div>
</label>
<p className="$$validator-hint hidden">
  Must be more than 8 characters, including
  <br />At least one number <br />At least one lowercase letter <br />At least one uppercase letter
</p>
            </div>

            <button className="$$btn $$primary mt-6 border-2 bg-cyan-500 border-cyan-500 rounded py-2 text-white px-6 flex items-center justify-center w-full" onClick={handleSignUP}>Signup</button>

            <div className="text-cyan-500 hover:underline cursor-pointer mt-4" onClick={()=>alert("Password reset link sent to your email")}>
              forgot password?
            </div>
            <div>
                <p> Already have an account? <span className="text-cyan-500 hover:underline cursor-pointer" onClick={()=>alert("Redirecting to login page")}>Login</span> </p>
            </div>
        </div>
        </div>
    )   
}