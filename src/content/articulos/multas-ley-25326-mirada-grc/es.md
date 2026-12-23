---
title: "Multas de hasta $20.000 millones por datos personales: qué cambia para la seguridad de tu empresa"
description: "El Congreso actualizó las sanciones de la Ley 25.326. Lo analizo desde GRC: cómo cambia la matriz de riesgo, qué controles conviene tener y cómo demostrar que cumplís."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "protección de datos", "Ley 25.326", "gestión de riesgos", "cumplimiento", "pymes"]
nivel: "intermedio"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

El 22 de diciembre de 2026, Diputados aceptó los cambios del Senado al Presupuesto 2027, y con eso se aprobó un nuevo régimen de multas para la Ley 25.326 de Protección de Datos Personales. La multa máxima pasa de $100.000 a unos $20.000 millones, y se va a actualizar todos los años por inflación.

Casi todo lo que se publicó sobre el tema lo explica desde lo legal. En este artículo lo miro desde otro lado: el de GRC y la seguridad de la información. Las obligaciones no cambian, pero sí cambia el impacto de no cumplirlas, y eso obliga a recalcular el riesgo.

## Para quién es

Para responsables de IT y seguridad, dueños de pymes y cualquier persona que trabaje en compliance o riesgos. No hace falta ser abogado: el foco está en **qué controles conviene tener y cómo demostrarlos**, no en la interpretación jurídica.

:::tip[Aclaración]
No soy abogado. Soy estudiante de Ingeniería en Sistemas con orientación a seguridad y GRC. Este análisis es técnico y de gestión de riesgos. Para decisiones legales concretas, consultá con un profesional del derecho.
:::

## Qué se votó

La reforma no llegó como una ley de datos personales: viajó **dentro del Presupuesto 2027**. El Poder Ejecutivo la incluyó en su proyecto de ley de presupuesto como una modificación al artículo 31 de la Ley 25.326, que es el que define las sanciones.

El recorrido fue así:

1. **Diputados** dio media sanción al Presupuesto a fines de noviembre.
2. **El Senado** lo aprobó con cambios el 17 de diciembre (44 votos a favor, 27 en contra y 1 abstención). En el texto del Senado, la reforma de las multas quedó en el **artículo 67**.
3. **Diputados** aceptó las modificaciones del Senado el **22 de diciembre**, con 144 votos a favor, 6 en contra y 85 abstenciones.

### Qué dice el nuevo artículo 31

| Antes | Ahora |
|---|---|
| Multa de $1.000 a $100.000 por infracción | Multa de 5 a 1.000.000 de unidades móviles |
| Montos fijos desde el año 2000 | Cada unidad móvil arranca en $20.000 → de $100.000 a $20.000 millones |
| Sin actualización automática | La unidad se actualiza todos los años según el IPC del INDEC |

El resto del esquema se mantiene: el organismo de control (la AAIP) puede aplicar **apercibimiento, suspensión, multa, clausura o cancelación** del archivo o banco de datos. Además, quedan a salvo la responsabilidad por daños y perjuicios y las sanciones penales que correspondan.

El texto también dice algo muy importante para GRC: las sanciones se tienen que **graduar según la gravedad, la extensión y los perjuicios** de la infracción, con garantía del debido proceso. Más adelante explico por qué esa frase cambia cómo te tenés que preparar.

## La mirada GRC: por qué esto cambia tu matriz de riesgo

En gestión de riesgos, el riesgo se estima combinando dos cosas:

> **Riesgo = Probabilidad × Impacto**

Durante 25 años, el **impacto regulatorio** de incumplir la Ley 25.326 fue casi nulo. Con un máximo de $100.000, para muchas organizaciones el análisis daba que **cumplir salía más caro que pagar la multa**. En términos de GRC, en esos casos el riesgo se **aceptaba**.

Con la reforma, el mismo incumplimiento puede pasar a un impacto alto o crítico. La **probabilidad** de que ocurra un incidente no cambió (los ataques siguen siendo los mismos), pero el **impacto** sí.

### Ejemplo: una pyme con una base de clientes

Supongamos una empresa con 15.000 clientes en su CRM: nombre, DNI, teléfono, email y dirección.

