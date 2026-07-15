# Sentinel Journal

## 2024-07-15 - [CRITICAL] Prevent Insecure JWT Secret Fallback
**Vulnerability:** The backend authentication module and middleware allowed insecure fallback values for `JWT_SECRETO` (`'secreto-dev'` and `''`). This meant if the environment variable wasn't set, tokens would be generated and validated against known, insecure strings, leading to potential authentication bypass or unauthorized token forgery.
**Learning:** Hardcoding default or empty fallback secrets for cryptographic functions compromises the entire security architecture when misconfigured in production or other environments.
**Prevention:** Always enforce that critical secrets like `JWT_SECRETO` are provided in the environment variables and throw a fatal error during application startup or request handling if they are missing to ensure the application fails securely.