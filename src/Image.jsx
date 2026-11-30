import { Component } from 'react'

// Componente a CLASSE: estende Component di React
class Image extends Component {
  // render() restituisce il JSX da mostrare
  render() {
    return (
      <div>
        {/* le props nelle classi si leggono con this.props */}
        <img src={this.props.immagine} alt={this.props.descrizione} />
        <p>{this.props.descrizione}</p>
      </div>
    )
  }
}

export default Image
