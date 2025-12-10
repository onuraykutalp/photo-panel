import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);

  const navigate = useNavigate(); // <-- EKLEDİK

  const handleLogin = async () => {
    const success = await login(username, password);

    if (success) {
      console.log("Giriş başarılı");
      navigate("/dashboard"); // <-- YÖNLENDİRME BURADA
    } else {
      console.log("Hatalı kullanıcı veya şifre");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-gray-800">Login</h1>
      <div className="p-4 max-w-sm mx-auto">
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-2"
        />
        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2 w-full"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
}
