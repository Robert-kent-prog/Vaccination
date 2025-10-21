import React, { useState } from "react";
import Login from "./Login";
import SignUp from "./Signup";
import type { User } from "../../types";

// Define the SignUpData interface based on your SignUp component
interface SignUpData {
  name: string;
  email: string;
  password: string;
  role: User["role"];
  phone?: string;
  location?: string;
  children?: ChildData[];
  confirmPassword?: string;
}

interface ChildData {
  name: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other";
}

interface AuthPageProps {
  onLogin: (
    email: string,
    password: string,
    role: User["role"]
  ) => Promise<void>;
  onSignUp: (userData: SignUpData) => Promise<void>;
  isLoading: boolean;
}

const AuthPage: React.FC<AuthPageProps> = ({
  onLogin,
  onSignUp,
  isLoading,
}) => {
  const [isLogin, setIsLogin] = useState(true);

  // ✅ Make sure this function is defined
  const handleSwitchToSignup = () => {
    console.log("🔄 Switching to signup form");
    setIsLogin(false);
  };

  // ✅ Make sure this function is defined
  const handleSwitchToLogin = () => {
    console.log("🔄 Switching to login form");
    setIsLogin(true);
  };

  if (isLogin) {
    return (
      <Login
        onLogin={onLogin}
        isLoading={isLoading}
        onSwitchToSignup={handleSwitchToSignup} // ✅ Make sure this is passed
      />
    );
  }

  return (
    <SignUp
      onSignUp={onSignUp}
      isLoading={isLoading}
      onSwitchToLogin={handleSwitchToLogin} // ✅ Make sure this is passed
    />
  );
};

export default AuthPage;
