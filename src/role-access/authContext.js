import { createContext } from "react"

const authContext = createContext({
  authcertifying: true,
  authenticated: false,
  // permissions: [],
  user: {},
  _handleLogin: () => { },
  _handleLoginLine: () => { },
  _handleLogout: () => { },
  _initiateAuthentication: () => { },
  _handleRegister: () => { }

})

export const AuthProvider = authContext.Provider
export const AuthConsumer = authContext.Consumer
export default authContext;