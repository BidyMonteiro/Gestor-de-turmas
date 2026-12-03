# Gestor de Turmas

Aplicação web simples para professores gerirem as suas turmas: **alunos, presenças, notas, trabalhos de casa (TPC) e sumários**. Funciona no computador e no telemóvel, guarda os dados no navegador e pode ligar-se opcionalmente ao **Google Sheets** para sincronizar entre vários dispositivos.

Feita com HTML, CSS e JavaScript puro, num único ficheiro — sem dependências, sem instalação, sem servidor obrigatório.

![Captura de ecrã do Gestor de Turmas](docs/screenshot.png)

## Funcionalidades

- **Turmas e alunos** — criar turmas, adicionar alunos (vários de uma vez, colando uma lista), editar e remover.
- **Presenças** — marcar Presente / Falta / Atraso por dia, com resumo automático de faltas por aluno.
- **Notas** — criar avaliações e lançar notas de 0 a 20; a média de cada aluno é calculada automaticamente (verde se positiva, vermelho se negativa).
- **TPC** — registar trabalhos de casa e marcar quem entregou.
- **Sumários** — registar o sumário de cada aula, com número e data.
- **Cópias de segurança** — exportar e importar todos os dados num ficheiro.
- **Ligação à nuvem (opcional)** — sincronizar os dados com uma folha do Google Sheets, para aceder de qualquer dispositivo.

## Como usar

1. Descarregue o ficheiro `index.html`.
2. Abra-o no navegador (Chrome, Edge, Firefox...).
3. Pronto! Os dados ficam guardados nesse navegador.

> Para usar online e acessível de qualquer lugar, pode alojá-lo gratuitamente em serviços como o [Netlify](https://www.netlify.com/) ou o [GitHub Pages](https://pages.github.com/).

## Ligação ao Google Sheets (opcional)

Para sincronizar os dados entre dispositivos, pode ligar a app a uma folha do Google Sheets. O código e o passo a passo estão em:

- [`apps-script/Codigo.gs`](apps-script/Codigo.gs) — o script a colar no Google Apps Script.
- [`INSTRUCOES.md`](INSTRUCOES.md) — o guia completo, passo a passo.

## Tecnologias

- HTML5, CSS3 e JavaScript (sem frameworks)
- `localStorage` para guardar os dados no navegador
- Google Apps Script (opcional) para a ligação à nuvem

## Nota sobre privacidade

Os dados dos alunos ficam guardados **no navegador do utilizador** ou na folha de Google Sheets da sua conta. Nada é enviado para servidores de terceiros. Ao usar a ligação à nuvem, proteja o endereço gerado, pois quem o tiver pode aceder aos dados.

## Licença

Distribuído sob a licença MIT. Consulte o ficheiro [LICENSE](LICENSE).

---

Projeto desenvolvido para apoio à atividade docente.
