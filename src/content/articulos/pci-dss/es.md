---
title: "PCI DSS explicado: el estándar de seguridad para datos de tarjetas"
description: "Qué es PCI DSS, a quién le aplica, cuáles son sus 12 requisitos y 6 objetivos, qué cambió con la versión 4.0.1, cómo se valida el cumplimiento y cómo reducir el alcance."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "PCI DSS", "pagos", "tarjetas", "cumplimiento", "estándares"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

PCI DSS es el estándar con el que más trabajé en la práctica: mi auditor de seguridad para Windows lo armé tomando como referencia varios de sus requisitos. En este artículo explico a quién le aplica, qué pide y cómo se valida, y más abajo cuento cómo lo usé en mis proyectos.

## Para quién es

Para comercios, fintechs, procesadores de pago y proveedores de tecnología que manejan pagos con tarjeta, y para quien trabaja en GRC o seguridad en esos sectores.

*Este artículo es el 4 de una serie sobre marcos y estándares: [ISO 27001](/articulos/iso-27001/), [ISO 27002](/articulos/iso-27002/), [NIST CSF 2.0](/articulos/nist-csf-2/) y PCI DSS.*

## Qué es PCI DSS

**PCI DSS** significa *Payment Card Industry Data Security Standard*: estándar de seguridad de datos para la industria de tarjetas de pago. Lo administra el **PCI Security Standards Council (PCI SSC)**, una organización creada por las principales marcas de tarjetas: American Express, Discover, JCB, Mastercard y Visa.

Su objetivo es uno solo: **proteger los datos de las tarjetas** para evitar fraudes.

### Qué datos protege

PCI DSS protege los **datos de cuenta**, que se dividen en dos grupos:

| Grupo | Qué incluye | ¿Se puede guardar? |
| --- | --- | --- |
| Datos del titular | Número de tarjeta (PAN), nombre del titular, fecha de vencimiento, código de servicio | Sí, pero protegidos (el PAN, ilegible: cifrado, truncado o tokenizado) |
| Datos sensibles de autenticación | Datos completos de la banda magnética o el chip, código de seguridad (CVV/CVC), PIN | No se pueden guardar después de autorizar el pago |

:::danger[El código de seguridad nunca se guarda]
El código de 3 o 4 dígitos de la tarjeta (CVV o CVC) **no puede almacenarse** después de la autorización, ni siquiera cifrado. Guardarlo "para la próxima compra" es un incumplimiento grave.
:::

### A quién le aplica

A **cualquier organización** que guarde, procese o transmita datos de tarjetas, sin importar su tamaño ni la cantidad de transacciones. También a los **proveedores de servicios** que pueden afectar la seguridad de esos datos, como un hosting o un desarrollador de la plataforma de pagos.

### Por qué es obligatorio si no es una ley

PCI DSS es un **estándar de la industria**, no una ley. Se vuelve obligatorio por **contrato**: para aceptar tarjetas, un comercio firma un acuerdo con un banco adquirente o un procesador, y ese acuerdo exige cumplir PCI DSS. Si no se cumple, puede haber multas contractuales, aumento de costos o la pérdida de la posibilidad de aceptar tarjetas.

## Los 12 requisitos y los 6 objetivos

| Objetivo | Requisito |
| --- | --- |
| 1. Construir y mantener redes y sistemas seguros | 1. Instalar y mantener controles de seguridad de red |
| | 2. Aplicar configuraciones seguras a todos los componentes del sistema |
| 2. Proteger los datos de cuenta | 3. Proteger los datos de cuenta almacenados |
| | 4. Proteger los datos del titular con criptografía fuerte cuando se transmiten por redes públicas |
| 3. Mantener un programa de gestión de vulnerabilidades | 5. Proteger todos los sistemas y redes contra el software malicioso |
| | 6. Desarrollar y mantener sistemas y software seguros |
| 4. Implementar medidas fuertes de control de acceso | 7. Restringir el acceso a los datos según la necesidad de conocerlos |
| | 8. Identificar a los usuarios y autenticar el acceso |
| | 9. Restringir el acceso físico a los datos del titular |
| 5. Monitorear y probar las redes regularmente | 10. Registrar y monitorear todo el acceso a los sistemas y a los datos del titular |
| | 11. Probar la seguridad de los sistemas y las redes regularmente |
| 6. Mantener una política de seguridad de la información | 12. Respaldar la seguridad de la información con políticas y programas organizacionales |

