import {BrowserRouter, Link, Outlet, Route, Routes, useLocation} from 'react-router-dom';
import Index from './pages/Index';
import './App.css';
import {exerciseRoutes} from "./exercises/routes.tsx";
import {solutionRoutes} from "./solutions/routes.tsx";
import {colors} from "./colors.ts";

function ExerciseLayout() {
    const location = useLocation();
    const slug = location.pathname.replace(/^\/(exercise|solution)\//, '');
    const isExercise = location.pathname.startsWith('/exercise/');
    const isSolution = location.pathname.startsWith('/solution/');

    return (
        <div>
            <Link to="/" style={{padding: '0 2em'}}>← Back to Index</Link>
            <span style={{padding: '0 16px'}}>|</span>
            <Link to={`/exercise/${slug}`} style={{
                color: isExercise ? colors.primary : 'inherit',
                fontWeight: isExercise ? 'bold' : 'normal',
                backgroundColor: isExercise ? colors.background : 'transparent',
                padding: '0 2em',
                borderRadius: '4px'
            }}>Exercise</Link>
            <span style={{padding: '0 16px'}}>|</span>
            <Link to={`/solution/${slug}`} style={{
                color: isSolution ? colors.success : 'inherit',
                fontWeight: isSolution ? 'bold' : 'normal',
                backgroundColor: isSolution ? colors.background : 'transparent',
                padding: '0 2em',
                borderRadius: '4px'
            }}>Solution</Link>
            <Outlet/>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index/>}/>
                <Route element={<ExerciseLayout/>}>
                    {exerciseRoutes()}
                </Route>
                <Route element={<ExerciseLayout/>}>
                    {solutionRoutes()}
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
