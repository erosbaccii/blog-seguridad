---
title: "Qué es GRC: gobierno, riesgo y cumplimiento explicados desde cero"
description: "Qué es GRC, en qué se diferencian un marco, un estándar, una normativa y una política, cómo se gestiona un riesgo, qué tipos de controles existen y cómo se demuestra que una organización cumple."
pubDate: 2026-12-23
category: "grc"
tags: ["GRC", "gestión de riesgos", "controles", "cumplimiento", "auditoría", "ISO 27001", "NIST CSF"]
nivel: "basico"
publico: ["empresas", "tecnicos"]
lang: "es"
draft: false
---

## Resumen en 3 líneas

- **GRC** (Gobierno, Riesgo y Cumplimiento) es la forma de organizar tres cosas que en una empresa suelen andar separadas: quién decide, qué puede salir mal y qué reglas hay que cumplir.
- Para trabajar en GRC hay que tener claras algunas palabras que se confunden mucho: **marco, estándar, normativa y política** no son lo mismo.
- El corazón de GRC es un ciclo: identificar riesgos, convertirlos en **controles**, juntar **evidencia** y demostrar que se cumple.

## Para quién es

Para quien empieza en seguridad o compliance, para responsables de IT y para dueños de pymes que escuchan hablar de "ISO 27001", "riesgo residual" o "auditoría" y quieren entender de qué se trata. No hace falta saber nada previo.

## Qué es GRC

GRC son las siglas de **Gobierno, Riesgo y Cumplimiento** (en inglés, *Governance, Risk and Compliance*). El término lo popularizó OCEG, una organización sin fines de lucro, que lo define como el conjunto integrado de capacidades que le permiten a una organización **alcanzar sus objetivos de forma confiable, manejar la incertidumbre y actuar con integridad**.

Dicho más simple: GRC responde tres preguntas.

| Parte | La pregunta que responde | Ejemplos |
| --- | --- | --- |
| **Gobierno** | ¿Quién decide, hacia dónde vamos y cómo lo controlamos? | Roles, responsabilidades, políticas, presupuesto, reportes a la dirección |
| **Riesgo** | ¿Qué puede salir mal y qué vamos a hacer al respecto? | Matriz de riesgos, plan de tratamiento, controles |
| **Cumplimiento** | ¿Cumplimos lo que tenemos que cumplir, y lo podemos demostrar? | Leyes, contratos, estándares, auditorías, evidencia |

### Gobierno

El **gobierno** (o gobernanza) es la forma en que una organización se dirige y se controla. En seguridad de la información, significa definir:

- **Quién decide**: qué le corresponde a la dirección, qué al área de IT o seguridad y qué a cada área del negocio.
- **Quién es el dueño de cada riesgo**: la persona que responde por él y decide qué se hace.
- **Cuánto riesgo se está dispuesto a aceptar** (el *apetito de riesgo*).
- **Las reglas internas**: las políticas.
- **Cómo se mide y se reporta**: indicadores e informes a la dirección.

La importancia del gobierno quedó clara en 2024, cuando el NIST publicó la versión 2.0 de su Cybersecurity Framework y le agregó una función nueva, **Govern** (Gobernar), a las cinco que ya tenía: Identificar, Proteger, Detectar, Responder y Recuperar. Según el NIST, esa función sirve para establecer, comunicar y monitorear la estrategia, las expectativas y la política de gestión del riesgo de ciberseguridad.

### Riesgo

La **gestión de riesgos** es el proceso de encontrar lo que podría salir mal, estimar qué tan probable y qué tan grave sería, y decidir qué hacer. Es la parte central de GRC y la desarrollamos más abajo.

### Cumplimiento

El **cumplimiento** (*compliance*) es cumplir con las reglas que aplican a la organización y **poder demostrarlo**. Esas reglas pueden ser:

- **Externas y obligatorias**: leyes y regulaciones (por ejemplo, la Ley 25.326 de Protección de Datos Personales).
- **Contractuales**: lo que exige un cliente o un socio (por ejemplo, PCI DSS para quien procesa tarjetas).
- **Voluntarias**: estándares que la organización decide adoptar (por ejemplo, ISO/IEC 27001).
- **Internas**: las políticas propias.

### Por qué van juntos

Las tres partes dependen entre sí. Una ley (cumplimiento) obliga a proteger cierta información; eso genera riesgos que hay que gestionar (riesgo); y alguien tiene que decidir cuánto invertir, quién es responsable y cómo se controla (gobierno). Cuando cada área trabaja por su lado, se duplican esfuerzos, se piden las mismas evidencias tres veces y quedan huecos que nadie cubre. GRC busca que todo funcione como **un solo sistema**.

