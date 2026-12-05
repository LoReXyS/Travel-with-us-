import './App.css';
import Browse from './components/Browse/Browse.jsx';
import Connect from './components/Connect/Connect.jsx';
import Header from './components/Header/Header.jsx';
import Main from './components/Main/Main.jsx';
import Offers from './components/Offers/Offers.jsx';
import Program from './components/Program/Program.jsx';
import Footer from './components/Footer/Footer.jsx';
function App() {
  return (
    <>
      <div className="content">
        <Header />
        <Main />
      </div>
      <div className="container">
        <Offers />
        <Browse />
        <Connect />
        <Program />
      </div>
      <Footer />
    </>
  );
}

export default App;
