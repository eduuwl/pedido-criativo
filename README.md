# Oi ❤️

Um site de pedido de namoro — leve, divertido e feito pra ser um momento memorável.

## Como abrir

Basta abrir o `index.html` no navegador (duplo clique ou "Abrir com" → navegador).
Não precisa de servidor, build ou instalação — é só HTML, CSS e JavaScript puro.

## Estrutura

```
/
├── index.html      → estrutura das 4 telas
├── style.css        → visual (gradiente escuro, rosa/roxo, animações)
├── script.js         → lógica (máquina de escrever, botão "Não" fujão, confete)
├── assets/
│   ├── images/       → imagens opcionais
│   ├── music/         → coloque aqui a música em assets/music/song.mp3
│   └── icons/         → ícones opcionais
└── README.md
```

## Personalizar

- **Mensagem**: edite o texto da constante `MESSAGE` em [script.js](script.js).
- **Nome**: troque "Yas" em [index.html](index.html) (título) e em `MESSAGE` no script.
- **Música**: adicione um arquivo `song.mp3` em `assets/music/` — o botão "🎵 Tocar nossa música" já está pronto para tocá-lo. Sem o arquivo, o botão avisa que a música ainda não foi adicionada.
- **Cores**: ajuste as variáveis no topo de [style.css](style.css) (`--pink`, `--purple`, etc).

## Comportamento

1. Tela inicial com o título e botão "Clique aqui".
2. Mensagem digitada com efeito de máquina de escrever (clique/toque para acelerar).
3. Pergunta final com os botões "Sim" e "Não" — o "Não" foge do cursor/toque e nunca sai da tela.
4. Ao clicar em "Sim": corações, confete e mensagem de comemoração.