## Por qué es importante

- **Permite decidir con datos.** En lugar de "comprar seguridad" por intuición, se invierte primero donde el riesgo es mayor.
- **Ordena el presupuesto.** Un riesgo bien medido justifica un gasto ante la dirección; uno mal medido, no.
- **Reduce sanciones y pérdidas.** Las multas, las demandas y la interrupción del negocio son consecuencias de riesgos no gestionados. Las nuevas multas de la Ley 25.326 son un buen ejemplo: lo analizamos en [este artículo](/articulos/multas-ley-25326-mirada-grc/).
- **Genera confianza.** Cada vez más clientes, bancos y licitaciones piden demostrar controles de seguridad antes de contratar a un proveedor.

## Marco, estándar, normativa y política: qué es cada uno

Estas palabras se usan como si fueran lo mismo, pero no lo son. La diferencia principal es **quién la escribe y si es obligatoria**.

:::warning[Cuidado con la palabra "norma"]
En español decimos "norma ISO" para hablar de un **estándar** (que es voluntario), y "normativa" para hablar de **leyes o regulaciones** (que son obligatorias). Son cosas distintas aunque suenen parecido.
:::

### Normativa (ley o regulación)

Es una regla **obligatoria** que dicta el Estado o un organismo regulador. Si no se cumple, hay sanciones.

- **Ejemplos:** la Ley 25.326 de Protección de Datos Personales; para bancos y entidades financieras, los "Requisitos mínimos para la gestión y control de los riesgos de tecnología y seguridad de la información" del BCRA (Comunicación "A" 7724 y sus actualizaciones).
- **Te dice:** **qué** tenés que lograr, no siempre **cómo**.

### Estándar

Es un documento técnico que define **requisitos o buenas prácticas** acordados por expertos. En general es **voluntario**, pero puede volverse obligatorio si lo exige un contrato o una regulación. Muchos son **certificables**: un auditor externo verifica que los cumplís.

- **Ejemplos:** ISO/IEC 27001 (requisitos para un sistema de gestión de seguridad de la información, certificable), ISO/IEC 27002 (guía detallada de controles) y PCI DSS (seguridad para datos de tarjetas, exigido por contrato a quien los procesa).
- **Te dice:** **qué** requisitos cumplir y, a veces, **cómo**.

### Marco (framework)

Es una **estructura de referencia** para organizarse. Es más flexible que un estándar: no se "aprueba", se **adapta** a cada organización. En general no se certifica.

- **Ejemplos:** el NIST Cybersecurity Framework 2.0, COBIT (gobierno de IT) e ISO 31000 (directrices para la gestión de riesgos).
- **Te dice:** **cómo pensar y ordenar** el trabajo.

### Política

Es un documento **interno**, aprobado por la dirección, que fija las reglas de la propia organización. Es obligatoria **para quienes trabajan ahí**.

- **Ejemplos:** política de seguridad de la información, política de contraseñas, política de uso aceptable de equipos.
- **Te dice:** **qué** se espera dentro de la empresa.

Debajo de las políticas suelen estar los **procedimientos**, que explican **paso a paso cómo** cumplirlas (por ejemplo, "cómo dar de alta y de baja un usuario").

### La diferencia en una tabla

| | ¿Quién la escribe? | ¿Es obligatoria? | ¿Se certifica? | Ejemplo |
| --- | --- | --- | --- | --- |
| **Normativa** | El Estado o un regulador | Sí, por ley | No: se controla y se sanciona | Ley 25.326 |
| **Estándar** | Organismos de estandarización o la industria | Voluntario, salvo contrato o ley | Muchas veces sí | ISO/IEC 27001, PCI DSS |
| **Marco** | Organismos o asociaciones | Voluntario | En general no | NIST CSF 2.0, ISO 31000 |
| **Política** | La propia organización | Sí, adentro de la organización | No | Política de contraseñas |
| **Procedimiento** | La propia organización | Sí, para quien hace la tarea | No | Alta y baja de usuarios |

### Cómo se relacionan

Funcionan como una cadena que va de lo general a lo concreto:

```
NORMATIVA      → "Tenés que proteger los datos personales."      (qué, obligatorio)
MARCO/ESTÁNDAR → "Así se organiza un sistema de seguridad."       (cómo organizarse)
POLÍTICA       → "En esta empresa, todo acceso remoto usa MFA."    (nuestras reglas)
PROCEDIMIENTO  → "Paso 1: activar MFA en la cuenta nueva..."       (paso a paso)
CONTROL        → El MFA configurado y funcionando.                 (lo que se hace)
EVIDENCIA      → El reporte que muestra que el 100 % tiene MFA.    (la prueba)
```