| Escenario de riesgo | Probabilidad | Impacto antes | Impacto ahora |
|---|---|---|---|
| Filtración de la base por un acceso indebido (contraseña robada, sin MFA) | Media | Bajo (multa simbólica) | Alto |
| No responder un pedido de acceso de un cliente | Alta | Muy bajo | Medio |
| Base de datos no inscripta en el Registro Nacional | Alta | Muy bajo | Medio |
| Un proveedor (por ejemplo, el de email marketing) filtra los datos | Media | Bajo | Alto |

El cambio de columna obliga a **revisar decisiones que estaban tomadas**: riesgos que antes se aceptaban ahora tienen que **mitigarse** (con controles) o **transferirse** (por ejemplo, con contratos o un ciberseguro).

:::warning[La multa no es lo peor]
La sanción más grave para un negocio no siempre es la multa: la **suspensión, la clausura o la cancelación de la base de datos** pueden frenar la operación. Si tu empresa vive de su base de clientes, eso es un riesgo de **continuidad del negocio**, no solo legal.
:::

### Por qué "graduar" la sanción importa tanto

Que la multa se gradúe por gravedad, extensión y perjuicios quiere decir que **no todas las empresas van a recibir la misma sanción por el mismo incidente**. Una organización que puede mostrar que tenía controles razonables, que detectó el problema rápido y que actuó bien, está en una posición muy distinta a la de otra que no tenía nada.

Desde GRC, esto se traduce en una idea: **el control que no está documentado, para una auditoría, no existe.** Cumplir y no poder demostrarlo es un riesgo en sí mismo.

## Qué obligaciones ya existían

La reforma no crea obligaciones nuevas. Estas ya estaban en la Ley 25.326 y en las resoluciones de la AAIP:

- **Inscribir las bases de datos** en el Registro Nacional de Bases de Datos.
- **Informar** a las personas para qué se usan sus datos al recolectarlos (art. 6).
- **Seguridad y confidencialidad**: adoptar medidas técnicas y organizativas para evitar la adulteración, pérdida, consulta o tratamiento no autorizado de los datos (art. 9).
- **Responder los derechos de los titulares**: el acceso, dentro de los 10 días corridos desde que la persona lo pidió de forma fehaciente (art. 14), y la rectificación, actualización o supresión, en un máximo de 5 días hábiles desde que se recibe el reclamo (art. 16).
- **Controlar a los terceros** que tratan datos por cuenta de la empresa.

Además, la **Resolución 47/2018 de la AAIP** publica un conjunto de **medidas de seguridad recomendadas** para el tratamiento de datos personales, que incluye la gestión de incidentes y la notificación a la Agencia. Si buscás un punto de partida concreto, ese documento es el lugar.

## Qué hacer: plan de 8 pasos con mirada de seguridad

Estos pasos siguen la lógica de cualquier marco de seguridad (ISO/IEC 27001 o el NIST Cybersecurity Framework): primero saber qué tenés, después protegerlo, después poder responder y, en todo momento, dejar evidencia.

### 1. Inventario de datos (data mapping)

No se puede proteger lo que no se conoce. Armá un registro con:

- Qué bases de datos tenés (CRM, sistema de facturación, planillas de RR.HH., formularios web, backups).
- Qué datos tiene cada una, para qué se usan y con qué base legal.
- Dónde están guardadas y quién es el responsable.

Un Excel bien hecho ya es un gran avance. Lo importante es que **exista y se mantenga actualizado**.

### 2. Clasificación de la información

Separá los datos por sensibilidad: públicos, internos, confidenciales y **datos sensibles** (salud, origen étnico, opiniones políticas, religión, etc.), que la ley protege de manera reforzada. Los controles tienen que ser proporcionales a esa clasificación.

### 3. Gestión de accesos

Muchas filtraciones empiezan por un acceso indebido. Controles mínimos:

- **Mínimo privilegio**: cada persona accede solo a lo que necesita para su trabajo.
- **MFA** en todo lo que tenga datos personales, empezando por el correo y los sistemas en la nube.
- **Revisión periódica de accesos** (por ejemplo, cada 3 meses) y baja inmediata cuando alguien deja la empresa.

### 4. Seguridad técnica básica

- Cifrado de los datos en reposo y en tránsito (HTTPS, discos cifrados).
- **Backups** con la regla 3-2-1 y pruebas de restauración.
- Actualizaciones y parches al día.
- **Logs** de acceso a los sistemas con datos personales, guardados el tiempo suficiente para investigar un incidente.

### 5. Retención y eliminación

