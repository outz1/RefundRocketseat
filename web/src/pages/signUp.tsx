import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";

export function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
    
    console.log({name, email, password, confirmPassword})
  }

  return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
      <Input
        required
        legend="Nome"
        type="text"
        placeholder="digite seu nome:"
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        required
        legend="E-mail"
        type="email"
        placeholder="digite seu email:"
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        required
        legend="Senha"
        type="password"
        placeholder="digite sua senha:"
        onChange={(e) => setPassword(e.target.value)}
      />
      <Input
        required
        legend="Confirme a senha"
        type="password"
        placeholder="confirme sua senha:"
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <Button type="submit">Entrar</Button>

      <a href="/" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Já tenho uma conta</a>
    </form>
  );
}
