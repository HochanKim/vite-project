import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // 라우터 추가 (npm install react-router-dom)
import './style/App.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
)