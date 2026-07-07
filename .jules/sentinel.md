## 2025-02-28 - [Mass Assignment] User Registration Privilege Escalation
**Vulnerability:** The `/api/auth/registro` endpoint allowed the `rol` parameter in the JSON payload and assigned it directly to the new user without any authorization checks, meaning an attacker could grant themselves the `administrador` role.
**Learning:** Joi validation schemas shouldn't blindly allow restricted fields like user roles unless there is explicit authorization wrapping the controller/service to verify if the caller is allowed to make that assignment.
**Prevention:** Never include sensitive fields in public registration endpoint schemas. Always rely on secure backend defaults or properly authorized specific assignment endpoints for sensitive roles.
