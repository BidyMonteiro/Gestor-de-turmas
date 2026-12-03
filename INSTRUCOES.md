=========================================================
 LIGAR O GESTOR DE TURMAS AO GOOGLE SHEETS — PASSO A PASSO
=========================================================

Vai precisar de uma conta Google (a mesma que usa no Gmail).
Faça isto num computador, é mais fácil do que no telemóvel.


PARTE 1 — CRIAR A FOLHA
-----------------------
1. Vá a sheets.google.com e faça login.
2. Clique em "+ Em branco" para criar uma folha nova.
3. Dê-lhe um nome no canto superior esquerdo, por exemplo:
   "Gestor de Turmas - Dados"


PARTE 2 — COLAR O PROGRAMA (APPS SCRIPT)
----------------------------------------
4. Na folha, clique no menu "Extensões" > "Apps Script".
   (Abre-se uma nova janela do editor de código.)
5. Apague tudo o que estiver lá escrito (normalmente "function myFunction(){}").
6. Abra o ficheiro "Codigo_Apps_Script.gs" que lhe dei, copie TODO o
   conteúdo e cole no editor.
7. Clique no ícone de guardar (disquete) ou Ctrl+S.


PARTE 3 — PUBLICAR (CRIAR O ENDEREÇO)
-------------------------------------
8. No editor do Apps Script, clique no botão azul "Implementar"
   (canto superior direito) > "Nova implementação".
9. Clique no ícone de engrenagem ao lado de "Selecionar tipo"
   e escolha "Aplicação Web".
10. Em "Executar como": deixe a sua conta (o seu email).
11. Em "Quem tem acesso": escolha "Qualquer pessoa".
    (É isto que permite à app ligar-se. Ver o aviso de segurança no fim.)
12. Clique em "Implementar".
13. O Google vai pedir autorização. Clique em "Autorizar acesso",
    escolha a sua conta, e se aparecer um aviso "Google não verificou
    esta app", clique em "Avançado" > "Aceder a (nome do projeto)".
    Depois "Permitir".
14. No fim, aparece um "URL da aplicação Web". COPIE esse endereço.
    É uma coisa parecida com:
    https://script.google.com/macros/s/AKfy....../exec


PARTE 4 — LIGAR A APP
---------------------
15. Abra o Gestor de Turmas.
16. Clique no botão "Ligar à nuvem" (no topo).
17. Cole o endereço que copiou e clique em "Ligar e sincronizar".
18. Pronto! A partir de agora os dados ficam guardados no Google Sheets.
    Pode abrir a app noutro dispositivo, ligar ao mesmo endereço,
    e vê os mesmos dados.


COMO USAR NO DIA A DIA
----------------------
- Sempre que muda algo (adiciona aluno, lança nota...), a app grava
  no Sheets automaticamente.
- Noutro dispositivo, abra a app, ligue ao mesmo endereço e clique
  em "Sincronizar agora" para trazer os dados mais recentes.
- Trabalhe num dispositivo de cada vez, para não haver conflitos.


AVISO DE SEGURANÇA (IMPORTANTE)
-------------------------------
Como escolheu "Qualquer pessoa" no passo 11, quem tiver o endereço
pode ver e alterar os dados. Por isso:
- NÃO partilhe o endereço com ninguém em quem não confie.
- Não o publique em sítios públicos.
- Guarde-o num sítio seguro (ex.: nas suas notas pessoais).

Se um dia quiser cortar o acesso, volte ao Apps Script,
"Implementar" > "Gerir implementações" e arquive a implementação.
