import { Input } from "../components/input"
import { Button } from "../components/button"

export function SignIn() {
  return (
    <form className="w-full flex flex-col gap-4"> 
      <Input required legend="E-mail" type="email" placeholder="digite seu email:"/>
      <Input required legend="Senha" type="password" placeholder="digite sua senha:"/>
      <Button type="submit">Entrar</Button>
    </form>
  )
}