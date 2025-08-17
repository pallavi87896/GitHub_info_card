export function Box(props){
    return(
        <div style={{display:"flex",
    alignItems:"center",
    justifyContent:"center",
    flexDirection:"column",
    height:"100vh",
    width:"100vw",
    backgroundColor: "#100e36ff"
}}>
<div style={{backgroundColor:"#07162dff",
        borderRadius:"12px",
        boxShadow: "10px 10px 16px rgba(93, 98, 234, 0.3)",
        color:"#c9d1d9",
        padding:"20px",
        margin:"10px",
        display:"flex",
        justifyContent:"center",
        flexDirection:"column",
        // alignItems:"flex-start",
        // textAlign:"left",
        gap:"15px",
        width:"420px",
        height:"420px",
        transition: "transform 0.2s ease, box-shadow 0.2s ease"

    }} >
        <div style={{display:"flex",
            justifyContent:"center",
            alignItems:"center",
            marginTop:"10px"
        }}>
    <img src={props.avatar_url} alt={props.name ||"github user avatar"} style={{
        width:"120px", height:"120px",borderRadius:"50%",marginTop:"10px",
    border:"3px solid #2b149dff",
        marginBottom:"-10px"
    }}></img>
    </div>
    <div style={{display:"flex",
            justifyContent:"center",
            alignItems:"center",
            fontSize:"22px",
            fontFamily:"'Poppins',sans-serif",
            fontWeight:"60",
            color:"#f0f6fc",
            marginBottom:"-30px"
        }}>
    <h2 >{props.name}</h2>
    </div>
    <div style={{fontSize:"16px", fontFamily:"'Roboto',sans-serif", color:"#87929fff",textAlign:"center",
        
    }}>
        <p>Id: {props.id}</p>
    <p>Repos: {props.public_repos}</p>
    <p>Followers: {props.followers}</p>
    <p>Following: {props.following}</p>
    
    
    </div>
    </div>
    {props.children}

</div>
    )
}