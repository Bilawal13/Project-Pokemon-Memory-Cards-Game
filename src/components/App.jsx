import CardsGenerator from './CardsGenerator'
import '../styles/App.css'
import logo from'../assets/612ce4761b9679000402af1c.png';

function App() {
  return (
    <>
    <div className='Header'>
      <img className='PokemonLogo' src={logo} />

      <h1>Welcome To The Impossible PokeMon Game! </h1>
      <p> Try To Score Over 999+ While Trying Not To Choose The Same Pokemons Again! </p>
      
    </div>
      <CardsGenerator />
    </>
  )
}

export default App
