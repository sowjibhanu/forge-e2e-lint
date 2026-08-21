# House rules for this repository

## Structured logging only
Do NOT use `console.log`, `console.warn` or `console.error` anywhere in `src/`.
All logging must go through the structured logger in `src/logger.js`:

```js
import { log } from "./logger.js";
log.info("thing happened", { id });
```