### Cuándo se usa cada uno

- La **normativa** se usa primero, para saber **qué es obligatorio** y no negociable.
- El **marco** se usa al empezar o al reorganizar el programa de seguridad, para tener una estructura y no olvidarse de nada.
- El **estándar** se usa cuando se necesitan requisitos concretos o una **certificación** (por ejemplo, porque un cliente la pide).
- La **política** se escribe para bajar todo lo anterior a **reglas propias** que la gente pueda seguir.

## Gestión de riesgos

### Las palabras básicas

- **Activo:** algo que tiene valor para la organización (una base de clientes, un servidor, una persona clave, la reputación).
- **Amenaza:** lo que puede causar daño (un atacante, un corte de luz, un error humano).
- **Vulnerabilidad:** la debilidad que la amenaza aprovecha (una contraseña débil, un sistema sin actualizar).
- **Riesgo:** la posibilidad de que una amenaza aproveche una vulnerabilidad y dañe un activo. Se estima combinando dos cosas:

> **Riesgo = Probabilidad × Impacto**

### El proceso, paso a paso

El proceso más usado como referencia es el de la norma **ISO 31000**. Vamos a seguirlo con un ejemplo: una pyme que vende online y guarda los datos de sus clientes en un sistema en la nube.

**0. Definir el contexto y los criterios.** Antes de empezar, se acuerda qué se va a analizar (alcance), cómo se va a medir (por ejemplo, escalas de 1 a 5) y cuánto riesgo se está dispuesto a aceptar.

**1. Identificar.** Se arma una lista de lo que puede salir mal, preguntando: ¿qué activos tenemos?, ¿qué amenazas los afectan?, ¿qué vulnerabilidades hay? En la pyme: *"Un atacante roba la contraseña de un empleado con un phishing y entra al sistema de clientes"*.

**2. Analizar.** Se estima la **probabilidad** (¿qué tan seguido podría pasar?) y el **impacto** (¿qué tan grave sería?) de cada riesgo. En la pyme: probabilidad 4 (los empleados reciben phishing seguido y no hay MFA), impacto 4 (filtración de datos, posibles sanciones y pérdida de clientes). Nivel: **16**.

**3. Evaluar.** Se compara el nivel de cada riesgo con los criterios definidos al principio para decidir **cuáles hay que tratar y en qué orden**. (En la versión en español de la norma, este paso se llama "valoración".)

| Nivel | Rango | Qué se hace |
| --- | --- | --- |
| 🟢 Bajo | 1 a 4 | Se puede aceptar y seguir monitoreando |
| 🟡 Medio | 5 a 12 | Se trata con un plan y plazos |
| 🔴 Alto | 15 a 25 | Se trata de inmediato |

En la pyme, 16 es **alto**: hay que actuar ya.

**4. Tratar.** Se decide qué hacer con cada riesgo. Hay cuatro opciones (son las que describe ISO/IEC 27005, la guía de gestión de riesgos de seguridad de la información):

| Opción | Qué significa | Ejemplo en la pyme |
| --- | --- | --- |
| **Mitigar** (o reducir) | Aplicar controles para bajar la probabilidad o el impacto | Activar MFA y capacitar contra phishing |
| **Transferir** (o compartir) | Pasar parte de la consecuencia a un tercero | Contratar un ciberseguro |
| **Evitar** | Dejar de hacer la actividad que genera el riesgo | Dejar de guardar datos que no se necesitan |
| **Aceptar** (o retener) | Asumir el riesgo conscientemente, sin hacer más | Aceptar un riesgo bajo que cuesta más tratar que sufrir |

:::tip[Transferir no es eliminar]
Un seguro puede cubrir parte del costo de una filtración, pero **no evita que los datos se filtren** ni el daño a la reputación. Por eso transferir casi siempre se combina con mitigar.
:::

**5. Monitorear y revisar.** Los riesgos cambian: aparecen sistemas nuevos, amenazas nuevas, empleados nuevos. El análisis se repite periódicamente (por ejemplo, una vez por año) y cada vez que hay un cambio importante.

Durante todo el proceso se **comunica y se consulta** a las personas involucradas, y todo queda **registrado** en un **registro de riesgos**: una tabla con cada riesgo, su nivel, su dueño, el tratamiento elegido y su estado.

