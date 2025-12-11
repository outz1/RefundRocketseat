import LogoSvg from "../assets/logo.svg";
import LogoutSvg from "../assets/logout.svg";

export function Header() {
  return (
    <header className="w-full flex items-center justify-between px-28 py-16">
      <a href="/">
      <img src={LogoSvg} alt="Logo"/>
      </a>

      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-gray-200">
          Olá, Eduardo
        </span>
        <img
          className="cursor-pointer hover:opacity-75 transition ease-linear"
          src={LogoutSvg}
          alt="Ícone de sair"
        />
      </div>
    </header>
  );
}
