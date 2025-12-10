// console_extension.js
// Rozszerzenie do TurboWarp / Scratch VM: kategoria "console" z bloczkami bordowymi.
// Zapisz ten plik i załaduj jako rozszerzenie w TurboWarp (URL lub jako plik hostowany).

class ConsoleExtension {
    constructor(runtime) {
        this.runtime = runtime;
        // Historia wpisów (ostatni na końcu)
        this.history = [];
    }

    getInfo() {
        return {
            id: 'consoleExtension',           // unikalne id
            name: 'Console',                 // nazwa wyświetlana
            colors: ['#800000', '#6e0000', '#a00000'], // główny, ciemniejszy, jaśniejszy
            blocks: [
                {
                    opcode: 'printText',
                    blockType: 'command',
                    text: 'print [TEXT]',
                    arguments: {
                        TEXT: {
                            type: 'string',
                            defaultValue: 'hello'
                        }
                    }
                },
                {
                    opcode: 'ifPrint',
                    blockType: 'command',
                    text: 'if [TEXT] print',
                    arguments: {
                        TEXT: {
                            type: 'string',
                            defaultValue: 'hello'
                        }
                    }
                },
                {
                    opcode: 'undoText',
                    blockType: 'reporter',
                    text: 'undo [TEXT]',
                    arguments: {
                        TEXT: {
                            type: 'string',
                            defaultValue: 'hello'
                        }
                    }
                }
            ],
            menus: {}
        };
    }

    // print <tekst> — dodaj do historii i wypisz w konsoli
    printText(args) {
        const text = String(args.TEXT === undefined ? '' : args.TEXT);
        this.history.push(text);
        // Główne działanie: log do konsoli i emit zdarzenia (jeśli chcesz użyć w UI)
        try {
            console.log(`[console.print] ${text}`);
            // Możesz również wysłać zdarzenie do runtime, gdy chcesz zintegrować UI:
            // this.runtime.emit('console.print', text);
        } catch (e) {
            // ignoruj błędy logowania
        }
        // blok komend nic nie zwraca
    }

    // if <tekst> print — jeśli tekst jest niepusty, wykonaj print
    ifPrint(args) {
        const text = String(args.TEXT === undefined ? '' : args.TEXT);
        if (text.length > 0) {
            this.printText({ TEXT: text });
        } else {
            // nic nie rób, gdy pusty
            // opcjonalnie: console.log('[console.ifPrint] empty -> skipped');
        }
    }

    // undo <tekst> — usuń ostatnie wystąpienie tekstu z historii; reporter: true/false
    undoText(args) {
        const text = String(args.TEXT === undefined ? '' : args.TEXT);
        // znajdź ostatnie wystąpienie od końca
        for (let i = this.history.length - 1; i >= 0; i--) {
            if (this.history[i] === text) {
                // usuń element i
                this.history.splice(i, 1);
                console.log(`[console.undo] removed: ${text}`);
                return true;
            }
        }
        // nie znaleziono
        console.log(`[console.undo] not found: ${text}`);
        return false;
    }
}

// Dla zgodności z loaderami TurboWarp/Scratch w niektórych środowiskach:
(function () {
    if (typeof window !== 'undefined') {
        // Rejestracja dla Scratch v3 runtime ładowanych dynamicznie
        // TurboWarp zwykle wymaga przekazania pliku jako rozszerzenia użytkownika.
        window.consoleExtension = ConsoleExtension;
    }
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = ConsoleExtension;
    }
})();
