import { createRoot } from 'react-dom/client';
import App from './src/App';
import './src/main.scss';

// Context
import { AuthProvider } from './src/context/Auth/AuthContext';

/* Imports */
const root = createRoot(document.getElementById('app'));

root.render(
    <AuthProvider>
        <App />
    </AuthProvider>
);
