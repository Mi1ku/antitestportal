/**
 * Public client settings. Do not put API keys or database credentials here:
 * extension bundles are distributed to users and cannot keep secrets.
 */

export const DEV_CONFIG = {
    GROQ_API_KEY: "",

    // Wymuszana wersja aplikacji (Tylko do wyświetlania w logach)
    VERSION: "1.0.0",

    // Główna domena wyszukiwania z Docka
    SEARCH_CORTEX_DEFAULT: "https://www.google.com",

    // Konfiguracja GitHub dla auto-aktualizacji
    GITHUB_OWNER: "Mi1ku",
    GITHUB_REPO: "antitestportal",

    // URL Wsparcie/Autor
    SUPPORT_URL: "https://76mikus.pl",

    // NEON TECH DATABASE
    NEON_URL: "",

    // Model Sztucznej Inteligencji i Prompty
    AI_MODEL: "llama-3.3-70b-versatile",
    AI_PROMPT: `Jesteś botem zdającym test. Przeanalizuj pytanie na końcu i wybierz JEDNĄ poprawną opcję. Ze względu na programistyczne dopasowywanie stringów w przeglądarkach, TWOJA ODPOWIEDŹ ZAWSZE MUSI BYĆ DOKŁADNYM CYTATEM SŁOWA Z POPRAWNIE OZNACZONĄ ODPOWIEDZIĄ. Żadnego tekstu od siebie, żadnego formatowania - tylko odpowiedź literalnie pasująca do HTML.`,

    // Skróty Klawiszowe (Zdefiniowane kody JS: event.code)
    SHORTCUTS: {
        PANIC_MODE: "KeyQ",     // Shift + Q
        TOGGLE_DOCK: "KeyB",    // Shift + B
        TIME_FREEZE: "KeyE",    // Shift + E
        SEARCH_GOOGLE: "KeyY",  // Shift + Y
        SEARCH_PERPLEXITY: "KeyU"// Shift + U
    }
};
