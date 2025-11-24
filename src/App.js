import './App.css';
import Compteur from './Compteur';
import Couleur from './Couleur';
import Formulaire from './Formulaire';
import Todolist from './Todolist';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Compteur />
        <Couleur />
        <Formulaire />
        <Todolist />
      </header>
    </div>
  );
}

export default App;