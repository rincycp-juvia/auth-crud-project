import { useState } from "react";
import API from "../services/api";

function Register(){

const [username,setUsername]=useState("");
const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const handleRegister=()=>{

API.post("auth/register/",{
username,
email,
password
}).then(()=>{
alert("User registered");
});

};

return(

<div>

<h2>Register</h2>

<input placeholder="Username"
onChange={(e)=>setUsername(e.target.value)}/>

<input placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}/>

<input type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}/>

<button onClick={handleRegister}>Register</button>

</div>

);

}

export default Register;