import { createRoot } from 'react-dom/client'
import '/Users/ryan/first-flask-project/src/index.css'
import Header from './components/Header'
import Body from './components/Body'
createRoot(document.getElementById('root')!).render(
  <>
  <Header/>
  <Body/>
  </>
  
)
