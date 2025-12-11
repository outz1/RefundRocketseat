import { useState } from "react";
import { Input } from "../components/input";
import { Button } from "../components/button";

export function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setisLoading] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()  
    console.log({email, password})
  }

  return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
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
      <Button type="submit">Entrar</Button>
    </form>
  );
}
