
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom' //add the import

createRoot(document.getElementById('root')).render(
  <BrowserRouter>  {/**changing strictmode  to browserroute tag  */}
    <App />
  </BrowserRouter>,
)
