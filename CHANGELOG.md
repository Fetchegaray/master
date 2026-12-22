# Registro de cambios · Consola master

## [1.1.0] · 2026-12-22
### Agregado
- Etapa 2: **Tableros se administra desde acá.** Alta de empresas y personas, apps y módulos habilitados por empresa, roles, módulos por persona, baja solo de lo elegido o total, límite de personas, unión de empresas y acciones sobre la cuenta.
- Al crear una cuenta, o pedir una contraseña inicial nueva, se muestra una sola vez para pasársela a la persona.
- Botón para volver Tableros a sus permisos propios, sin perder altas ni bajas.
### Cambiado
- Lo de BP-cal y Previsión meteorológica se consulta acá, pero se sigue cambiando desde cada app hasta que pase su etapa.
### Base de datos
- Necesita `019_master_tableros.sql` (`prevision-datos`).

## [1.0.0] · 2026-12-22
### Agregado
- Primera versión, etapa 1: tablero con gráficos seleccionables, árbol, buscador, empresas, personas, ciberseguridad y control de la copia. Solo consulta.
### Seguridad
- Mismo ingreso que las apps, con segundo factor. La sesión dura lo que la pestaña y se cierra a los 30 minutos sin uso.
- Sin código en línea ni bibliotecas de otros sitios, y no se puede abrir dentro de otra página.
### Base de datos
- Necesita `018_master.sql` (`prevision-datos`).
