/**
 * Pollinations.ai - Libreria per generare immagini da testo
 * Completamente GRATUITA - Nessuna API key richiesta
 * Riusabile in qualsiasi progetto JavaScript
 */

class PollinationsAI {
    constructor(options = {}) {
        this.baseUrl = 'https://image.pollinations.ai/prompt/';
        this.defaultOptions = {
            width: 1024,
            height: 1024,
            seed: null,
            model: 'flux', // flux, turbo, flux-pro, flux-realism
            nologo: true,
            enhance: false,
            ...options
        };
    }

    /**
     * Genera URL dell'immagine da un prompt
     * @param {string} prompt - Descrizione dell'immagine da generare
     * @param {Object} options - Opzioni personalizzate (width, height, seed, etc.)
     * @returns {string} URL dell'immagine generata
     */
    generateImageUrl(prompt, options = {}) {
        if (!prompt || prompt.trim() === '') {
            throw new Error('Il prompt non può essere vuoto');
        }

        const config = { ...this.defaultOptions, ...options };
        const encodedPrompt = encodeURIComponent(prompt.trim());

        let url = `${this.baseUrl}${encodedPrompt}`;
        const params = [];

        if (config.width) params.push(`width=${config.width}`);
        if (config.height) params.push(`height=${config.height}`);
        if (config.seed) params.push(`seed=${config.seed}`);
        if (config.model) params.push(`model=${config.model}`);
        if (config.nologo) params.push('nologo=true');
        if (config.enhance) params.push('enhance=true');

        if (params.length > 0) {
            url += '?' + params.join('&');
        }

        return url;
    }

    /**
     * Genera un'immagine e restituisce una Promise con l'URL
     * @param {string} prompt - Descrizione dell'immagine
     * @param {Object} options - Opzioni personalizzate
     * @returns {Promise<string>} URL dell'immagine
     */
    async generate(prompt, options = {}) {
        return new Promise((resolve, reject) => {
            try {
                const imageUrl = this.generateImageUrl(prompt, options);

                // Verifica che l'immagine sia caricabile
                const img = new Image();
                img.onload = () => resolve(imageUrl);
                img.onerror = () => reject(new Error('Errore nel caricamento dell\'immagine'));
                img.src = imageUrl;
            } catch (error) {
                reject(error);
            }
        });
    }

    /**
     * Scarica l'immagine generata
     * @param {string} imageUrl - URL dell'immagine
     * @param {string} filename - Nome del file (default: generated-image.png)
     */
    downloadImage(imageUrl, filename = 'generated-image.png') {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    /**
     * Genera un seed casuale per variazioni
     * @returns {number} Seed casuale
     */
    randomSeed() {
        return Math.floor(Math.random() * 1000000);
    }
}

// Esporta per uso in Node.js o browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PollinationsAI;
}
