import './style.css'
function Imagem() {
    return (
        <section>
            <h2> Imagens e Videos</h2>
            <h3>Imagem</h3>
            <img width="560" height="315" src="https://itpetblog.com.br/wp-content/uploads/2019/07/caes-na-praia.jpg" />

            <h3>Video</h3>
            <iframe width="560" height="315" src="https://www.youtube.com/embed/eSaRJe2qOV0?si=cL-Vk6DBplQbYh7v" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

        </section>
    )
}
export default Imagem;