import axios from "axios"
import { useEffect, useState } from "react";
const Chat = ()=>{
    const [result,setResult] = useState({});
    const make_post_call = async ()=>{
        //const {data} = await axios.post("http://careerit.ac.in/chat",{"message":"Python"})
        //const {data} = await axios.post("http://localhost:8000/chat",{"message":"Python"})
        setResult(data);
    }
               
    useEffect(()=>{
        make_post_call();
    },[])
    return(
        <>
            <p>{JSON.stringify(result)}</p>

            {/* <button onClick={()=>path}>
                Test
            </button> */}
        </>
    )
}
export default Chat;



