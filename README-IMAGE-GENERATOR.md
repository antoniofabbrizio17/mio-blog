# Generatore di Immagini AI - Pollinations.ai

## Descrizione

Sistema completo per generare immagini da testo usando l'intelligenza artificiale di **Pollinations.ai**.

✅ **Completamente GRATUITO**
✅ **Nessuna API key richiesta**
✅ **Libreria riusabile per qualsiasi progetto**

---

## File del Progetto

- **pollinations-ai.js** - Libreria JavaScript riusabile
- **image-generator.html** - Pagina web completa con interfaccia
- **README-IMAGE-GENERATOR.md** - Questa documentazione

---

## Come Usare la Pagina Web

1. Apri `image-generator.html` nel browser
2. Inserisci una descrizione dell'immagine che vuoi generare
3. Personalizza dimensioni e modello (opzionale)
4. Clicca "Genera Immagine"
5. Scarica l'immagine generata!

**Esempi di prompt:**
- "Un gatto astronauta nello spazio, stile cartoon colorato"
- "Paesaggio montano al tramonto, fotorealistico, alta qualità"
- "Robot futuristico in una città cyberpunk, neon lights"

---

## Come Riusare la Libreria in Altri Progetti

### 1. Installazione Base

Copia il file `pollinations-ai.js` nel tuo progetto e includilo:

```html
<script src="pollinations-ai.js"></script>
```

### 2. Utilizzo Base

```javascript
// Inizializza la libreria
const ai = new PollinationsAI();

// Genera un'immagine
ai.generate("Un tramonto sul mare")
    .then(imageUrl => {
        console.log("Immagine generata:", imageUrl);
        document.getElementById('myImage').src = imageUrl;
    })
    .catch(error => {
        console.error("Errore:", error);
    });
```

### 3. Opzioni Avanzate

```javascript
const ai = new PollinationsAI({
    width: 1024,
    height: 768,
    model: 'flux-realism',
    nologo: true
});

// Genera con opzioni personalizzate
ai.generate("Paesaggio montano", {
    width: 1920,
    height: 1080,
    seed: 12345,  // Per riprodurre la stessa immagine
    model: 'flux-realism'  // Per immagini fotorealistiche
}).then(imageUrl => {
    console.log(imageUrl);
});
```

### 4. Solo URL (senza verifica caricamento)

```javascript
const ai = new PollinationsAI();

// Ottieni solo l'URL senza attendere il caricamento
const imageUrl = ai.generateImageUrl("Un robot futuristico", {
    width: 512,
    height: 512
});

console.log(imageUrl);
// Output: https://image.pollinations.ai/prompt/Un%20robot%20futuristico?width=512&height=512&model=flux&nologo=true
```

### 5. Download Immagine

```javascript
const ai = new PollinationsAI();

ai.generate("Un castello medievale").then(imageUrl => {
    // Scarica l'immagine
    ai.downloadImage(imageUrl, 'mio-castello.png');
});
```

### 6. Seed Casuale

```javascript
const ai = new PollinationsAI();

// Genera un seed casuale per variazioni
const randomSeed = ai.randomSeed();

ai.generate("Un albero magico", {
    seed: randomSeed
});
```

---

## Modelli Disponibili

| Modello | Descrizione | Quando Usarlo |
|---------|-------------|---------------|
| `flux` | Bilanciato (default) | Uso generale, buona qualità |
| `flux-realism` | Fotorealistico | Foto realistiche, ritratti |
| `turbo` | Veloce | Quando serve velocità |
| `flux-pro` | Qualità massima | Progetti professionali |

---

## Parametri Opzioni

```javascript
{
    width: 1024,        // Larghezza in pixel (256-2048)
    height: 1024,       // Altezza in pixel (256-2048)
    seed: null,         // Numero per riproducibilità (opzionale)
    model: 'flux',      // Modello AI da usare
    nologo: true,       // Rimuovi logo Pollinations
    enhance: false      // Migliora la qualità (più lento)
}
```

---

## Esempi di Integrazione

### React

```jsx
import { useState } from 'react';

function ImageGenerator() {
    const [imageUrl, setImageUrl] = useState('');
    const ai = new PollinationsAI();

    const generateImage = async () => {
        const url = await ai.generate("Un gatto spaziale");
        setImageUrl(url);
    };

    return (
        <div>
            <button onClick={generateImage}>Genera</button>
            {imageUrl && <img src={imageUrl} alt="Generated" />}
        </div>
    );
}
```

### Vue.js

```vue
<template>
    <div>
        <button @click="generateImage">Genera</button>
        <img v-if="imageUrl" :src="imageUrl" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            imageUrl: '',
            ai: new PollinationsAI()
        }
    },
    methods: {
        async generateImage() {
            this.imageUrl = await this.ai.generate("Una foresta magica");
        }
    }
}
</script>
```

### Node.js / Express

```javascript
const PollinationsAI = require('./pollinations-ai.js');
const ai = new PollinationsAI();

app.get('/api/generate-image', async (req, res) => {
    const { prompt } = req.query;

    try {
        const imageUrl = ai.generateImageUrl(prompt, {
            width: 1024,
            height: 1024
        });

        res.json({ success: true, imageUrl });
    } catch (error) {
        res.json({ success: false, error: error.message });
    }
});
```

---

## Limitazioni

- Pollinations.ai è gratuito ma ha rate limits non documentati
- La qualità dipende dal prompt (più dettagli = risultati migliori)
- Il caricamento può richiedere 5-15 secondi
- Non ideale per applicazioni che richiedono migliaia di immagini/giorno

---

## Tips per Prompt Migliori

1. **Sii specifico**: "Un gatto rosso con occhi verdi" vs "un gatto"
2. **Aggiungi stile**: "stile cartoon", "fotorealistico", "dipinto ad olio"
3. **Specifica qualità**: "alta qualità", "4K", "dettagliato"
4. **Usa descrittori visivi**: "illuminazione cinematografica", "colori vivaci"
5. **Specifica l'atmosfera**: "atmosfera misteriosa", "mood allegro"

**Esempi di prompt efficaci:**
```
"Un paesaggio montano al tramonto, fotorealistico, illuminazione dorata,
alta qualità, dettagliato, atmosfera serena"

"Robot futuristico in città cyberpunk, neon blu e viola, pioggia,
stile blade runner, cinematografico"

"Ritratto di un vecchio saggio, barba bianca, occhi saggi,
stile fantasy art, dettagliato, illuminazione drammatica"
```

---

## Troubleshooting

### L'immagine non si carica
- Controlla la connessione internet
- Il prompt potrebbe essere troppo complesso
- Riprova con un prompt più semplice

### Qualità bassa
- Usa il modello `flux-realism` o `flux-pro`
- Aggiungi "alta qualità, dettagliato" nel prompt
- Aumenta width e height (es: 1920x1080)

### Immagine sempre uguale
- Usa `seed: null` per variazioni casuali
- O cambia il seed manualmente

---

## Licenza

Questo codice è libero da usare nei tuoi progetti. Pollinations.ai è un servizio gratuito fornito da terze parti.

---

## Supporto

Per problemi con questa libreria, consulta la documentazione o contatta il manutentore del progetto.

Per problemi con Pollinations.ai, visita: https://pollinations.ai

---

**Buona generazione di immagini!** 🎨✨
