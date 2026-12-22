# Consola master · reglas del proyecto

- Página estática e independiente: ninguna app depende de este repositorio ni al revés. Lee y escribe solo con funciones `public.master_*`, que llevan `app.only_platform()`.
- Repositorio público: nunca datos reales, correos, claves privadas ni nombres de clientes. El ejemplo con datos inventados vive en `prevision-datos/master-ejemplo/`.
- En cada versión: `VERSION`, todos los `?v=` de `index.html` y una entrada en `CHANGELOG.md`. Los cambios de base se registran además en el CHANGELOG de `prevision-meteo`.
- Escapar con `esc()` todo texto que venga de la base. Nada de código en línea ni CDN (la CSP lo bloquea).
- Textos en español rioplatense, claros. Ante decisiones de diseño, preguntar a Fernando.
