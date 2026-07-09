## 2024-05-20 - [Fix Mass Assignment in Registration]
**Vulnerability:** Privilege Escalation / Mass Assignment. Any user could register and assign themselves the 'administrador' role by passing `"rol": "administrador"` in the JSON body, due to the role being an accepted valid value in the Joi schema.
**Learning:** Joi validations that map directly to database fields should not include highly privileged options if the endpoint is public. By default, allowing users to define their role without explicit authorization checks introduces mass assignment vulnerabilities.
**Prevention:** Do not include privileged roles in the permitted input of public registration endpoints. Always force default roles on the backend or implement an invite-only flow for administrative roles.
