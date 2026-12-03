# Mapa Astral — projeto independente

Aplicação web estática extraída e isolada do módulo Mapa Astral do Calendarium 8.1.2.

## Início rápido

1. Extraia a pasta `Mapa-Astral`.
2. Abra `index.html` em um navegador moderno.
3. Para GPS e outros recursos que exigem contexto seguro, use HTTPS ou execute um servidor local:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Documentação

Consulte **[DOCUMENTACAO.md](DOCUMENTACAO.md)** para a descrição completa das funcionalidades, controles, cálculos, convenções astrológicas, precisão, limitações, privacidade e estrutura técnica.

## Recursos principais

- Carta astral circular interativa e controle temporal.
- Sol, Lua, cinco planetas clássicos e planetas exteriores.
- Dignidades essenciais e pontuação tradicional de Lilly.
- Conjunções, aspectos maiores e menores, orbes, aplicação e separação.
- Nodos lunares, Ascendente, Meio do Céu, casas por signos inteiros e Parte da Fortuna (com localização).
- Estrelas fixas e anel de constelações.
- Mansões lunares e horas planetárias.
- Localização por cidades, coordenadas, mapa-múndi ou GPS; fuso horário configurável.
- Compartilhamento em PNG e impressão.
- Interface responsiva para celulares, tablets e desktops (folha `responsivo.css`).

## Precisão

As efemérides são aproximadas e a faixa declarada pelo módulo original é 1800–2050. Fora desse intervalo, a interface exibe um aviso. Consulte a documentação completa para os detalhes e limitações.

## Origem e créditos

Derivado do módulo Mapa Astral do Calendarium 8.1.2 fornecido pelo proprietário do projeto. Os créditos dos símbolos de constelações e as licenças das fontes são mantidos na interface e em `fonts/LICENCAS.md`.