Cada uno de estos 12 requisitos se divide en **muchos subrequisitos** más concretos, con su forma de evaluación.

## El entorno de datos del titular (CDE) y el alcance

El **CDE** (*Cardholder Data Environment*) es el conjunto de personas, procesos y tecnologías que guardan, procesan o transmiten datos de tarjetas, **más todo lo que está conectado a ellos** o puede afectar su seguridad.

Todo lo que está en el CDE entra en el **alcance** de PCI DSS y tiene que cumplir los requisitos. Por eso, una de las estrategias más importantes es **reducir el alcance**:

- **Segmentar la red:** separar los sistemas de pago del resto, para que la red de oficina no quede dentro del CDE.
- **Tercerizar el pago:** usar una pasarela de pagos o una página de pago alojada por un proveedor certificado, para que los datos de la tarjeta **nunca pasen** por los sistemas propios.
- **Tokenizar:** reemplazar el número de la tarjeta por un código (*token*) que no sirve fuera del sistema de pagos.
- **No guardar lo que no se necesita.**

:::tip[Menos datos, menos alcance]
Un comercio online que usa una página de pago de un proveedor certificado puede reducir muchísimo su alcance. Pero ojo: **no lo elimina**. Sigue teniendo que proteger su sitio web, porque si un atacante modifica la página, puede redirigir a los clientes o robar los datos antes de que lleguen al proveedor.
:::

## Qué cambió con la versión 4.0 y 4.0.1

- **PCI DSS v4.0** se publicó en **marzo de 2022** y reemplazó a la v3.2.1, que se retiró el 31 de marzo de 2024.
- **PCI DSS v4.0.1** se publicó en **junio de 2024** como una revisión menor (correcciones y aclaraciones, sin requisitos nuevos). Desde el 31 de diciembre de 2024 es la **única versión vigente**.
- La v4.0 trajo **64 requisitos nuevos**, de los cuales **51** fueron "con fecha futura": eran buenas prácticas hasta el **31 de marzo de 2025** y desde entonces son **obligatorios**.

Algunos de los cambios más importantes:

- **MFA para todo acceso al CDE**, no solo para el acceso remoto o de administradores.
- **Contraseñas de al menos 12 caracteres** (con complejidad), cuando se usan contraseñas.
- **Revisión automatizada de logs** en lugar de manual.
- **Protección contra el *skimming* digital** en sitios de comercio electrónico: controlar los scripts que se cargan en la página de pago y detectar cambios no autorizados (requisitos 6.4.3 y 11.6.1).
- **Análisis de riesgos específicos** para justificar ciertas frecuencias, como cada cuánto hacer una tarea.
- **Enfoque personalizado:** además del enfoque tradicional (cumplir el requisito tal como está escrito), las organizaciones maduras pueden cumplir el **objetivo** de un requisito con un control propio, siempre que demuestren que funciona.

El PCI SSC ya empezó a trabajar en la próxima versión del estándar: entre el 3 de junio y el 20 de julio de 2026 abrió una consulta (*request for comments*) sobre la versión 4.0.1 para recibir opiniones de la industria.

## Cómo se valida el cumplimiento

No todas las organizaciones se validan igual. Las marcas de tarjetas definen **niveles** según la cantidad de transacciones por año, y el nivel decide cómo se demuestra el cumplimiento.

| Herramienta | Qué es | Quién la usa en general |
| --- | --- | --- |
| SAQ (cuestionario de autoevaluación) | Un cuestionario que la propia organización completa. Hay distintos tipos según cómo se procesan los pagos | Comercios con menos transacciones |
| ROC (informe de cumplimiento) | Un informe detallado de una auditoría en el lugar | Comercios y proveedores con muchas transacciones |
| QSA (asesor de seguridad calificado) | Un auditor externo certificado por el PCI SSC, que hace el ROC | Lo contratan las organizaciones que necesitan un ROC |
| ASV (proveedor de escaneo aprobado) | Una empresa aprobada que escanea las vulnerabilidades externas cada trimestre | Las organizaciones con sistemas expuestos a internet en el alcance |
| AOC (declaración de cumplimiento) | El documento que resume y firma el resultado de la evaluación | Todas: es lo que se entrega al banco o a los clientes |