### Riesgo inherente y riesgo residual

- **Riesgo inherente:** el nivel del riesgo **antes** de aplicar controles.
- **Riesgo residual:** el nivel que **queda después** de aplicarlos.

En la pyme, después de activar MFA y capacitar al personal, la probabilidad baja de 4 a 2. El riesgo residual queda en 2 × 4 = **8 (medio)**. El riesgo casi nunca llega a cero: el objetivo es que el residual quede **dentro de lo que la organización está dispuesta a aceptar**.

### La aceptación del riesgo

Aceptar un riesgo es una decisión válida, pero tiene que ser **formal**:

- La decide **el dueño del riesgo** o la dirección, no el técnico que lo encontró.
- Queda **por escrito**: qué riesgo se acepta, por qué, hasta cuándo y quién lo aprobó.
- Tiene que estar **dentro del apetito de riesgo** definido.
- Se **revisa** cada cierto tiempo, porque las condiciones cambian.

:::danger[Ignorar no es aceptar]
Un riesgo que nadie analizó ni aprobó no está "aceptado": está **ignorado**. La diferencia es enorme cuando ocurre un incidente o llega una auditoría.
:::

## Controles de seguridad

Un **control** es cualquier medida que **modifica un riesgo**: puede ser un proceso, una política, una herramienta, una práctica o una configuración. Los controles son la forma concreta de tratar los riesgos.

### Según cuándo actúan

| Tipo | Qué hace | Cuándo actúa | Ejemplos |
| --- | --- | --- | --- |
| **Preventivo** | Evita que el incidente ocurra | Antes | MFA, firewall, capacitación, cifrado |
| **Detectivo** | Avisa que algo está pasando o pasó | Durante | Alertas de inicios de sesión raros, monitoreo de logs, antivirus |
| **Correctivo** | Limita el daño y recupera la normalidad | Después | Restaurar un backup, bloquear una cuenta comprometida, plan de respuesta a incidentes |

Una regla útil para pensar: los controles **preventivos bajan la probabilidad** y los **correctivos bajan el impacto**.

### Según su naturaleza

| Tipo | Qué es | Ejemplos |
| --- | --- | --- |
| **Administrativo** | Reglas, procesos y personas | Políticas, procedimientos, capacitaciones, revisión de accesos |
| **Técnico** (o tecnológico) | Tecnología que aplica la protección | MFA, cifrado, firewall, EDR, backups automáticos |
| **Físico** | Protección del espacio y los equipos | Cerraduras, cámaras, control de acceso a la sala de servidores |

Las dos clasificaciones se combinan: una capacitación es un control **administrativo y preventivo**; una alerta del sistema es **técnica y detectiva**; restaurar un backup siguiendo un procedimiento es **técnico, administrativo y correctivo**.

Como referencia, el anexo A de **ISO/IEC 27001:2022** lista 93 controles agrupados en cuatro temas: organizacionales (37), de personas (8), físicos (14) y tecnológicos (34). No hay que aplicarlos todos: se eligen según los riesgos.

### Cómo convertir un riesgo en un control

Este es el paso que une la teoría con la práctica. Con el riesgo de la pyme:

1. **Riesgo:** robo de credenciales por phishing y acceso al sistema de clientes (nivel 16).
2. **Causa:** los empleados no reconocen el phishing y una contraseña robada alcanza para entrar.
3. **Objetivo del control:** que una contraseña robada no alcance para entrar, y detectar rápido si alguien lo intenta.
4. **Controles**, combinando tipos:
   - **Preventivo técnico:** MFA obligatorio en el sistema y en el correo.
   - **Preventivo administrativo:** capacitación anti-phishing cada seis meses.
   - **Detectivo técnico:** alerta ante inicios de sesión desde países o dispositivos nuevos.
   - **Correctivo administrativo:** procedimiento para bloquear la cuenta y cambiar contraseñas en menos de una hora.
5. **Dueño del control:** quién lo implementa y lo mantiene (por ejemplo, el responsable de IT).
6. **Evidencia:** cómo se va a demostrar que funciona (reporte de usuarios con MFA, registro de asistencia a la capacitación, alertas generadas).
7. **Indicador:** cómo se mide (por ejemplo, "% de usuarios con MFA" o "% de empleados que reportan el phishing de prueba").

:::tip[Defensa en capas]
Ningún control es perfecto. Por eso se combinan varios tipos: si falla el preventivo, el detectivo avisa; si llega a pasar algo, el correctivo limita el daño.
:::

