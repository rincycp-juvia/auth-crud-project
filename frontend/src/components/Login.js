import React,{useState} from "react";
import axios from "axios";

function Login(){

  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");

  const login = async () => {

    try{

      const res = await axios.post(
        "http://127.0.0.1:8000/login/",
        {
          username:username,
          password:password
        }
      );

      localStorage.setItem("token",res.data.access);

      alert("Login Success");

      window.location.reload();

    }
    catch(error){
      console.log(error);
    }

  };

  return(

    <div>

      <h2>Login</h2>

      <input
      placeholder="Username"
      onChange={(e)=>setUsername(e.target.value)}
      />

      <br/>

      <input
      type="password"
      placeholder="Password"
      onChange={(e)=>setPassword(e.target.value)}
      />

      <br/>

      <button onClick={login}>
        Login
      </button>

    </div>

  );

}

export default Login;