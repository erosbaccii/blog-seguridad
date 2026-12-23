---
title: "ISO/IEC 27001 explicada: qué es, cómo funciona y cómo se certifica"
description: "Qué es ISO/IEC 27001, qué es un SGSI, cómo se estructuran sus cláusulas y su anexo A, qué es la declaración de aplicabilidad y cómo es el proceso de certificación."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "ISO 27001", "SGSI", "certificación", "auditoría", "estándares"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

ISO/IEC 27001 es el estándar internacional de seguridad de la información más conocido, y uno de los marcos que usé como referencia en mi proyecto de Risk Assessment de una fintech ficticia. Acá explico qué pide, cómo se organiza y cómo se llega a la certificación, con una sección más abajo sobre cómo apliqué parte de su lógica en ese proyecto.

## Para quién es

Para quien trabaja o quiere trabajar en GRC o seguridad, y para empresas que evalúan certificarse o a las que un cliente les pide la certificación. Si todavía no tenés claros los conceptos de riesgo, control o evidencia, te conviene leer primero [Qué es GRC](/articulos/que-es-grc/).

*Este artículo es el 1 de una serie sobre marcos y estándares: ISO 27001, [ISO 27002](/articulos/iso-27002/), [NIST CSF 2.0](/articulos/nist-csf-2/) y [PCI DSS](/articulos/pci-dss/).*

## Qué es ISO/IEC 27001

ISO/IEC 27001 es un **estándar** publicado por ISO (la Organización Internacional de Normalización) y la IEC (la Comisión Electrotécnica Internacional). Su versión actual es la de **2022**, y su nombre completo es *Seguridad de la información, ciberseguridad y protección de la privacidad — Sistemas de gestión de seguridad de la información — Requisitos*.

Lo importante está en la última palabra: **requisitos**. ISO 27001 no te dice qué firewall comprar. Te dice **qué tiene que existir** en la organización para que la seguridad se gestione bien: quién decide, cómo se evalúan los riesgos, cómo se eligen los controles, cómo se mide y cómo se mejora.

### Qué es un SGSI

**SGSI** significa **Sistema de Gestión de Seguridad de la Información** (en inglés, ISMS). Es el conjunto de políticas, procesos, roles, controles y registros con los que una organización protege su información y la mejora con el tiempo.

Un SGSI busca proteger tres propiedades de la información:

| Propiedad | Qué significa | Ejemplo de lo que la rompe |
| --- | --- | --- |
| Confidencialidad | Que solo acceda quien tiene permiso | Una filtración de la base de clientes |
| Integridad | Que la información sea correcta y no se altere sin permiso | Alguien modifica los precios en el sistema |
| Disponibilidad | Que la información esté accesible cuando se necesita | Un ransomware deja el sistema fuera de servicio |

:::tip[Un sistema de gestión, no un proyecto]
Un SGSI no se "termina". Es un ciclo que se repite: se planifica, se implementa, se revisa y se mejora. Por eso ISO 27001 pide auditorías internas y revisiones de la dirección periódicas.
:::

## Por qué la piden las empresas

- **Ordena la seguridad.** Obliga a pasar de acciones sueltas a un sistema con responsables, riesgos medidos y evidencia.
- **Genera confianza.** Un certificado emitido por un tercero independiente es una forma reconocida en todo el mundo de mostrar que la seguridad se gestiona en serio.
- **Abre puertas comerciales.** Muchos clientes grandes, bancos y licitaciones la piden a sus proveedores.
- **Ayuda con otras obligaciones.** Un SGSI bien armado facilita cumplir leyes como la de protección de datos personales, porque ya tiene inventario de información, controles y registros.

## Cómo está estructurada

La norma tiene dos grandes partes.

### Parte 1: las cláusulas 4 a 10 (obligatorias)

Las cláusulas 0 a 3 son introductorias (alcance, referencias y términos). Las que importan son de la **4 a la 10**: son los requisitos contra los que se certifica. Ninguna se puede excluir.

| Cláusula | Tema | Qué pide, en simple |
| --- | --- | --- |
| 4 | Contexto de la organización | Entender la organización, quiénes son las partes interesadas (clientes, reguladores, empleados) y definir el alcance del SGSI |
| 5 | Liderazgo | Que la dirección se comprometa, apruebe la política de seguridad y asigne roles y responsabilidades |
| 6 | Planificación | Definir cómo se evalúan y tratan los riesgos, y fijar objetivos de seguridad medibles |
| 7 | Apoyo | Recursos, personas competentes y concientizadas, comunicación y documentación controlada |
| 8 | Operación | Ejecutar lo planificado: hacer las evaluaciones de riesgos y aplicar el plan de tratamiento |
| 9 | Evaluación del desempeño | Medir, hacer auditorías internas y que la dirección revise el sistema |
| 10 | Mejora | Corregir las no conformidades y mejorar continuamente |

