---
title: "NIST Cybersecurity Framework 2.0 explicado: las 6 funciones, los perfiles y los niveles"
description: "Qué es el NIST CSF 2.0, cómo se organizan sus 6 funciones, 22 categorías y 106 subcategorías, qué son los perfiles y los niveles, y cómo se usa paso a paso."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "NIST", "NIST CSF", "marcos", "gestión de riesgos"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

## Resumen en 3 líneas

- El **NIST Cybersecurity Framework (CSF) 2.0** es un **marco** gratuito y voluntario, publicado por el NIST de Estados Unidos en febrero de 2024, para gestionar los riesgos de ciberseguridad.
- Organiza la ciberseguridad en **6 funciones**: Gobernar, Identificar, Proteger, Detectar, Responder y Recuperar.
- Se usa armando un **perfil actual** (dónde estoy) y un **perfil objetivo** (dónde quiero estar), y trabajando la diferencia.

## Para quién es

Para cualquier organización, de cualquier tamaño o sector, que quiera ordenar su ciberseguridad, y para quien trabaja en GRC o seguridad. Si todavía no tenés claros los conceptos de marco, estándar y control, leé primero [Qué es GRC](/articulos/que-es-grc/).

*Este artículo es el 3 de una serie sobre marcos y estándares: [ISO 27001](/articulos/iso-27001/), [ISO 27002](/articulos/iso-27002/), NIST CSF 2.0 y [PCI DSS](/articulos/pci-dss/).*

## Qué es el NIST CSF

El **NIST** (Instituto Nacional de Estándares y Tecnología) es un organismo del gobierno de Estados Unidos. En 2014 publicó la primera versión del Cybersecurity Framework, pensada para la infraestructura crítica de ese país. Con el tiempo lo empezaron a usar empresas de todo el mundo y de todos los tamaños.

En **febrero de 2024** salió la versión **2.0**, con dos cambios grandes:

- Dejó de estar enfocado solo en la infraestructura crítica y ahora se presenta como útil para **cualquier organización**.
- Agregó una sexta función: **Gobernar** (*Govern*).

### Por qué es un marco y no un estándar

El NIST CSF **no se certifica** y **no dice cómo** hacer cada cosa. Describe **resultados** que una organización debería lograr (por ejemplo, "los accesos se gestionan según el principio de mínimo privilegio") y deja que cada una decida cómo llegar, según su tamaño, sus riesgos y su presupuesto.

| | NIST CSF 2.0 | ISO/IEC 27001 |
| --- | --- | --- |
| **Tipo** | Marco | Estándar |
| **¿Se certifica?** | No | Sí |
| **¿Es gratuito?** | Sí | No, se compra |
| **Enfoque** | Resultados de ciberseguridad que lograr | Requisitos de un sistema de gestión |
| **Flexibilidad** | Muy alta | Alta, pero con requisitos obligatorios |

:::tip[No compiten: se complementan]
Muchas organizaciones usan el NIST CSF para **organizar y comunicar** su ciberseguridad, e ISO 27001 para **certificar** su sistema de gestión. Los controles de [ISO 27002](/articulos/iso-27002/) incluso tienen un atributo que los clasifica según las funciones del NIST.
:::

## Los tres componentes

El CSF 2.0 tiene tres partes:

1. **El núcleo** (*Core*): la lista de resultados de ciberseguridad, organizada en funciones, categorías y subcategorías.
2. **Los perfiles** (*Organizational Profiles*): sirven para describir dónde está la organización hoy y dónde quiere estar.
3. **Los niveles** (*Tiers*): describen qué tan maduras son las prácticas de gestión del riesgo.

## El núcleo: 6 funciones, 22 categorías y 106 subcategorías

El núcleo es una jerarquía:

```
FUNCIÓN        → el gran objetivo                  (6 en total)
  CATEGORÍA    → un área dentro de la función      (22 en total)
    SUBCATEGORÍA → un resultado concreto a lograr  (106 en total)
```

Cada subcategoría tiene un código. Por ejemplo, **PR.AA-01** es la subcategoría 1 de la categoría **AA** (gestión de identidades, autenticación y control de accesos) de la función **PR** (Proteger).

### Las 6 funciones

| Función | Código | Pregunta que responde | Ejemplos de lo que incluye |
| --- | --- | --- | --- |
| **Gobernar** | GV | ¿Quién decide, con qué estrategia y cómo se controla? | Contexto, estrategia de riesgos, roles, políticas, supervisión, riesgo de proveedores |
| **Identificar** | ID | ¿Qué tenemos y qué riesgos hay? | Inventario de activos, evaluación de riesgos, mejora |
| **Proteger** | PR | ¿Cómo evitamos que algo pase? | Accesos y autenticación, capacitación, seguridad de los datos, de las plataformas y de la infraestructura |
| **Detectar** | DE | ¿Cómo nos damos cuenta de que algo pasa? | Monitoreo continuo, análisis de eventos |
| **Responder** | RS | ¿Qué hacemos cuando pasa? | Gestión del incidente, análisis, comunicación, contención |
| **Recuperar** | RC | ¿Cómo volvemos a la normalidad? | Ejecución del plan de recuperación, comunicación |

Las funciones **no son pasos en orden**: el NIST aclara que se trabajan **al mismo tiempo y de forma continua**. **Gobernar** está en el centro porque define cómo se aplican las otras cinco.

### Las 22 categorías

