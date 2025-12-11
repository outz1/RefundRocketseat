export function NotFound() {
  return (
    <div className="w-screen h-screen flex justify-center items-center flex-col">
      <h1 className="text-gray-100 font-semibold text-2xl mb-10">Ops! Essa página não existe</h1>
      <a  href="/" className="text-xl font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Voltar para o início</a>
    </div>
  )
}