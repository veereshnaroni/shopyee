import { createContext, useState } from "react";
import { GoogleLogin } from "react-google-login";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (response) => {
    setUser(response.profileObj);
    console.log("Google Login Success:", response.profileObj);
  };

  const handleLoginFailure = (response) => {
    console.error("Google Login Failed:", response);
  };

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
      {!user && (
        <div style={{ position: "fixed", top: "20px", right: "20px" }}>
          <GoogleLogin
            clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}
            buttonText="Login with Google"
            onSuccess={handleLoginSuccess}
            onFailure={handleLoginFailure}
            cookiePolicy={"single_host_origin"}
          />
        </div>
      )}
    </AuthContext.Provider>
  );
};