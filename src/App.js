

import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegistrationForm from "./RegisterForm";

export default function App() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div>
      {isLogin ? (
        <LoginForm onSwitch={() => setIsLogin(false)} />
      ) : (
        <RegistrationForm onSwitch={() => setIsLogin(true)} />
      )}
    </div>
  );
}