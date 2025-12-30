import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'; // Make sure this line exists
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <StrictMode>
    <App />
  </StrictMode>
  </BrowserRouter>

  // <BrowserRouter>
  //   <App />
  // </BrowserRouter>

  
)
