// import SosButton  from "./components/SosButton"
import { useState } from 'react';
import { Header } from './Components/Header';
import Journeyguide from './pages/Journeyguide';
import QuickGuide from './pages/QuickGuide';

export default function App() {
  const [showQuickGuide, setShowQuickGuide] = useState(false);
  return (
    <div >
     
        {showQuickGuide ? (
            <QuickGuide
                onBack={() => setShowQuickGuide(false)}
            />
        ) : (
            <div>
                {/* Your existing navbar and page content */}
            </div>
        )};
      <Header />
     <Journeyguide/>
     
      </div>
  )
}
