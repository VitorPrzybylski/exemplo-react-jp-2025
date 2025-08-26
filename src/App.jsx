import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import List from './components/List'
import Imagem from './components/Imagem'
import Form from './components/Form'
function App() {
  return (
    <>
      <Header/>
      <main>
      <List titulo="Batata" exibirPrimeiraLista={true}/>
      <List titulo="Aipim"/>
      <Form/>
      <Imagem/>
      </main>

      <Footer/>

    </>
  )
}

export default App
