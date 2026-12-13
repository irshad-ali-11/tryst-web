import { useEffect, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { createSocketConnection } from "../utils/socket"
import { useSelector } from "react-redux"
import axios from "axios"
import { BASE_URL } from "../utils/constants"

const Chatting = ()=>
{
    const {chatWithId}  = useParams()
    const [message,setMessage] = useState([]);
    const user = useSelector(store=>store.user)
    const userId = user?._id;
    const [newMessage,setNewmessage] = useState("");
    const messageEndRef = useRef(null);
    const sendMessage = ()=>
    {
        
        const socket = createSocketConnection();
        socket.emit("sendMessage",
            (
                {
                    firstName:user.firstName,
                    userId,
                    chatWithId,
                    text:newMessage
                }
            ));
            setNewmessage("")

    }
    const navigate = useNavigate();
    const fetchMessage = async()=>
    {
       try {
            const res = await axios.get(`${BASE_URL}/chat/${chatWithId}`,
                {
                    withCredentials:true
                }
            )

           const message = res.data.chat.messages.map((msg)=>
            {
                return {
                    firstName:msg.senderId.firstName,
                    text:msg.text
                }
            })
            setMessage(message);

            console.log(message)
       } catch (error) {
        console.log(error)
       }
    }
    useEffect(()=>
    {
        messageEndRef?.current?.scrollIntoView({
            behavior:"smooth"
        })
    },[message])
    useEffect(()=>
    {
        fetchMessage();
    },[])
    useEffect(()=>
    {
        if(!userId)
            {
                navigate("/login");
            }
            
        const socket = createSocketConnection();
        socket.emit("joinChat",{firstName:user?.firstName,userId,chatWithId});
        socket.on("receivedMessage",({firstName,text})=>
        {
            console.log(firstName + "received message "+text);
            setMessage((prevMsg)=>[...prevMsg,{firstName ,text}]);
        })

        {/* cleanup fn */}
        return ()=>{
            socket.disconnect();
            console.log("disconnect socket connection")
        }

        
    },[userId,chatWithId]);
    
      
return !userId ? (
    <div className="flex min-h-[75vh] items-center justify-center p-4">
        <div className="card w-full max-w-sm bg-base-100 border border-base-300 shadow-xl">
            <div className="card-body items-center text-center">

                <div className="text-5xl mb-3">💬</div>

                <h2 className="card-title">
                    Login Required
                </h2>

                <p className="text-base-content/60 text-sm">
                    Please login to continue chatting.
                </p>

            </div>
        </div>
    </div>
) : (
    <main className="w-full flex justify-center sm:p-4 lg:p-6">

        {/* Main Chat Container */}
        <div className="card flex flex-col w-full max-w-4xl h-[85dvh] min-h-0 bg-base-100 sm:border sm:border-base-300 sm:shadow-xl rounded-none sm:rounded-3xl overflow-hidden">

            {/* Chat Header */}
            <header className="flex items-center justify-between shrink-0 px-4 py-4 sm:px-6 bg-base-100 border-b border-base-300">

                <div className="flex items-center gap-3">

                    {/* Chat Icon */}
                    <div className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-primary text-primary-content">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>

                    </div>

                    <div>
                        <h1 className="text-lg sm:text-xl font-bold">
                            Messages
                        </h1>

                        <p className="text-xs sm:text-sm text-base-content/50">
                            Keep the conversation going
                        </p>
                    </div>

                </div>

                <div className="badge badge-primary badge-outline hidden sm:inline-flex">
                    Tryst
                </div>

            </header>

            {/* Messages Container */}
            <section className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-base-200/50 px-3 py-4 sm:px-6 sm:py-6">

                <div className="divider text-xs text-base-content/40">
                    Conversation
                </div>

                {/* Empty Chat State */}
                {message.length === 0 && (
                    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-5">

                        <div className="w-24 h-24 flex items-center justify-center rounded-full bg-primary/10 text-5xl mb-5">
                            👋
                        </div>

                        <h2 className="text-xl font-bold">
                            Say Hello!
                        </h2>

                        <p className="text-sm text-base-content/50 max-w-xs mt-2 leading-relaxed">
                            Every great connection starts with
                            a conversation. Send your first
                            message.
                        </p>

                    </div>
                )}

                {/* Display Messages */}
                <div className="space-y-4">

                    {message.map((msg, index) => {

                        const isOwnMessage =
                            user?.firstName === msg?.firstName;

                        return (
                            <div
                                ref={messageEndRef}
                                key={index}
                                className={`chat ${
                                    isOwnMessage
                                        ? "chat-end"
                                        : "chat-start"
                                }`}
                            >

                                {/* Avatar */}
                                <div className="chat-image avatar">

                                    <div
                                        className={`w-8 sm:w-10 rounded-full ${
                                            isOwnMessage
                                                ? "bg-primary text-primary-content"
                                                : "bg-base-300 text-base-content"
                                        }`}
                                    >
                                        <span className="flex h-full w-full items-center justify-center font-semibold text-sm sm:text-base">
                                            {msg?.firstName
                                                ?.charAt(0)
                                                ?.toUpperCase() || "?"}
                                        </span>
                                    </div>

                                </div>

                                {/* Sender Name */}
                                <div className="chat-header mb-1 text-xs text-base-content/60 font-medium">

                                    {isOwnMessage
                                        ? "You"
                                        : msg?.firstName}

                                </div>

                                {/* Message Bubble */}
                                <div
                                    className={`chat-bubble max-w-[80%] sm:max-w-[70%] px-4 py-3 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere] ${
                                        isOwnMessage
                                            ? "chat-bubble-primary"
                                            : "bg-base-100 text-base-content border border-base-300"
                                    }`}
                                >
                                    {msg?.text}
                                </div>

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* Message Input Section */}
            <footer className="shrink-0 bg-base-100 border-t border-base-300 p-3 sm:p-5">

                <div className="flex items-center gap-2 sm:gap-3">

                    {/* Message Input */}
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) =>
                            setNewmessage(e.target.value)
                        }
                        placeholder="Write a message..."
                        aria-label="Message"
                        className="input input-bordered w-full min-w-0 flex-1 h-12 rounded-full bg-base-200 focus:input-primary text-base px-5"
                    />

                    {/* Send Button */}
                    <button
                        onClick={sendMessage}
                        type="button"
                        aria-label="Send message"
                        className="btn btn-primary h-12 min-h-12 rounded-full px-4 sm:px-6 shrink-0 shadow-md transition-all duration-200 active:scale-95"
                    >

                        <span className="hidden sm:inline">
                            Send
                        </span>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="m22 2-7 20-4-9-9-4Z" />
                            <path d="M22 2 11 13" />
                        </svg>

                    </button>

                </div>

            </footer>

        </div>

    </main>
);

}

export default Chatting