Guardar datos "por las dudas" es acumular riesgo. Definí **cuánto tiempo se conserva cada tipo de dato** y cómo se elimina de forma segura cuando ya no hace falta. Menos datos guardados es menos superficie de ataque y menor impacto si hay una filtración.

### 6. Proceso para los derechos de los titulares

Armá un procedimiento simple: un canal para recibir los pedidos (por ejemplo, un email específico), un responsable, un registro de cada pedido y los plazos legales como objetivo. Es un control fácil de implementar y fácil de demostrar.

### 7. Plan de respuesta a incidentes

Cuando ocurre una filtración, las primeras horas definen cuánto daño hay. El plan tiene que responder, como mínimo:

- ¿Quién decide y a quién se avisa?
- ¿Cómo se contiene el incidente (cortar accesos, cambiar credenciales, aislar equipos)?
- ¿Cómo se preserva la evidencia?
- ¿Cuándo y cómo se notifica a la AAIP y a las personas afectadas?

Un plan escrito y **probado** (aunque sea con un ejercicio de escritorio una vez al año) vale mucho más que uno perfecto guardado en una carpeta.

### 8. Gestión de terceros (TPRM)

Tu proveedor de hosting, el de email marketing o el estudio contable también tratan datos de tus clientes. Si ellos tienen un incidente, **el problema sigue siendo tuyo**. Controles mínimos:

- Contratos con cláusulas de confidencialidad y seguridad.
- Un cuestionario o una evaluación básica de seguridad antes de contratar.
- Saber qué datos le pasás a cada proveedor y por qué.

:::danger[No hagas esto]
No esperes a la reglamentación para empezar. El texto que se votó no fija una fecha propia de entrada en vigor, y todo indica que se aplicaría la regla general de los ocho días después de la publicación. Implementar un inventario de datos o un plan de respuesta a incidentes lleva meses, no días.
:::

## Lo que todavía falta

Para que las nuevas multas se apliquen faltan algunos pasos:

1. **Promulgación y publicación** en el Boletín Oficial. Hasta entonces, sigue vigente el régimen anterior.
2. **Entrada en vigor**: como el texto no fija una fecha propia, se aplicaría la regla general (a partir del octavo día de su publicación).
3. **Reglamentación**: la AAIP tiene que adecuar su escala actual de sanciones (la Resolución 126/2024, que clasifica las infracciones en leves, graves y muy graves) a los nuevos valores.

Hay un punto que, desde GRC, me parece importante: **se actualizaron las sanciones, pero no la ley.** La Ley 25.326 es del año 2000. Desde entonces, Argentina ratificó el Convenio 108+ y hubo varios proyectos para reformarla de manera integral, con conceptos como la notificación obligatoria de incidentes y la **responsabilidad demostrada** (poder probar que cumplís). Ninguno se aprobó todavía.

Mi recomendación es prepararse **apuntando a esos estándares modernos**, no solo a la ley vigente. Si una reforma integral llega en los próximos años, la empresa que ya trabaja con inventario de datos, gestión de riesgos y evidencia documentada va a tener la mitad del camino hecho.

## Fuentes

- Senado de la Nación, texto CD-126/26 del Presupuesto 2027, artículo 67 (modificación del art. 31 de la Ley 25.326).
- Cámara de Diputados, Orden del Día 709, votación del 22/12/2026 (transmisión oficial de Diputados TV).
- [Forbes Argentina: el Senado aprobó el Presupuesto 2027 con cambios](https://www.forbesargentina.com/money/el-senado-aprobo-presupuesto-2027-44-votos-positivos-27-negativos-gobierno-lo-devolvera-diputados-n104828)
- [IAPP: la reforma de las multas en el proyecto de Presupuesto 2027](https://iapp.org/news/a/se-propone-un-aumento-de-multas-por-infracciones-a-la-normativa-de-protecci-n-de-datos-en-argentina)
- [Ley 25.326 de Protección de los Datos Personales (InfoLEG)](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/norma.htm)
- [AAIP, Resolución 126/2024: clasificación de infracciones y graduación de sanciones](https://www.boletinoficial.gob.ar/detalleAviso/primera/308122/20240524)
- [AAIP, Resolución 47/2018: medidas de seguridad recomendadas](https://www.argentina.gob.ar/normativa/nacional/resolución-47-2018-312662/texto)

*Este artículo se va a actualizar cuando la ley se publique en el Boletín Oficial y cuando la AAIP reglamente los nuevos valores.*
