# Testy end-to-end

Testy E2E uruchamiają aplikację Vite w przeglądarce Chromium i sprawdzają rzeczywisty przepływ wizyty.

## Lokalnie

```bash
npm install --no-save --package-lock=false @playwright/test@1.58.2
npx playwright install chromium
npm run test:e2e
```

Testy korzystają z danych demonstracyjnych. Nie wykonują operacji na systemach zewnętrznych i nie walidują klinicznej poprawności algorytmów. Sprawdzają przede wszystkim, czy interfejs umożliwia przejście przez etapy wizyty i poprawnie prezentuje podsumowanie.
