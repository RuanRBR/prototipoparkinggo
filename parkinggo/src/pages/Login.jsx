import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="login">
      <h1>ParkingGO!</h1>
      <form>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Senha" />
        <button>Entrar</button>
      </form>
      <p>
        Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
    </div>
  );
}
