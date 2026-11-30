import Button from './Button.jsx'
import Image from './Image.jsx'
import './App.css'
function App() {
  return (
    <div>
      <h1>La mia prima React app</h1>
      <Button testo="Paolo" />
      <Button testo="Milan" />
      <Image immagine="https://picsum.photos/300/200" descrizione="cielo stellato"/>
    </div>
  )
}

export default App