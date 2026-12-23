---
title: "ISO/IEC 27002 explicada: la guía para implementar los controles de seguridad"
description: "Qué es ISO/IEC 27002, en qué se diferencia de ISO 27001, cómo se organizan sus 93 controles, qué son los cinco atributos y cuáles son los 11 controles nuevos de la versión 2022."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "ISO 27002", "ISO 27001", "controles", "estándares"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

Si ISO 27001 dice qué tiene que existir para gestionar la seguridad, ISO 27002 explica cómo aplicar cada control en la práctica. Es la norma que más sirve cuando hay que bajar un control a tierra, y la que más confusión genera, porque se la suele mezclar con ISO 27001.

## Para quién es

Para quien tiene que **implementar** controles de seguridad (responsables de IT, analistas, consultores) y para quien prepara una auditoría ISO 27001. Te conviene haber leído antes el artículo sobre [ISO/IEC 27001](/articulos/iso-27001/).

*Este artículo es el 2 de una serie sobre marcos y estándares: [ISO 27001](/articulos/iso-27001/), ISO 27002, [NIST CSF 2.0](/articulos/nist-csf-2/) y [PCI DSS](/articulos/pci-dss/).*

## Qué es ISO/IEC 27002

ISO/IEC 27002 es un **código de buenas prácticas** para los controles de seguridad de la información. Su versión actual se publicó el **15 de febrero de 2022**.

Para cada control, la norma explica qué es, para qué sirve y cómo se implementa. Es el "manual de instrucciones" de los controles del anexo A de ISO 27001.

### La diferencia con ISO 27001

Es la confusión más común, así que vale la pena dejarlo claro:

| | ISO/IEC 27001 | ISO/IEC 27002 |
| --- | --- | --- |
| Qué es | Requisitos para un sistema de gestión (SGSI) | Guía de implementación de controles |
| Pregunta que responde | ¿Qué tiene que existir para gestionar la seguridad? | ¿Cómo se aplica cada control? |
| ¿Se certifica? | Sí | No |
| Controles | Los lista en el anexo A, en una línea cada uno | Los explica en detalle, con guía de implementación |
| Lenguaje | "La organización debe…" (obligatorio para certificar) | "Se recomienda…" (orientativo) |

Los dos documentos tienen **los mismos 93 controles, con la misma numeración**. Por eso se usan juntos: el control A.8.13 de ISO 27001 ("Copias de seguridad de la información") es el control 8.13 de ISO 27002, donde está explicado cómo hacerlo.

## Cómo está organizado

### Cuatro temas

En la versión 2013 había 14 dominios. En 2022 se reorganizaron en **cuatro temas**, con un criterio simple: ¿el control trata sobre la organización, las personas, el espacio físico o la tecnología?

| Tema | Cláusula | Cantidad | Ejemplos |
| --- | --- | --- | --- |
| Organizacionales | 5 | 37 | Políticas, roles, inventario de activos, clasificación de la información, proveedores, incidentes, continuidad |
| De personas | 6 | 8 | Verificación de antecedentes, términos de contratación, concientización, teletrabajo |
| Físicos | 7 | 14 | Perímetros de seguridad, control de entrada, escritorio y pantalla limpios, protección de equipos |
| Tecnológicos | 8 | 34 | Accesos privilegiados, autenticación, malware, vulnerabilidades, backups, logs, redes, cifrado, desarrollo seguro |

### Cómo es cada control por dentro

Cada control de ISO 27002 sigue la misma estructura:

1. **Título:** el nombre corto del control.
2. **Tabla de atributos:** sus cinco atributos (los vemos abajo).
3. **Control:** qué se debe hacer, en una o dos oraciones.
4. **Propósito:** por qué existe el control.
5. **Guía:** cómo implementarlo. Es la parte más útil.
6. **Otra información:** aclaraciones, referencias a otras normas, ejemplos.

Por ejemplo, el control **8.13 Copias de seguridad de la información** explica, entre otras cosas, que hay que definir una política de backups, que las copias tienen que **probarse** con restauraciones y que deberían guardarse en un lugar distinto al de los sistemas originales.

## Los cinco atributos

La gran novedad de 2022 es que cada control tiene **cinco atributos**. Sirven para **filtrar y ordenar** los controles según lo que necesites mirar. Es como ponerles etiquetas.

| Atributo | Qué indica | Valores posibles |
| --- | --- | --- |
| Tipo de control | Cuándo actúa frente a un incidente | Preventivo, Detectivo, Correctivo |
| Propiedades de la información | Qué protege | Confidencialidad, Integridad, Disponibilidad |
| Conceptos de ciberseguridad | En qué etapa de la ciberseguridad se ubica | Identificar, Proteger, Detectar, Responder, Recuperar |
| Capacidades operativas | Qué área de trabajo lo lleva adelante | 15 capacidades, por ejemplo: gobierno, gestión de activos, gestión de identidades y accesos, continuidad, seguridad de proveedores |
| Dominios de seguridad | En qué gran dominio se ubica | Gobierno y ecosistema, Protección, Defensa, Resiliencia |

:::tip[Para qué sirven en la práctica]
Con los atributos podés armar distintas vistas de los mismos controles. Por ejemplo:
- El equipo de un SOC puede filtrar solo los controles **detectivos**.
- Quien prepara un plan de continuidad puede filtrar los que protegen la **disponibilidad**.
- Quien trabaja con NIST puede ordenar los controles según **Identificar, Proteger, Detectar, Responder y Recuperar**, que coinciden con las funciones del [NIST CSF](/articulos/nist-csf-2/).
:::

