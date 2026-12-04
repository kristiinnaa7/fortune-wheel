import Wheel from './components/Wheel/Wheel';
import SpinButton from './components/SpinButton/SpinButton';
import ResetButton from './components/ResetButton/ResetButton';
import CoinCounter from './components/CoinCounter/CoinCounter';
import PrizeHistory from './components/PrizeHistory/PrizeHistory';
import JackpotOverlay from './components/Jackpot/JackpotOverlay';
import banner from './assets/banner.png';
import './App.scss';

const App = () => (
  <main className="app">
    <div className="app__main">
      <img className="app__banner" src={banner} alt="Fortune Wheel" />
      <CoinCounter />
      <div className="app__wheel-area">
        <Wheel />
        <div className="app__side">
          <PrizeHistory />
        </div>
      </div>
      <div className="app__controls">
        <SpinButton />
        <ResetButton />
      </div>
    </div>
    <JackpotOverlay />
  </main>
);

export default App;
