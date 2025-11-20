
# BTC SVG Minter

Mintuj unikalne NFT BTC z grafiką SVG!

## Opis projektu

BTC SVG Minter to aplikacja web3, która pozwala użytkownikom mintować limitowane NFT z wizerunkiem Bitcoina (BTC). Każdy token posiada indywidualną grafikę SVG (moneta + ticker BTC), kolor tła oraz unikalne metadane (nazwa, ticker, kolor, opis).

### Główne cechy

- Mintowanie NFT BTC z grafiką SVG generowaną on-chain
- Unikalne tło i ticker pod monetą
- Limitowana kolekcja (max 1000 sztuk)
- Metadane: nazwa, ticker, kolor, opis
- Prosty, intuicyjny interfejs

### Technologie

- Solidity (smart contract generujący SVG i metadane)
- Hardhat (deploy, testy)
- Next.js (frontend)
- RainbowKit, Wagmi, Viem (integracja z portfelem)

## Jak działa mintowanie?


### O kontrakcie

Kontrakt napisany w Solidity odpowiada za generowanie grafiki SVG oraz metadanych bezpośrednio na blockchainie. Każdy NFT BTC jest tworzony w momencie mintowania – kontrakt zapewnia unikalność, limitowaną podaż (max 1000 sztuk) oraz przechowywanie wszystkich danych on-chain. Dzięki temu kolekcja jest w pełni zdecentralizowana i nie wymaga zewnętrznych serwerów.

Podczas mintowania:
- generowana jest grafika SVG z motywem BTC
- tworzony jest opis, ticker i kolor tła
- całość trafia do metadanych NFT

## Przykładowy widok

![BTC SVG Minter](./packages/nextjs/public/btc1.svg)

## Licencja

Projekt open-source, możesz go dowolnie rozwijać i modyfikować!

