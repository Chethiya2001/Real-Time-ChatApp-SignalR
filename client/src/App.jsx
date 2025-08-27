import { useState } from "react"
import WaitingRoom from "./components/WaitingRoom"
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr"


function App() {
  const [connection,setConnection]= useState()

  const joinToChatRoom = async(userName,chatRoom)=>{
    console.log(userName,chatRoom);
    try {
      const con = new HubConnectionBuilder()
      .withUrl(" http://localhost:5281/chat")
      .configureLogging(LogLevel.Information).build();

      con.on("receivedMessage", (user, message) => {
      console.log(`msg: ${message}`);
    });


      await con.start();
      await con.invoke("JoinToGroup",{userName,chatRoom});

      setConnection(con);

      
    } catch (error) {
      console.log(error);
    }
  }

  return (
     <main >
    
        <h1>Chat App</h1>

        <WaitingRoom joinChatRoom={joinToChatRoom}/>
    
    </main>
  )
}

export default App
