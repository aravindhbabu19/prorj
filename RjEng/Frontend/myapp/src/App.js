
import './App.css';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navigation from './Components/Navigation';
import Home from './Pages/Home';
import Footer from './Components/Footer';


function App() {
  return (
    <div>
      <Router> 
      <Navigation />
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>
      <Footer />
    </Router> 
    </div>
  );
}

export default App;