## Los 11 controles nuevos de 2022

De los 93 controles, **11 son nuevos**. Muestran cómo cambiaron las amenazas y la tecnología desde 2013:

| Control | Nombre | Qué cubre, en simple |
| --- | --- | --- |
| 5.7 | Inteligencia de amenazas | Recolectar y analizar información sobre amenazas para anticiparse |
| 5.23 | Seguridad en servicios en la nube | Reglas para contratar, usar y dejar servicios en la nube |
| 5.30 | Preparación de las TIC para la continuidad del negocio | Que la tecnología esté lista para seguir funcionando ante una crisis |
| 7.4 | Monitoreo de seguridad física | Vigilar los espacios físicos (cámaras, alarmas, sensores) |
| 8.9 | Gestión de la configuración | Definir y controlar configuraciones seguras de los sistemas |
| 8.10 | Eliminación de información | Borrar la información de forma segura cuando ya no se necesita |
| 8.11 | Enmascaramiento de datos | Ocultar datos sensibles (por ejemplo, mostrar solo los últimos dígitos) |
| 8.12 | Prevención de fuga de datos | Detectar y evitar que la información salga sin permiso |
| 8.16 | Actividades de monitoreo | Vigilar redes y sistemas para detectar comportamientos anómalos |
| 8.23 | Filtrado web | Bloquear el acceso a sitios maliciosos |
| 8.28 | Codificación segura | Aplicar buenas prácticas de seguridad al programar |

Además, **24 controles** de la versión anterior se fusionaron y **58** se revisaron.

## Cómo se usa en la práctica

ISO 27002 se usa en tres momentos:

1. **Al elegir controles.** Después de evaluar los riesgos, la guía ayuda a entender qué hace cada control y si sirve para tratar un riesgo concreto. El resultado va a la declaración de aplicabilidad de ISO 27001.
2. **Al implementar.** La sección "Guía" de cada control funciona como lista de lo que hay que tener en cuenta.
3. **Al auditar.** Los auditores internos la usan para saber qué buscar y qué evidencia pedir.

### Ejemplo: del riesgo al control

Una pyme detecta este riesgo: *"Un empleado que dejó la empresa conserva su usuario y entra al sistema de clientes"*.

1. Busca en ISO 27002 los controles relacionados: **5.18 Derechos de acceso** y **6.5 Responsabilidades después de la finalización o el cambio de empleo**.
2. Lee la guía de cada uno: dar de baja los accesos al terminar la relación laboral, revisar los permisos periódicamente y dejarlo registrado.
3. Implementa un procedimiento de baja con un checklist y una revisión trimestral de usuarios activos.
4. En la declaración de aplicabilidad marca esos controles como aplicables y justifica con el riesgo.
5. Guarda la evidencia: las actas de las revisiones trimestrales y los tickets de baja.

:::warning[No es una lista para cumplir de punta a punta]
ISO 27002 no pide que apliques los 93 controles tal cual. Es una guía de referencia: se toma lo que sirve para tus riesgos y se adapta al tamaño y la realidad de la organización.
:::

## Un ejemplo con mi auditor de Windows

Mi auditor de seguridad para Windows, escrito en Python, revisa configuraciones de un equipo. Muchos de esos chequeos se corresponden con controles de ISO 27002:

- La detección del antivirus y del estado de sus firmas se relaciona con el control **8.7 Protección contra el malware**.
- La revisión de la política de contraseñas (longitud mínima y vencimiento) y del bloqueo de cuenta por intentos fallidos se relaciona con **5.17 Información de autenticación** y **8.5 Autenticación segura**.
- La búsqueda de servicios inseguros, como Telnet o FTP, se relaciona con **8.9 Gestión de la configuración**.
- La verificación del registro de eventos y de agentes de SIEM se relaciona con **8.15 Registros** y **8.16 Actividades de monitoreo**.
- El chequeo de la sincronización de hora se relaciona con **8.17 Sincronización de relojes**: sin una hora correcta, los registros de distintos equipos no se pueden comparar en una investigación.

La herramienta no reemplaza una auditoría, pero muestra algo importante: un control de la norma se puede traducir en una verificación concreta y repetible, que deja evidencia.

## Otras normas de la familia

ISO 27002 tiene "hermanas" que la adaptan a contextos específicos. Las más conocidas son:

- **ISO/IEC 27017:** controles para servicios en la nube.
- **ISO/IEC 27018:** protección de datos personales en la nube.
- **ISO/IEC 27701:** extensión para gestionar la privacidad.

## Fuentes

- [ISO: ISO/IEC 27002:2022 Information security controls](https://www.iso.org/standard/75652.html)
- [Cloud Security Alliance: ISO/IEC 27002:2022, entendiendo la actualización](https://cloudsecurityalliance.org/blog/2022/02/23/iso-iec-27002-2022-understanding-the-update)
- [EY: qué significa la actualización de ISO 27002:2022](https://www.ey.com/en_be/technical/financial-services/financial-services-alerts/what-does-the-updated-iso-27002-2022-mean-for-you)
- [BSI: qué cambió en ISO/IEC 27001:2022 (infografía)](https://www.bsigroup.com/globalassets/localfiles/pl-pl/ISO%2027001/bsi-isoiec-27001-changes-infographic.pdf)
