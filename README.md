# VVO Trainingsbank

Een zelfstandige webapp met de trainingen van VVO JO11-4 en JO9-4. Geen account nodig,
en na de eerste keer openen werkt hij ook zonder bereik.

## Online zetten met GitHub Pages

1. Maak op github.com een nieuwe repository, bijvoorbeeld `vvo-trainingsbank`.
2. Zet alle bestanden uit deze map in de root van die repository (niet in een submap).
3. Ga in de repository naar Settings, dan Pages. Kies bij Source de optie
   "Deploy from a branch", branch `main` en map `/ (root)`. Opslaan.
4. Na een minuut of twee staat de app op `https://<jouwnaam>.github.io/vvo-trainingsbank/`.

## Op je telefoon zetten

Open die link op je telefoon.

- iPhone: Safari, deelknop, "Zet op beginscherm".
- Android: Chrome, menu rechtsboven, "App installeren" of "Toevoegen aan startscherm".

Je krijgt een icoon en de app opent zonder adresbalk.

## Bijwerken

Alle trainingen staan in `data.json`. Een nieuwe week toevoegen betekent dat bestand
vervangen en de wijziging pushen. Verhoog daarna `VERSIE` bovenaan `sw.js` (bijvoorbeeld
van `v1` naar `v2`), anders blijven telefoons de oude kopie gebruiken.

## Let op

De inhoud komt uit de trainershandboeken van de club. Een repository op GitHub Pages is
openbaar: iedereen met de link kan de handboeken lezen. Overleg dat met de schrijvers
voordat je dit online zet.
