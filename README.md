# Grow a Garden 2D — versão 7

## Arquivos
- `index.html`: página principal
- `style.css`: estilo principal
- `menu.css`: menu, navegação e painéis ampliados
- `biomes.css`: ambientes e terrenos dos biomas
- `animations.css`: animações de plantio, crescimento, colheita e mutações
- `game.js`: regras do jogo, salvamento, economia e multiplayer

## Atualização
1. Extraia todos os arquivos juntos na mesma pasta.
2. Abra `index.html` em um navegador moderno.
3. Substitua a pasta antiga inteira; não misture arquivos de versões diferentes.
4. Todos os jogadores devem usar a versão 7 para entrar na mesma sala.

A versão 7 utiliza a chave `gag-save-v7` e inicia uma temporada nova. O progresso das versões anteriores não é carregado automaticamente.

## Mudanças da versão 7
- O botão da encomenda compra sementes faltantes e adiciona as sementes ao inventário; não entrega frutas automaticamente. A quantidade de sementes que o jogador já tem é descontada.
- Três biomas novos: Ilhas Celestes, Selva Ancestral e Pântano Fantasma, com nove sementes exclusivas no total. O jogo possui 14 biomas.
- Ajuste da mutação Arco-íris: chance base rara, aumento moderado durante o clima Arco-íris e bônus pequenos por bioma/melhoria. A aparência é animada sem pintar todo o solo de cores fortes. Multiplicador de valor: 10x.
- Menu maior, com duas colunas de navegação, botões mais largos e painéis com mais espaço.
- Irrigador pode ser colocado em canteiro vazio ou sobre uma planta; o ícone permanece visível e a estrutura acelera plantas próximas.
- Três melhorias novas: Colheita de sementes, Composto econômico e Sintonia climática.
- Encomendas aplicam o bônus de recompensa da melhoria Negociador também no pagamento efetivo, não apenas na prévia.
- Bônus de rebirth continuam permanentes e acumuláveis; os requisitos ficam progressivamente maiores a cada rebirth.
- Visitas às fazendas aceitam a dimensão máxima de 20×20.
- Animações de plantio, crescimento, colheita, irrigador e mutação Arco-íris.

## Notas
- As salas cooperativas usam o host como autoridade para o saldo e a fazenda. O host precisa permanecer conectado.
- O botão Comprar sementes da encomenda só adianta a compra das sementes necessárias. Ainda é preciso plantá-las, esperar crescer e colher para entregar.
- Antes de publicar uma próxima versão, incremente o número `VER` e a chave de salvamento em `game.js`.

## Requisitos progressivos do rebirth
- O tamanho 20×20 continua obrigatório.
- O nível exigido começa em 45 e aumenta 1 nível por rebirth, até o limite de nível 50.
- A meta de dinheiro começa em 7.500.000 e aumenta por uma curva de 1,35 a cada rebirth.
- A meta de sementes disponíveis cresce 8 pontos percentuais por rebirth, até cobrir todas as sementes compráveis.
- A quantidade de biomas exigida começa em 2 além da Horta Principal e aumenta em 1 por rebirth, até todos os biomas.
- As habilidades no nível máximo começam em 3 e aumentam 2 por rebirth, até a árvore completa.
- Os níveis de melhorias avançadas começam em 5 e aumentam 3 por rebirth.
- Colheitas começam em 100 (+100 por rebirth); encomendas começam em 3 (+3); plantios começam em 50 (+50).
- Os três bônus permanentes são acumulados sem limite: 3,5% vendas, 6% XP e 2,5% crescimento por rebirth.