| Función | Categorías |
| --- | --- |
| **Gobernar** (6) | Contexto organizacional · Estrategia de gestión del riesgo · Roles, responsabilidades y autoridades · Políticas · Supervisión · Gestión del riesgo de la cadena de suministro |
| **Identificar** (3) | Gestión de activos · Evaluación de riesgos · Mejora |
| **Proteger** (5) | Gestión de identidades, autenticación y control de accesos · Concientización y capacitación · Seguridad de los datos · Seguridad de las plataformas · Resiliencia de la infraestructura tecnológica |
| **Detectar** (2) | Monitoreo continuo · Análisis de eventos adversos |
| **Responder** (4) | Gestión de incidentes · Análisis de incidentes · Reporte y comunicación · Mitigación |
| **Recuperar** (2) | Ejecución del plan de recuperación · Comunicación de la recuperación |

:::important[Lo nuevo de la versión 2.0]
La función **Gobernar** incluye una categoría completa sobre el **riesgo de la cadena de suministro**: los proveedores y terceros. Es una respuesta a ataques que entraron a través de un proveedor, que hoy son de los más comunes.
:::

## Los perfiles: dónde estoy y dónde quiero estar

Un **perfil** describe la situación de ciberseguridad de una organización usando los resultados del núcleo. Hay dos tipos principales:

- **Perfil actual:** qué resultados del núcleo **ya logra** la organización hoy, y cómo.
- **Perfil objetivo:** qué resultados **quiere o necesita** lograr, según sus riesgos, sus obligaciones y su presupuesto.

La diferencia entre los dos es la **brecha**, y de ahí sale el **plan de acción**.

| Subcategoría (resumida) | Perfil actual | Perfil objetivo | Brecha | Acción |
| --- | --- | --- | --- | --- |
| Inventario de equipos y sistemas | Parcial, en una planilla desactualizada | Completo y actualizado cada trimestre | Faltan equipos y no hay responsable | Asignar responsable y herramienta de inventario |
| Autenticación de usuarios | Solo contraseña | MFA en todos los sistemas críticos | Sin MFA en el sistema de clientes | Activar MFA en 60 días |
| Plan de respuesta a incidentes | No existe | Plan escrito y probado una vez al año | No hay plan | Redactarlo y hacer un ejercicio de escritorio |

También existen los **perfiles comunitarios**: perfiles objetivo armados para un sector o un tipo de organización, que sirven como punto de partida.

## Los niveles: qué tan madura es la gestión

Los **niveles** (*Tiers*) describen el **rigor** con que la organización gestiona sus riesgos de ciberseguridad. Hay cuatro:

| Nivel | Nombre | Cómo se ve en la práctica |
| --- | --- | --- |
| **1** | Parcial | La seguridad se maneja caso por caso, reaccionando a los problemas |
| **2** | Informado por el riesgo | La dirección conoce los riesgos, pero las prácticas no están formalizadas en toda la organización |
| **3** | Repetible | Hay políticas aprobadas y procesos que se aplican siempre igual y se actualizan |
| **4** | Adaptativo | La organización mejora en forma continua y se adapta a amenazas nuevas a partir de lo que aprende |

:::warning[No todos tienen que llegar al nivel 4]
Los niveles no son una competencia. Una pyme puede tener como objetivo razonable el nivel 2 o 3. El nivel correcto depende de los riesgos, las obligaciones y los recursos de cada organización.
:::

## Cómo se usa, paso a paso

1. **Definir el alcance:** toda la organización o un área, un servicio o un sistema.
2. **Reunir información:** activos, riesgos conocidos, obligaciones legales y contractuales, políticas existentes.
3. **Armar el perfil actual:** recorrer las subcategorías y anotar qué se cumple y cómo.
4. **Armar el perfil objetivo:** decidir qué resultados hacen falta y con qué prioridad.
5. **Analizar la brecha** y armar un **plan de acción** con responsables, plazos y presupuesto.
6. **Implementar** y **medir** el avance.
7. **Repetir** el ciclo periódicamente.

### Herramientas que da el NIST

El NIST publica, gratis, recursos para aplicar el marco:

- **Ejemplos de implementación:** ideas concretas de cómo lograr cada subcategoría (hay 363).
- **Referencias informativas:** cruces entre cada subcategoría y otras normas, como ISO 27001 o NIST SP 800-53.
- **Guías de inicio rápido:** guías cortas para empezar, incluida una para pequeñas empresas.
- **Herramienta de referencia en línea** para explorar y descargar el núcleo.

## Errores comunes

- **Tratarlo como una checklist de 106 puntos.** Son resultados para priorizar, no casilleros para tildar todos.
- **Saltarse la función Gobernar.** Sin roles, estrategia y supervisión, el resto no se sostiene.
- **Definir un perfil objetivo imposible** para el presupuesto disponible.
- **Hacerlo una vez y olvidarlo.** El marco está pensado para repetirse.

## Resumen

- El NIST CSF 2.0 es un **marco gratuito y voluntario** para gestionar el riesgo de ciberseguridad. **No se certifica.**
- Tiene **6 funciones**, **22 categorías** y **106 subcategorías** de resultados.
- **Gobernar** es la función nueva y central de la versión 2.0.
- Se usa comparando un **perfil actual** con un **perfil objetivo** y cerrando la brecha.
- Los **niveles 1 a 4** describen qué tan madura es la gestión del riesgo.

## Fuentes

- [NIST: The NIST Cybersecurity Framework (CSF) 2.0 (CSWP 29)](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf)
- [NIST: CSF 2.0 Resource & Overview Guide (SP 1299)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.pdf)
- [NIST: preguntas frecuentes del Cybersecurity Framework](https://www.nist.gov/cyberframework/faqs)
- [The Register: el NIST publica el CSF 2.0](https://www.theregister.com/2024/02/27/nist_cybersecurity_framework_2/)
