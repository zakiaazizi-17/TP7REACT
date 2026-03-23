import FormulaireAccueil from './JSXDemo';         // votre composant principal
import ActionButton from './Button';               // le bouton
import DataFetcher from './DataLoader';            // le chargeur de données
import CounterWidget from './Counter';             // le compteur
import WelcomeMessage from './Greeting';           // le message de bienvenue

function App() {
  return (
    <div>
      <h1>TP7 REACT</h1>

      {/* Bouton */}
      <ActionButton text="Cliquez" onPress={() => alert('Cliqué !')} />

      {/* Formulaire avec input */}
      <FormulaireAccueil />

      {/* Message de bienvenue personnalisé */}
      <WelcomeMessage username="zakia" />

      {/* Compteur */}
      <CounterWidget />

      {/* Liste dynamique */}
      <DataFetcher>
        {(data) => (
          <ul>
            {data.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </DataFetcher>
    </div>
  );
}
export default App;