:::important[El alcance define todo]
El **alcance** (cláusula 4) dice qué parte de la organización cubre el SGSI: puede ser toda la empresa o solo un servicio, una sede o un área. Un certificado ISO 27001 vale **solo para el alcance declarado**. Por eso, cuando un proveedor dice "estamos certificados", conviene preguntar: ¿certificados en qué alcance?
:::

### Parte 2: el anexo A (los controles de referencia)

El anexo A lista **93 controles** organizados en **cuatro temas**:

| Tema | Cantidad | Ejemplos |
| --- | --- | --- |
| Organizacionales (A.5) | 37 | Políticas, gestión de activos, control de accesos, proveedores, gestión de incidentes |
| De personas (A.6) | 8 | Verificación de antecedentes, concientización, teletrabajo, reporte de eventos |
| Físicos (A.7) | 14 | Perímetros, control de entrada, protección de equipos, escritorio limpio |
| Tecnológicos (A.8) | 34 | Gestión de accesos privilegiados, malware, backups, registros (logs), cifrado, desarrollo seguro |

Antes, en la versión 2013, eran 114 controles en 14 dominios. En 2022 se agruparon en 93, y 11 de ellos son nuevos (por ejemplo, inteligencia de amenazas, seguridad en servicios en la nube y prevención de fuga de datos).

**No hay que aplicar los 93.** Se eligen los que hacen falta según los riesgos encontrados. El detalle de cómo implementar cada control está en otra norma, la [ISO/IEC 27002](/articulos/iso-27002/).

## La declaración de aplicabilidad (SoA)

La **declaración de aplicabilidad** (en inglés, *Statement of Applicability* o SoA) es uno de los documentos más importantes del SGSI. Es una tabla que recorre **los 93 controles** del anexo A y dice, para cada uno:

- Si se **aplica** o no.
- **Por qué** se incluye o se excluye.
- Si ya está **implementado**.

| Control | ¿Aplica? | Justificación | Estado |
| --- | --- | --- | --- |
| A.5.15 Control de acceso | Sí | Riesgo de acceso no autorizado a la base de clientes | Implementado |
| A.7.4 Monitoreo de seguridad física | Sí | Hay una sala con servidores propios | En implementación |
| A.8.28 Codificación segura | No | La empresa no desarrolla software propio | No aplica |

El auditor usa la SoA para entender qué decidió la organización y por qué, y después pide evidencia de que lo declarado como implementado realmente funciona.

## Cómo se implementa, paso a paso

Un camino típico para una organización que empieza:

1. **Compromiso de la dirección.** Sin apoyo de la dirección no hay presupuesto, roles ni prioridad.
2. **Definir el alcance.** Qué procesos, sedes, sistemas y personas entran en el SGSI.
3. **Análisis de brechas.** Comparar cómo está hoy la organización contra los requisitos de la norma.
4. **Política de seguridad y roles.** La dirección aprueba la política y se asignan responsables.
5. **Metodología de riesgos.** Definir cómo se van a identificar, analizar y evaluar los riesgos, y con qué criterios.
6. **Evaluación y tratamiento de riesgos.** Hacer el análisis y armar el plan de tratamiento.
7. **Declaración de aplicabilidad.** Elegir los controles del anexo A y justificar cada decisión.
8. **Implementar los controles** y capacitar a las personas.
9. **Medir y auditar.** Definir indicadores, hacer una auditoría interna y una revisión por la dirección.
10. **Corregir** lo que se encuentre y recién entonces pedir la auditoría de certificación.

### Los documentos que no pueden faltar

La norma pide **información documentada**. Entre los documentos y registros que un auditor espera encontrar están:

- El **alcance** del SGSI.
- La **política de seguridad** de la información.
- La **metodología** de evaluación y tratamiento de riesgos.
- Los **resultados** de la evaluación de riesgos y el **plan de tratamiento**.
- La **declaración de aplicabilidad**.
- Los **objetivos** de seguridad.
- La **evidencia de competencia** de las personas (capacitaciones, formación).
- Los resultados del **monitoreo y la medición**.
- El **programa y los resultados de las auditorías internas**.
- Los resultados de la **revisión por la dirección**.
- Las **no conformidades** y las **acciones correctivas**.

## Cómo lo apliqué en un proyecto

En mi proyecto de portafolio **NovaPay** (una fintech ficticia con pasarela de pagos y billetera digital) hice una evaluación de riesgos completa siguiendo la lógica que pide ISO 27001 en sus cláusulas de planificación y operación:

