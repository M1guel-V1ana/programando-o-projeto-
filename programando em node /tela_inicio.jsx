export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="flex flex-col items-center text-center w-80">
        
        {/* Ícone/Logo */}
        <div className="mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={1.5} 
            stroke="currentColor" 
            className="w-12 h-12 text-green-800">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V10M12 10C12 7 9 4 6 4C6 7 9 10 12 10ZM12 10c3 0 6-3 6-6 0 3-3 6-6 6Z" />
          </svg>
        </div>

        {/* Texto */}
        <h1 className="text-xl font-bold text-green-900">
          Sistema de Irrigação Automática
        </h1>
        <p className="text-sm text-green-800 mb-6">via Controle por IA</p>

        {/* Botão Entrar */}
        <button className="w-full bg-green-800 text-white py-2 rounded mb-3">
          Entrar
        </button>

        {/* Botão Cadastrar */}
        <button className="w-full text-green-800 font-semibold mb-3">
          Cadastrar-se
        </button>

        {/* Link Esqueci senha */}
        <button className="text-sm text-gray-500">Esqueci minha senha</button>
      </div>
    </div>
  );
}