## Cumplimiento: cómo demostrar que una organización cumple

Cumplir no alcanza: hay que **poder demostrarlo**. Para eso se usan cinco piezas.

### 1. Requisito

Es lo que la normativa, el estándar, el contrato o la política **pide**. Por ejemplo: *"Los accesos a los sistemas con datos personales deben estar controlados"*.

### 2. Evidencia

Es la **prueba** de que el requisito se cumple. Puede ser:

- **Documentos:** políticas aprobadas, procedimientos, contratos.
- **Registros:** logs, tickets, actas, listas de asistencia.
- **Configuraciones:** capturas o exportaciones que muestran cómo está configurado un sistema.
- **Entrevistas y observación:** el auditor pregunta o mira cómo se hace la tarea.

Una buena evidencia es **fechada, completa, verificable y del período que se audita**. Una política sin aprobar o una captura sin fecha valen poco.

### 3. Análisis de brechas (gap analysis)

Es comparar **cómo estamos hoy** con **cómo deberíamos estar** según el requisito. La diferencia es la **brecha**. Se suele hacer antes de una auditoría o al empezar a adoptar un estándar.

| Requisito | Estado actual | Brecha | Acción | Responsable | Fecha |
| --- | --- | --- | --- | --- | --- |
| Acceso con MFA | Solo el correo tiene MFA | El sistema de clientes no tiene MFA | Activar MFA en el sistema | IT | 31/03 |
| Revisión periódica de accesos | No se hace | No hay revisión ni registro | Revisión trimestral con acta firmada | IT + RR. HH. | 30/04 |
| Política de seguridad aprobada | Hay un borrador | No está aprobada por la dirección | Aprobar y comunicar | Dirección | 15/02 |

### 4. Auditoría

Es la revisión **sistemática e independiente** que verifica si los requisitos se cumplen, a partir de la evidencia.

- **Interna:** la hace la propia organización (o alguien contratado), para encontrar problemas antes que nadie.
- **Externa:** la hace un tercero independiente. Puede ser de **certificación** (por ejemplo, para obtener ISO/IEC 27001), de un cliente o de un regulador.

El resultado son **hallazgos**: no conformidades (algo que no se cumple), observaciones (algo que podría fallar) y oportunidades de mejora.

### 5. Seguimiento

Cada hallazgo genera un **plan de acción** con responsable y fecha. El seguimiento verifica que las acciones se hagan y que **funcionen**. Se apoya en indicadores:

- **KPI** (indicador de desempeño): mide si los controles funcionan. Ejemplo: "% de usuarios con MFA".
- **KRI** (indicador de riesgo): avisa si un riesgo está creciendo. Ejemplo: "cantidad de intentos de acceso bloqueados por mes".

Después, el ciclo vuelve a empezar: nuevos riesgos, nuevos controles, nueva evidencia. Es un proceso de **mejora continua**, no un trámite que se hace una vez.

## El ciclo completo

```
GOBIERNO      → define objetivos, responsables, políticas y apetito de riesgo
     ↓
RIESGO        → identificar → analizar → evaluar → tratar → monitorear
     ↓
CONTROLES     → preventivos, detectivos y correctivos (administrativos, técnicos, físicos)
     ↓
CUMPLIMIENTO  → requisito → evidencia → brecha → auditoría → seguimiento
     ↓
GOBIERNO      → la dirección revisa los resultados y ajusta el rumbo
```

## Fuentes

- [OCEG: What is GRC?](https://oceg.org/about/what-is-grc/)
- [NIST: Cybersecurity Framework 2.0 — Resource & Overview Guide (SP 1299)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1299.pdf)
- [NIST CSRC: definición de control](https://csrc.nist.gov/glossary/term/control)
- [ISO 31000:2018 Gestión del riesgo — Directrices (vista previa del índice)](https://webstore.ansi.org/preview-pages/ISO/preview_ISO+31000-2018[S].pdf)
- [ANSI: comparación entre ISO/IEC 27001:2013 y 27001:2022](https://blog.ansi.org/anab/iso-iec-27001-2013-2022-comparison/)
- [BCRA: Requisitos mínimos para la gestión y control de los riesgos de tecnología y seguridad de la información (texto ordenado)](https://www.bcra.gob.ar/archivos/Pdfs/Texord/t-rmgcti.pdf)

*Este artículo forma parte de la sección GRC. Si querés ver estos conceptos aplicados a un caso real, leé el análisis de las [nuevas multas de la Ley 25.326](/articulos/multas-ley-25326-mirada-grc/).*