1. **Contexto:** definí el negocio, sus activos críticos (la pasarela de pagos, el portal de clientes, el entorno de datos de tarjetas, la nube y el datacenter propio) y las normas que le aplican.
2. **Metodología:** usé una matriz de 5 × 5 de probabilidad por impacto, con tres bandas (bajo, medio y alto) y un apetito de riesgo medio: el riesgo residual podía quedar, como máximo, en 12.
3. **Identificación y valoración:** registré 10 riesgos técnicos, operativos y de cumplimiento, y valoré cada uno dos veces: inherente (sin controles) y residual (con controles).
4. **Tratamiento:** elegí controles para cada riesgo, armé un plan de tratamiento y definí indicadores KPI y KRI.
5. **Reporte:** cerré con un reporte ejecutivo pensado para que la dirección tome decisiones.

Dos cosas que me dejó el ejercicio:

- El riesgo más alto, la exposición de datos de tarjetas, bajó de 15 a 10 con controles como cifrado y tokenización, MFA, segregación de funciones y monitoreo de logs. El impacto siguió siendo alto: los controles preventivos bajan la probabilidad, no la gravedad de una filtración.
- El phishing al personal quedó con un residual de 9, de los más altos. La capacitación lo reduce, pero no lo elimina, y me pareció más honesto reflejarlo así.

Podés ver el proyecto en la sección [Proyectos](/proyectos/).

## Cómo es la certificación

La certificación la hace un **organismo de certificación** acreditado, que es independiente de la organización. El ciclo dura **tres años**:

| Momento | Auditoría | Qué se revisa |
| --- | --- | --- |
| Año 1 | Etapa 1 | La documentación y si la organización está lista para la auditoría |
| Año 1 | Etapa 2 | Que el SGSI esté implementado y funcione en la práctica |
| Años 2 y 3 | Auditorías de seguimiento | Que el sistema se mantenga y los controles sigan funcionando |
| Año 3 | Recertificación | Una nueva auditoría completa para renovar el certificado |

Si el auditor encuentra **no conformidades mayores** (por ejemplo, que no se hizo la revisión por la dirección o que no hay evaluación de riesgos), el certificado no se emite hasta que se corrijan. Las **no conformidades menores** se corrigen con un plan de acción.

:::warning[Lo que más se falla no es lo técnico]
En las auditorías, muchas veces fallan los requisitos de **gestión**: una revisión por la dirección que no se hizo, una auditoría interna incompleta o riesgos que no se actualizaron. Un control técnico que falta suele pesar menos que un sistema de gestión que no funciona.
:::

### La versión 2022 y la transición

La versión 2022 reemplazó a la de 2013. Los organismos de certificación tenían que pasar a todos sus clientes a la nueva versión antes del **31 de octubre de 2025**. Además, en 2024 se publicó una enmienda que pide considerar el **cambio climático** como parte del contexto de la organización (cláusulas 4.1 y 4.2).

## Errores comunes

- **Tratarla como un trámite de papeles.** Documentos lindos sin controles reales no pasan una auditoría de etapa 2.
- **Elegir un alcance demasiado grande** al principio. Es mejor empezar por un servicio crítico y ampliar después.
- **Copiar la declaración de aplicabilidad de otra empresa.** Las justificaciones tienen que salir de los riesgos propios.
- **No involucrar a la dirección.** La norma exige su participación y el auditor lo verifica.
- **Olvidarse del SGSI después de certificar.** Las auditorías de seguimiento lo detectan.

## Resumen

- ISO/IEC 27001 define los **requisitos** de un sistema de gestión de seguridad de la información (SGSI).
- Las **cláusulas 4 a 10** son obligatorias; el **anexo A** tiene 93 controles que se eligen según los riesgos.
- La **declaración de aplicabilidad** justifica qué controles se aplican y por qué.
- La **certificación** la da un tercero acreditado, en un ciclo de tres años con auditorías anuales.
- Su detalle práctico de controles está en la [ISO/IEC 27002](/articulos/iso-27002/), el siguiente artículo de la serie.

## Fuentes

- [ISO: ISO/IEC 27001:2022 Information security management systems](https://www.iso.org/standard/27001)
- [ANSI: comparación entre ISO/IEC 27001:2013 y 27001:2022](https://blog.ansi.org/anab/iso-iec-27001-2013-2022-comparison/)
- [Plante Moran: el ciclo de certificación de ISO 27001 y la transición a 2022](https://www.plantemoran.com/explore-our-thinking/insight/2023/01/the-iso-27001-information-security-update)
- [SGS: transición a ISO/IEC 27001:2022](https://www.sgs.com/en-ar/showcases/iso-iec-27001-2022-transition-support)
- [Secureframe: guía de los controles del anexo A](https://secureframe.com/hub/iso-27001/controls)
