
import  { useEffect,useState } from "react";
import { Box } from './components/box';
function App(){
  //const[input,setInput]=useState("");
  const[username,setUsername]=useState("");
  const[input,setInput]=useState("")
  const [user,setUser]=useState();
useEffect(()=>{
  if(!username)
    return;
  fetch(`https://api.github.com/users/${username}`)
  .then(async function(res){
    const json=await res.json();
    setUser(json);
  })
},[username])
function handleChange(e){
  setInput(e.target.value);
}
if(username==""){
      return(
        <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        gap: "10px",
        backgroundImage:`url("https://images.unsplash.com/photo-1599621343632-1d820183b154?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")`,
        backgroundSize:"cover",
        backgroundPosition:"center",
        backgroundRepeat:"repeat"
        
      }}>
        <img src="https://cdn.pixabay.com/photo/2017/08/05/11/24/logo-2582757_1280.png" alt="overlay" style={{position:"absolute",
          top:"50%",
          left:"50%",
          transform:"translate(-50%,50%)",
          width:"150px",
          opacity:0.9
        }}></img>
        <div style={{backgroundColor:"rgba(255, 255, 255, 0.7)",
          padding:"20px",
          borderRadius:"12px"
        }}>
        
<input value={input} placeholder="enter your git username" type="text" onChange={handleChange} style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "250px",
            fontSize: "16px"
          }}></input>

<button style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#4CAF50",
            color: "white",
            fontSize: "16px",
            cursor: "pointer"
          }} onClick={()=>{setUsername(input)}}>Fetch</button>
</div>
</div>
)
}
return(
  <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: "20px",
      padding: "20px"
    }}>
    {user && (
      <Box {...user}>
    <button onClick={()=>{
      setUsername("");
      setUser(null);
      setInput("");
    }} style={{
          padding: "8px 16px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#074694ff",
          color: "white",
          fontSize: "14px",
          cursor: "pointer",
          marginTop:"20px"
        }}>Change Username</button>
        </Box>
      )
      }
  </div>
);
}
//this is a react trick wherein if user has some value (the fetched github object)it renders.
//basically its a conditional render.
export default App;
