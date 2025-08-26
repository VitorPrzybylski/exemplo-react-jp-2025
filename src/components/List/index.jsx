import './style.css'
function List({ titulo,exibirPrimeiraLista }) {
    return (
        <section>
            <h2>
            {titulo}
            </h2>
            <div class="container">
                {exibirPrimeiraLista ?<>exibirPrimeiraLista/</>:null}
            </div>
            <h3>não ordenada:</h3>
            <ul>
                <li>Item 1 </li>
                <li>Item 2 </li>
                <li>Item 3 </li>
            </ul>
            <h3>ordenada:</h3>
            <ol>
                <li>Primeiro </li>
                <li>Segundo </li>
                <li>Terceiro</li>
            </ol>

        </section>
    )
}
export default List;