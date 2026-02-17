import { app } from "./app.js";
import { env } from "./config/env.js";

// Entrypoint: start HTTP server after config has been validated.
app.listen(env.PORT, () => {
  console.log(`external-user-onboarding API listening on port ${env.PORT}`);
});
