# VagaSegura

Um verificador de vagas suspeitas para quem está procurando estágio ou emprego e recebe dezenas de e-mails, alertas e links de processos seletivos.

## O problema

Quem procura uma oportunidade de estágio ou de trabalho recebe muitas mensagens de plataformas diferentes: alertas de vagas, confirmações de candidatura, questionários, entrevistas e prazos. No meio de tudo isso, também aparecem golpes disfarçados de processo seletivo, pedindo Pix, taxa, código de verificação, documento sensível ou até a criação de uma conta em um banco desconhecido para "agendar uma entrevista com o RH".

Eu quase caí em um golpe assim. Percebi a tempo, mas fiquei pensando: quantas pessoas, na ansiedade de conseguir uma oportunidade, acabam clicando, pagando ou enviando dados sem perceber os sinais?

O VagaSegura nasce para ajudar nessa hora.

## O que o projeto faz

A pessoa cola o link e/ou o texto de uma vaga de estágio ou emprego, ou de um e-mail suspeito sobre uma oportunidade, e o sistema:

1. Extrai o domínio do link e confere se ele combina com plataformas oficiais conhecidas, como Gupy, Catho, Pandapé/InfoJobs, LinkedIn, Indeed, Sólides e Inhire.
2. Procura sinais de alerta no texto.
3. Calcula um nível de risco — baixo, médio ou alto — a partir do peso de cada sinal encontrado.
4. Explica, em linguagem simples, por que cada sinal foi marcado e qual é o próximo passo seguro.
5. Salva as análises em um histórico, com login, para consulta posterior.

Os sinais de alerta procurados incluem:

- pedido de Pix, pagamento ou taxa;
- pedido para criar conta em banco ou serviço financeiro;
- pedido de código de verificação ou senha;
- pedido de documento sensível logo no início do processo;
- urgência exagerada e pressão para decidir rápido;
- vaga sem nome da empresa ou com nome genérico;
- promessa boa demais para o nível da vaga.

## Limitações

O VagaSegura não promete detectar golpes com certeza. Ele aponta sinais de risco e ajuda a pessoa a conferir antes de clicar, pagar ou enviar dados. A primeira versão usa regras explícitas e testáveis, sem inteligência artificial, e não acessa automaticamente o conteúdo de links suspeitos.

## Stack

- **Python** com Flask no backend
- **HTML, CSS e JavaScript** no frontend
- **SQLite** no desenvolvimento, com modelagem pensada para PostgreSQL
- **Pytest** para testar as regras de detecção

## Status

🚧 Em desenvolvimento. Este repositório começou pelo problema e pela proposta; o código vem em seguida, em commits pequenos.

## Roadmap

- [ ] Estrutura inicial do projeto e página principal
- [ ] Motor de regras de detecção com testes automatizados
- [ ] API e banco de dados
- [ ] Login e histórico de análises
- [ ] Página de boas práticas para se proteger de golpes de vagas
- [ ] Deploy de demonstração e prints no README

## Autor

Mateus, estudante de Engenharia de Software em Salvador/BA, em busca da primeira oportunidade de estágio em software e TI.
