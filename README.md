# React + Vite
Inicio
    criei um repositorio no github, gitnore Node, Readme On;
    clonei o repo;
    executei o comando, npm create vite@latest . --template react
    atualizei o vite, dando y enter
    aparece para escolher as opçoes, escolhi React e depois JavaScript 
    ele pede para digitar npm i /intala todas as dependencias
    digitei, npm run dev /começa o modo dev;
    mexer na pasta src/App.jsx para mudar as coisas

    projeto criado com sucesso;

Aula 2


    App.jsx, remover tudo dentro do return, e todas as importaçoes menos App.css;
    começar a criar, header(cabeçalho), main(principal), footer(rodapé);
    criar a pasta pages em src
    criar pastas Home e About em pages
    usar o App.jsx como principal, que apenas chamas as paginas em pages, usando export e import /exemplo pagina de exemplos musica, filmes
    lembrar de alterar o import se mudar de pasta, ex (./components/Form) foi para (../../components/Form)


DICAS
    Dicas "Ctrl + R no terminal, abre um histórico de comandos executados no terminal
    usar o npm run dev para começar a ver a pagina, clicar no link que aparece
    tudo que pode ser reaproveitado vai para compontents, para ser feito apenas uma vez e usado em outras situaçoes, ex, Footer e Header/ (a Main é o conteudo, portando nao vai repetir)
    toda funçao deve ter um retorno