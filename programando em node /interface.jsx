import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/login", {
        email,
        password: senha,
      });
      alert(res.data.message);
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      alert(err.response?.data?.error || "Erro no login");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-green-900 text-white p-6 rounded-t-2xl w-80">
        <h1 className="text-lg font-bold">Sistema de Irrigação Automática</h1>
        <p className="text-sm">via Controle por IA</p>
      </div>

      <div className="bg-white shadow-lg rounded-b-2xl p-6 w-80 -mt-2">
        <input
          type="email"
          placeholder="E-mail"
          className="w-full p-2 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="relative mb-3">
          <input
            type={mostrarSenha ? "text" : "password"}
            placeholder="Senha"
            className="w-full p-2 border rounded"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <span
            className="absolute right-2 top-2 cursor-pointer"
            onClick={() => setMostrarSenha(!mostrarSenha)}
          >
            👁️
          </span>
        </div>

        <button className="text-sm text-gray-500 mb-3">Esqueci minha senha</button>

        <button
          onClick={handleLogin}
          className="w-full bg-green-800 text-white py-2 rounded mb-3"
        >
          Entrar
        </button>

        <a href="/register" className="w-full text-green-800 font-bold block text-center">
          Cadastrar-se
        </a>
      </div>
    </div>
  );
}