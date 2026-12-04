import Button from './Button.jsx'
import Image from './Image.jsx'
import './App.css'
import { Container, Row, Col } from 'react-bootstrap'
import Counter from './Counter.jsx'
function App() {
  const utente = "Paolo"
  const prodotti = [
    { id: 1, nome: "pippo", prezzo: 10 },
    { id: 2, nome: "pluto", prezzo: 15 },
    { id: 3, nome: "paperino", prezzo: 20 },
  ]
  return (
    <>
      <h1 className="titleHero">{utente ? "Ciao " + utente : "Ciao ospite"}</h1>
      {/* mostro solo se c'è l'utente */}
      <Container>
        <Row>
          {prodotti.map(prodotto => (
            <Col md={4} key={prodotto.id}> {prodotto.nome}, {prodotto.prezzo}
            </Col>
          ))}
        </Row>
      </Container>
      <Counter />
      {utente && <p style={{ color: "green", fontSize: "1.5rem" }}>Sei collegato</p>}
      <Button testo="Paolo" />
      <Button testo="Milan" />
      <Image immagine="https://picsum.photos/300/200" descrizione="pino stellato" />
    </>
  )
}

export default App