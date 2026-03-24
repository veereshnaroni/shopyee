import React, { useContext } from "react";
import { GoogleLogin } from "react-google-login";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

const clientId = "YOUR_GOOGLE_CLIENT_ID"; // Replace with your actual ID

const Login = () => {
  const { user } = useContext(AuthContext);

  const onSuccess = (res) => {
    console.log("Login Success:", res.profileObj);
    // You can set user state here
  };

  const onFailure = (res) => {
    console.log("Login Failed:", res);
  };

  return (
    <>
      <Navbar />

      <div style={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        padding: "20px"
      }}>
        <div style={{
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
          border: "1px solid #ddd"
        }}>
          <h2 style={{ marginBottom: "20px", color: "#2874f0" }}>Login to Flipkart Clone</h2>

          {user ? (
            <div>
              <p style={{ color: "#333", marginBottom: "20px" }}>Hello, {user.name}</p>
            </div>
          ) : (
            <>
              <p style={{ marginBottom: "20px", color: "#555" }}>Sign in with Google to continue</p>
              <GoogleLogin
                clientId={clientId}
                buttonText="Login with Google"
                onSuccess={onSuccess}
                onFailure={onFailure}
                cookiePolicy={"single_host_origin"}
                style={{
                  width: "100%",
                  padding: "10px 0",
                  borderRadius: "5px",
                  border: "1px solid #ddd",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  cursor: "pointer"
                }}
              />
            </>
          )}

          <div style={{
            marginTop: "30px",
            fontSize: "14px",
            color: "#888"
          }}>
            By signing in, you agree to Flipkart Clone's Terms & Conditions.
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;