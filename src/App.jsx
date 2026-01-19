import Header from './components/Header';
import { Outlet, useNavigation } from 'react-router';
import Footer from './components/Footer';
import './App.css'
import Loading from './components/Loading';

function App() {
  const navigation = useNavigation();


  return (
    <div>
      <Header />
      {navigation.state === 'loading' && <Loading/>}
      <Outlet />
      <Footer />
    </div>
  )
}

export default App
