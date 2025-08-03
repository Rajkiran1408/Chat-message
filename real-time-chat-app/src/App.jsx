import { useRef, useState } from 'react'
import io, { Socket } from "socket.io-client"

import './index.css'

function App() {
  const [joined, setJoined] = useState(false)
  const [username,setUsername]=useState("")
  const socketRef = useRef(null)
  const [users,setUsers]=useState([]);
  const [messages,setMessages]=useState([]);
  const [message,setMessage]=useState("");
  const [shacke,setShacke]=useState("")

  const joinChat =()=>{
    if(username.trim()){
     
      
      socketRef.current = io("http://localhost:5000"); 
      socketRef.current.emit('join',username)
      socketRef.current.on("users",handleUserUpdate)
      socketRef.current.on("message",handleNewMeassage)
      socketRef.current.on("usernameError", handleInvalidUser);
      setJoined(true)
    }
  }

  const handleUserUpdate =(userList)=>{
    setUsers(userList)
  };

  const handleInvalidUser = (message) => {
    alert(message);
    socketRef.current.disconnect();
    socketRef.current = null;
    setUsername("")
    setJoined(false)
    setMessage("");
    setMessages([])
  };


  const handleNewMeassage=(message)=>{
    setMessages((prevMessages)=>[message,...prevMessages])
  };

  const sendMessage = () => {
    if (message === "") {
      setShacke(true);
      setTimeout(() => setShacke(false), 300);
    } else {
      socketRef.current.emit("sendMessage", { username, message });
      setMessage("");
    }
  };


  const logout=()=>{
    if(socketRef.current){
      socketRef.current.disconnect();
      socketRef.current=null;
    }
    setUsername("")
    setJoined(false)
    setMessage("");
    setMessages([])

  }

  const handleKeyDownForJionChat=(e)=>{
    if(e.key==="Enter"){
      joinChat();
    }
  }
  
  const handleKeyDownForSendMessage=(e)=>{
    if(e.key==="Enter"){
      sendMessage()
    }
  }


  return <div className='chat-container'>
    {!joined ?(
      <div className='chat-header'>
        <h2>Enter your name</h2>
        <div className='username-input'>
          <input type="text" placeholder='username...' value={username} onChange={(e)=>setUsername(e.target.value)} onKeyDown={handleKeyDownForJionChat} />
          <button onClick={joinChat}>Join Chat</button>
        </div>
      </div>
    ):(
       <>
          <div className="chat-header joined">
            <div>Profile, {username}!</div>
            <button onClick={logout}>Leave Chat</button>
          </div>

          <div className="users">
            <strong>Online:</strong> {users.join(", ")}
          </div>

          <div className="message-list">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.username === username ? "me " : ""}${
                  // msg.message.includes("joined the chat.") ||
                  // msg.message.includes("has left the chat.")
                  msg.username==="System"
                    ? "system"
                    : ""
                } ${msg.username===username?"":msg.username==="System"?"":"otherperson"}`}
              >
                <strong className='otheruser'>{(msg.username === username) ? " ": msg.username==="System"?"":msg.username}</strong> {msg.message}
              </div>
            ))}
          </div>

          <div className={`chat-input ${shacke ? "shack" : ""}`}>
            <input
              type="text"
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDownForSendMessage}
            />
            <button onClick={sendMessage}>Send</button>
          </div>

        </>
    )}
  </div>
}

export default App
