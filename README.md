# Crono Santa Bárbara (versión web)

Versión web da app de Unity [SantaBarbaraBendita](https://github.com/Alexitoo00-Unity/SantaBarbaraBendita) (2022–2023). Fai o mesmo: escribes o dorsal, premes **ENVIAR** e na folla de Drive aparece unha liña `Dorsal | Tempo`.

**App:** https://alexitoo00-unity.github.io/santa-barbara-crono/

Funciona en calquera móbil (Android ou iPhone) desde o navegador, sen instalar nada. Desde o menú do navegador pódese "Engadir á pantalla de inicio" para abrila como unha app.

## Como funciona

- O tempo tómase **no instante de premer ENVIAR**, coa hora do móbil e con precisión de segundos (`dd/MM/aaaa HH:mm:ss`, igual que a app de Unity). É ese tempo o que chega á folla, aínda que o envío tarde.
- Se non hai cobertura, o envío queda **pendente** no móbil (⏳) e reinténtase só ata que chega. Os pendentes non se perden aínda que se peche a páxina. Arriba á dereita sempre se ve se está "Todo enviado" ou cantos hai pendentes.
- Na app **non se pode desfacer nin editar nada**, a propósito: as correccións fanas só a persoa que está co ordenador, directamente na folla de Drive.
- A pantalla mantense acesa mentres a app está aberta.

## Preparar unha carreira nova

1. **A folla e o script.** Na folla de Drive, o script ten que estar despregado como aplicación web (*Implementar → Nova implementación → Aplicación web*, executar como "Eu", acceso "Calquera"). Copia a URL que remata en `/exec`.
2. Engádelle `?gid=` e o número da pestana onde se escriben os tempos (o número que aparece despois de `#gid=` na barra de enderezos cando tes esa pestana aberta). Exemplo:
   `https://script.google.com/macros/s/XXXXXXXX/exec?gid=1234567890`
3. **Configurar a app:** en GitHub, abre [`config.js`](config.js), preme o lapis ✏️, pega a URL en `URL_SCRIPT`, cambia `NOME_CARREIRA` e (recomendado) pon unha `CHAVE` nova. Preme *Commit changes*. Nun minuto a app xa está actualizada en todos os móbiles (só hai que recargar a páxina).
4. **Probar:** abre a app, envía un dorsal de proba (p. ex. `0`) e comproba que aparece na folla. Bórrao despois na folla.

### A chave (para que ninguén máis poida escribir na folla)

A URL do script vese no código da páxina, así que calquera que a busque podería enviar liñas falsas. Para evitalo, a app envía tamén `&key=<CHAVE>` e o script debe rexeitar as peticións sen ela. Engade isto **ao comezo** da función `doGet(e)` do script (coa mesma chave que en `config.js`):

```js
if (e.parameter.key !== 'A_TUA_CHAVE') {
  return ContentService.createTextOutput('chave incorrecta');
}
```

Despois de cambiar o script hai que facer *Implementar → Xestionar implementacións → Editar → Versión nova* para que o cambio teña efecto (a URL non cambia).

> Se o script escribe nas columnas segundo os nomes da primeira fila (Dorsal, Tempo…), o parámetro `key` ignórase porque non hai ningunha columna con ese nome. Se o script copia **todos** os parámetros, comprobade que `key` non acaba nunha columna.

Se se deixa `CHAVE: ""`, a app non envía chave e funciona exactamente como a de Unity.

## O día da carreira

- Comprobade que a hora dos móbiles é automática (*Axustes → Data e hora → Automática*).
- Abride a app antes de saír de onde haxa wifi/cobertura, para que quede gardada e abra aínda que despois non haxa rede.
- Se un móbil queda con envíos pendentes ao final, non pechedes a app: en canto teña cobertura envíaos. Ao final de todo, en cada móbil ten que poñer **Todo enviado**.

## Ficheiros

| Ficheiro | Que é |
| --- | --- |
| `index.html` | A app enteira |
| `config.js` | URL do script, nome da carreira e chave: **o único que se cambia en cada carreira** |
| `sw.js`, `manifest.webmanifest`, `icon*` | Para que abra sen rede e se poida engadir á pantalla de inicio |
