import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import LoginForm from "../components/LoginForm";

export default function Login() {
  return (
    <>
      <LoginForm />
    </>
  );
}