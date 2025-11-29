import "./App.css";

export default function App() {
return (
  <div className="container">
  <header className="header">
    <h1>Meu Portfólio</h1>
  </header>


<section className="section">
  <h2>Sobre Mim:</h2>
   <p>Nome: Arthur Nunes de Souza Possato</p>
  <p>Escola: Colégio Raphael di Santo</p>
  <p>Info: Sou um aluno do 2° ano tecnico do Colegio Raphael di Santo, estou estudando programação dez do inicio do ano passada e aprendendo cvada vez mais a cada aula.</p>
</section>


<section className="section">

  <h2>Projetos:</h2>

  <div className="projetos">
  <div className="card">Clima 2C</div>
  <div className="card">Slider_2c</div>
  <div className="card">Jogos-2c</div>
  </div>
</section>


  <section className="section">
  <h2>Informações:</h2>
  <p>Email: 37721@raphaeldisanto.com.br </p>
  <p>Github: TUM-08</p>
  </section>
    </div>
  );
}