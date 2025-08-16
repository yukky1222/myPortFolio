import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* RouterコンポーネントでAppを囲みます */}
    <Router basename="/myPortFolio">
      <App />
    </Router>
  </React.StrictMode>
);
