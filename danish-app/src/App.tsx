import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MobileLayout } from './layout/MobileLayout';
import { Home } from './pages/Home';
import { Learn } from './pages/Learn';
import { StodTrainer } from './pages/StodTrainer';
import { ImmersiveAudio } from './pages/ImmersiveAudio';
import { MicCheck } from './pages/MicCheck';
import { Profile } from './pages/Profile';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MobileLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/learn" element={<Learn />} />
                    <Route path="/learn/stod" element={<StodTrainer />} />
                    <Route path="/learn/audio" element={<ImmersiveAudio />} />
                    <Route path="/learn/mic" element={<MicCheck />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
