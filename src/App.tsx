import Wheel from './components/Wheel/Wheel';
import SpinButton from './components/SpinButton/SpinButton';
import CoinCounter from './components/CoinCounter/CoinCounter';
import PrizeHistory from './components/PrizeHistory/PrizeHistory';
import JackpotOverlay from './components/Jackpot/JackpotOverlay';
import './App.scss';

const App = () => (
  <main className="app">
    <h1 className="app__title">Fortune Wheel</h1>
    <CoinCounter />
    <Wheel />
    <SpinButton />
    <PrizeHistory />
    <JackpotOverlay />
  </main>
);

export default App;
