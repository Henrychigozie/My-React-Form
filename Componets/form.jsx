import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

function Form() {
  const [newUser, setNewUser] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault(); 

  if (!email.includes("@")) {
  toast.error("Please enter a valid email");
  return;
}
  if (name.trim().length === 0) {
      toast.error("Name is required");
      return;
    }
if (password.trim().length ==0) {
  toast.error("Password is required");
  return;
}
if (password.trim().length <8) {
  toast.error("Password must be at least 8 characters long");
  return;
}


    toast.success(newUser ? "Account created!" : "Logged in!");
  };

  return (
    <form onSubmit={handleSubmit} className="formWrapper">
      <h1>{newUser ? "Sign Up" : "Login"}</h1>

      <div>
      

        <input
          type="email"
           
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {newUser && (
  <input
    type="text"
   
    placeholder="Enter Username"
    onChange={(e) => setName(e.target.value)}
  />
)}


        <input
  type="password"
  placeholder="Enter Password"
    
  onChange={(e) => setPassword(e.target.value)}
/>

        <button type="submit">Submit</button>

        <p>
          {newUser ? "Already have an account?" : "Don't have an account?"}
          <span
            style={{
              color: newUser ? "red" : "dodgerblue",
              cursor: "pointer",
            }}
            onClick={() => setNewUser(!newUser)}
          >
            {newUser ? " Login" : " Sign Up"}
          </span>
        </p>
      </div>

      <Toaster />
    </form>
  );
}

export { Form };
