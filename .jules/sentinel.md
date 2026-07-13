## 2024-03-21 - [Fix hardcoded JWT secret fallback]
**Vulnerability:** A hardcoded secret (`secreto-dev`) was being used as a fallback if the environment variable `JWT_SECRETO` was not set, allowing potential forgery of authentication tokens in production.
**Learning:** Hardcoding secrets or providing default insecure fallbacks for environment variables presents a critical risk if deployment configurations fail.
**Prevention:** Always fail securely by throwing an error or exiting the process when critical security environment variables (like secrets and keys) are missing, rather than using a default value.
