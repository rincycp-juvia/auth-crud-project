import React,{useEffect,useState} from "react";
import axios from "axios";

function Dashboard(){

  const [tasks,setTasks] = useState([]);

  useEffect(()=>{

    const token = localStorage.getItem("token");

    if(!token){
      return; // stop if user not logged in
    }

    axios.get(
      "http://127.0.0.1:8000/api/tasks/",
      {
        headers:{
          Authorization:`Bearer ${token}`
        }
      }
    )
    .then(res=>{
      setTasks(res.data);
    })
    .catch(err=>{
      console.log(err);
    });

  },[]);

  return(

    <div>

      <h2>Tasks</h2>

      {tasks.map(task=>(
        <div key={task.id}>
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}

    </div>

  );
}

export default Dashboard;