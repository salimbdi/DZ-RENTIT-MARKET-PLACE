import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter as Router } from "react-router-dom"
import { GoogleOAuthProvider } from '@react-oauth/google'
import { AuthProvider } from "./contexts/AuthContext"
import "./index.css"
import App from "./App.jsx"

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '651968309792-877v29lhlfgcbn4o17j016h76f99i1je.apps.googleusercontent.com'

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <AuthProvider>
          <App />
        </AuthProvider>
      </Router>
    </GoogleOAuthProvider>
  </StrictMode>,
)