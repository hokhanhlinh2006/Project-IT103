import React, { useState } from "react";
import { useAppDispatch } from "../../store";
import { login } from "../../store/slices/authSlice";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    dispatch(login(email));
  };

  return (
    <div>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email"
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
