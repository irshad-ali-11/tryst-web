
import { BrowserRouter,Routes,Route } from "react-router";
import Navbar from "./components/Navbar";
import Body from "./components/Body"
import "./index.css"
import Login from "./components/Login";
import { Provider } from "react-redux";
import store from "./redux/store";
import Feed from "./components/Feed";
import Profile from "./components/Profile";
import Connections from "./components/Connections";
import Request from "./components/Request";
import Signup from "./components/Signup";
import HomePage from "./components/HomePage";
import Chatting from "./components/Chatting"


function App()
{
  return (
    <Provider store={store}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body/>}>
          <Route path="/" element={<HomePage/>}/>
            <Route path="/feed" element={<Feed/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/profile" element={<Profile/>}/>
            <Route path="/connections" element={<Connections/>}/>
            <Route path="/requests" element={<Request/>}/>
            <Route path="/chatting/:chatWithId" element={<Chatting/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
      
  )
}

export default App;