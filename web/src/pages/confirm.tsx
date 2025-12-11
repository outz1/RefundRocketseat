import { Navigate, useLocation } from "react-router"
import okSvg from "../assets/ok.svg"

export function Confirm() {
  const location = useLocation();

  if (!location.state?.fromSubmit) {
    return <Navigate to="/" />
  }
  return (
    <div className="bg-gray-500  rounded-xl flex flex-col items-center justify-center p-10 gap-6 ml-40 mr-40 ">
      <h1 className="text-2xl font-bold text-center text-green-100">Solicitação enviada!</h1>
      <img src={okSvg} alt="Ícone de confirmação" />

      <p className="text-md text-gray-200 text-center">Agora é apenas aguardar a aprovação do seu reembolso. O setor financeiro irá entrar em contato em breve!</p>

      <a href="/" className="w-lg p-6 mt-4 text-center bg-green-100 rounded-xl text-white hover:bg-green-300 transition ease-linear ">Nova solicitação</a>
    </div>
  )
}