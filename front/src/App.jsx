import { Routes, Route } from "react-router-dom"
import Layout from "./Components/Layout.jsx"
import Landing from "./pages/Landing"
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import VerifyEmail from "./pages/VerifyEmail"
import ConversationsList from "./pages/ConversationsList"
import RentalChat from "./pages/RentalChat"
import "./App.css"

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/conversations" element={<ConversationsList />} />
        <Route path="/chat/:conversationId" element={<RentalChat />} />
      </Routes>
    </Layout>
  )
}

export default App