El cumplimiento se valida **todos los años**, pero PCI DSS pide que la seguridad se mantenga **todo el tiempo**, no solo el día de la evaluación.

## Cómo lo usé en mis proyectos

**En mi auditor de seguridad para Windows.** La herramienta, escrita en Python, revisa la configuración de un equipo y marca qué cumple y qué no, tomando como referencia requisitos de PCI DSS. Por ejemplo:

- **2.2.2:** cuentas predeterminadas habilitadas, como la de invitado.
- **2.2.4:** servicios inseguros instalados o en ejecución, como Telnet o FTP.
- **5.2.1:** que haya un antivirus activo y con las firmas actualizadas.
- **8.3.6 y 8.3.4:** la longitud mínima de las contraseñas y el bloqueo de la cuenta tras varios intentos fallidos.
- **8.2.8:** que la pantalla se bloquee sola tras un tiempo de inactividad.
- **10.2.1 y 10.6.1:** que el registro de eventos funcione y que la hora del equipo esté sincronizada.

Genera un informe en TXT y CSV con la evidencia de cada chequeo. Al correrlo en un equipo personal aparecen varios "no cumple" (por ejemplo, una longitud mínima de contraseña en 0), y eso es justamente lo útil: muestra la distancia entre una configuración por defecto y lo que pide el estándar.

**En mi Risk Assessment de NovaPay.** El riesgo más alto de la fintech ficticia era la exposición de datos de tarjetas en su entorno de datos del titular (CDE). Con controles alineados a PCI DSS, como la tokenización del número de tarjeta, el MFA y el monitoreo de logs, el riesgo bajó de 15 a 10.

## Cómo se relaciona con otros estándares

- **ISO 27001:** un SGSI certificado ayuda mucho, pero **no reemplaza** a PCI DSS. Muchas organizaciones usan los dos: ISO 27001 para gestionar la seguridad de toda la empresa y PCI DSS para el entorno de pagos.
- **NIST CSF:** se puede usar para organizar el programa de seguridad, y PCI DSS como requisito específico dentro del área de pagos.
- **Leyes de protección de datos:** PCI DSS no es una ley de privacidad, pero cumplirlo ayuda a proteger datos personales y financieros.

## Errores comunes

- **Creer que por usar un procesador de pagos "no aplica".** Aplica, aunque el alcance sea menor.
- **Guardar el código de seguridad** o los datos completos de la tarjeta en logs, planillas o mails.
- **No segmentar la red**, lo que mete a toda la empresa dentro del alcance.
- **Cumplir solo el día de la auditoría.** Los incidentes suelen pasar entre una evaluación y la siguiente.
- **Olvidarse del sitio web en el comercio electrónico**, donde hoy ocurren muchos robos de datos de tarjetas.

## Resumen

- PCI DSS protege los **datos de tarjetas** y aplica a quien los **guarda, procesa o transmite**.
- Es obligatorio por **contrato** con los bancos y procesadores, no por ley.
- Tiene **12 requisitos** en **6 objetivos**. La versión vigente es la **4.0.1** y todos sus requisitos son obligatorios desde el **31 de marzo de 2025**.
- **Reducir el alcance** (segmentar, tercerizar, tokenizar y no guardar datos de más) es la estrategia más efectiva.
- Se valida cada año con un **SAQ** o un **ROC**, según el nivel de la organización.

## Fuentes

- [PCI Security Standards Council: PCI DSS v4.0.1 publicado](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1)
- [PCI Security Standards Council: los requisitos con fecha futura de PCI DSS v4.x](https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x)
- [PCI Security Standards Council: guía de los requisitos de comercio electrónico vigentes desde marzo de 2025](https://blog.pcisecuritystandards.org/coffee-with-the-council-podcast-guidance-for-pci-dss-e-commerce-requirements-effective-after-31-march-2025)
- [PCI Security Standards Council: consulta (RFC) sobre PCI DSS v4.0.1, junio de 2026](https://blog.pcisecuritystandards.org/request-for-comments-pci-data-security-standard-pci-dss-v4.0.1)
- [SecurityMetrics: guía de los nuevos requisitos de PCI DSS 4.0.1](https://www.securitymetrics.com/blog/a-guide-to-new-requirements-in-pci-dss-4-0-1)
- [SecureTrust: los requisitos de PCI DSS 4.0.1](https://www.securetrust.com/blog/pci-4-0-requirements)
