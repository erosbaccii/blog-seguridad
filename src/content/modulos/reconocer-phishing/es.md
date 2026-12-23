---
title: Cómo reconocer un correo de phishing
description: Las señales que delatan un mensaje falso, cómo revisar un enlace sin abrirlo y qué hacer si ya hiciste clic.
order: 1
minutes: 15
pubDate: 2026-11-14
updatedDate: 2026-12-23
lang: es
quiz:
  - question: "Te llega un correo de \"tu banco\" que dice que tu cuenta se bloquea en 24 horas si no confirmás tus datos. ¿Qué hacés?"
    options:
      - "Hago clic en el enlace del correo y confirmo los datos rápido, por las dudas."
      - "Respondo el correo preguntando si es real."
      - "No uso el enlace; entro a la app o a la web del banco escribiendo la dirección yo, o llamo al número de la tarjeta."
      - "Lo reenvío a mis contactos para avisarles."
    answer: 2
    explanation: "La urgencia es la señal clásica. Verificá siempre por un canal que elegís vos (la app, la web escrita a mano o el teléfono oficial), nunca por el que te da el mensaje. Responder el correo te comunica con quien lo mandó."
  - question: "¿Quién es el dueño de este enlace? https://arca.gob.ar.pagos-online.example/deuda"
    options:
      - "arca.gob.ar"
      - "pagos-online.example"
      - "deuda"
      - "Es de ARCA, porque su nombre aparece primero."
    answer: 1
    explanation: "El dueño es lo que está justo antes de la primera barra \"/\", mirando el final: pagos-online.example. Quien compró ese dominio puede escribir \"arca.gob.ar\" a la izquierda sin pedirle permiso a nadie."
  - question: "Te llega un aviso de \"Microsoft\" por un inicio de sesión raro. Al pasar el mouse, el enlace dice https://account.rnicrosoft.com/seguridad. ¿Es de Microsoft?"
    options:
      - "Sí, el dominio es microsoft.com."
      - "No: dice \"rnicrosoft\" (una r y una n juntas), no \"microsoft\"."
      - "Sí, porque empieza con \"account\", que es la página de cuentas."
    answer: 1
    explanation: "Mirá despacio: la r y la n juntas parecen una m. El dueño es rnicrosoft.com, un dominio distinto que cualquiera pudo registrar. Es uno de los trucos más usados con marcas conocidas."
  - question: "¿Cuál de estas direcciones es realmente de ARCA?"
    options:
      - "https://arca-gob-ar.com/clave"
      - "https://arca.gob.ar.validar-clave.net"
      - "https://www.arca.gob.ar/clave"
      - "https://www.arrca.com.ar/clave"
    answer: 2
    explanation: "Solo en www.arca.gob.ar el final antes de la primera barra es arca.gob.ar. Las otras usan guiones en vez de puntos, ponen el nombre a la izquierda como decoración o agregan una letra."
  - question: "Este enlace llegó en un mensaje con una \"oferta\": https://www.mercadolibre.com.ar@ofertas-del-dia.net/producto ¿A qué sitio te lleva?"
    options:
      - "mercadolibre.com.ar"
      - "ofertas-del-dia.net"
      - "No se puede saber."
    answer: 1
    explanation: "En una dirección web, todo lo que está antes de un \"@\" se ignora. El navegador te lleva a ofertas-del-dia.net. El nombre de Mercado Libre está ahí solo para engañarte."
  - question: "Te llega un correo de soporte@microsoft.com.alertas-cuenta.net. ¿De qué dominio es?"
    options:
      - "microsoft.com"
      - "alertas-cuenta.net"
      - "Es de Microsoft, porque dice \"soporte@microsoft.com\"."
    answer: 1
    explanation: "En un correo, el dominio es lo que está después del \"@\", y también hay que mirar el final: alertas-cuenta.net. La parte \"microsoft.com\" la inventó quien lo mandó."
  - question: "Mantenés apretado un enlace en el celular y ves https://xn--pple-43d.com/login. ¿Qué hacés?"
    options:
      - "Entro: es apple.com escrito de otra forma."
      - "No entro: \"xn--\" indica que el nombre usa letras especiales que pueden imitar a apple.com."
      - "Entro si la página tiene candado."
    answer: 1
    explanation: "Las direcciones que empiezan con \"xn--\" usan letras de otros alfabetos. Algunos navegadores muestran esa dirección como si fuera \"apple.com\", pero es otro dominio. El candado no cambia nada: una página falsa también puede tenerlo."
  - question: "Un correo no tiene ninguna falta de ortografía, usa el logo correcto y te saluda por tu nombre. ¿Eso alcanza para confiar?"
    options:
      - "Sí, los correos falsos siempre tienen errores."
      - "No. Los logos se copian, tu nombre puede estar en una filtración y hoy los textos se escriben sin errores con herramientas automáticas."
      - "Sí, si tiene mi nombre es porque me conocen."
    answer: 1
    explanation: "Un buen diseño no prueba nada. Fijate en lo que te piden (datos, pagos, apurarte) y en el dominio real del remitente y de los enlaces."
  - question: "Hiciste clic en un enlace y pusiste tu contraseña del correo en una página falsa. ¿Qué es lo primero que conviene hacer?"
    options:
      - "Nada, si no pasó nada raro todavía."
      - "Borrar el correo para que no quede rastro."
      - "Cambiar esa contraseña desde la web oficial (y en cualquier otro sitio donde la uses), activar la verificación en dos pasos y avisar a soporte o al área de seguridad."
    answer: 2
    explanation: "Cuanto antes cambies la contraseña, menos tiempo tiene quien la robó. Avisar permite revisar si hubo accesos y proteger a otras personas que recibieron lo mismo."
  - question: "Te llega un SMS de una \"empresa de envíos\" con un enlace para pagar un costo pendiente de tu paquete. ¿Qué es?"
    options:
      - "Probablemente smishing, phishing por SMS. Reviso el estado del envío desde la web oficial que escribo yo."
      - "Seguro es real, porque los SMS no se pueden falsificar."
      - "Es real si el monto es chico."
    answer: 0
    explanation: "El phishing no es solo por correo. Por SMS, WhatsApp, llamadas o códigos QR se usan los mismos trucos. Un monto chico es justamente lo que hace que no lo pienses dos veces."
---

El **phishing** es un engaño para que hagas algo que beneficia a quien ataca: entrar a un enlace, escribir tu contraseña, descargar un archivo o hacer un pago. Casi siempre se hace pasar por alguien en quien ya confiás, como tu banco, una tienda online, un organismo público, una empresa de envíos o tu propio trabajo.

En este módulo vas a aprender a frenar a tiempo: qué señales mirar, cómo revisar un enlace sin abrirlo y qué hacer si ya caíste.

:::tip[La regla de oro]
Si un mensaje te pide **apurarte** y **hacer algo** (pagar, entrar, confirmar datos), pará. Verificá por un canal que elijas vos: la app oficial, la dirección escrita a mano o el teléfono que figura en tu tarjeta.
:::

## Las señales de alerta

Ninguna señal sola es una prueba, pero cuantas más aparezcan juntas, más probable es que sea un engaño.

### Urgencia, miedo o premio

"Tu cuenta se bloquea hoy", "último aviso", "ganaste un premio", "tu paquete se devuelve si no pagás". La idea es que actúes antes de pensar. Las empresas reales casi nunca te dan plazos de horas por correo.

### El remitente no cierra

El **nombre** que ves ("Banco Ejemplo") lo puede poner cualquiera. Lo que importa es la **dirección** completa, y sobre todo lo que viene después de la arroba. Desconfiá de dominios con letras cambiadas, palabras agregadas ("-seguridad", "-soporte") o de cuentas gratuitas que dicen ser de una empresa. Por ejemplo, ARCA advierte que sus correos llegan desde `@arca.gob.ar`, y que los falsos usan variantes como "arc4" o "arrca", o casillas de Gmail u Outlook.

En un correo, el dominio es lo que está **después** del `@`. En un enlace web pasa algo distinto, que vemos más abajo.

### Te piden datos, códigos o un pago

Contraseñas, códigos de verificación que te llegan por SMS, datos completos de la tarjeta, fotos de tu documento. Un servicio legítimo **no te pide la contraseña ni los códigos**: esos códigos son la llave de tu cuenta.

### Enlaces y adjuntos que no esperabas

Una "factura" que no pediste, un archivo comprimido, un documento que te pide "habilitar contenido" o "habilitar macros". Si no lo esperabas, confirmalo con quien supuestamente lo mandó por otro medio.

### Saludo genérico o algo que no encaja

"Estimado cliente", una empresa con la que no tenés cuenta, un pedido raro de tu jefe fuera de horario. Ojo: **la falta de errores no prueba nada**. Hoy un mensaje falso puede estar perfectamente escrito y tener el logo correcto.

:::warning
Que un mensaje tenga tu nombre, tu DNI o los últimos números de tu tarjeta no significa que sea real. Esos datos pueden venir de filtraciones anteriores.
:::

## Cómo revisar un enlace sin abrirlo

El texto de un enlace (lo que ves en azul o en un botón) puede decir cualquier cosa. Lo que importa es **a dónde lleva de verdad**. Revisarlo lleva tres pasos.

### Paso 1: mirá la dirección real sin tocarla

- **En la computadora:** pasá el mouse por encima del enlace, sin hacer clic. La dirección real aparece abajo a la izquierda de la pantalla.
- **En el celular:** mantené apretado el enlace hasta que aparezca un menú con la dirección. No toques "Abrir".

Si el texto del enlace dice una cosa y la dirección real otra, ya es motivo para no entrar.

### Paso 2: encontrá al dueño del sitio

Toda dirección web tiene un **dueño**: la empresa o persona que la registró. Ese dueño es el **dominio**, y es lo único que te dice de quién es el sitio. Para encontrarlo:

1. Sacale el principio: `https://` o `http://`.
2. Buscá la **primera barra** `/`. Todo lo que está después es el "camino" adentro del sitio y no te dice de quién es: tapalo.
3. De lo que te quedó, mirá **el final**. Las últimas partes, separadas por puntos, son el dueño.

Por ejemplo, con una dirección oficial de ARCA:

```
https://serviciosweb.arca.gob.ar/consultas/deuda
        └─────┬────┘ └────┬────┘└───────┬──────┘
              │           │             └─ camino: se ignora
              │           └─ DUEÑO: arca.gob.ar
              └─ lo elige el dueño
```

En Argentina muchos dominios terminan en dos partes, como `.com.ar`, `.gob.ar` u `.org.ar`. Por eso el dueño es el nombre más esa terminación: `arca.gob.ar`, `mercadolibre.com.ar`.

:::important[¿Por qué importa el final y no el principio?]
Porque el dueño de un dominio puede escribir **lo que quiera a la izquierda**. Si alguien compra `pagos-online.example`, puede armar la dirección `arca.gob.ar.pagos-online.example` sin pedirle permiso a nadie. El nombre de ARCA ahí es solo decoración: el sitio es de `pagos-online.example`.
:::

### Paso 3: compará letra por letra con el oficial

| Lo que ves | Dueño real | ¿Es de ARCA? | El truco |
| --- | --- | --- | --- |
| `https://www.arca.gob.ar/ingresar` | `arca.gob.ar` | ✅ Sí | Ninguno |
| `https://serviciosweb.arca.gob.ar/deuda` | `arca.gob.ar` | ✅ Sí | Lo de la izquierda lo eligió ARCA |
| `https://arca.gob.ar.pagos-online.example/deuda` | `pagos-online.example` | ❌ No | El nombre de ARCA está a la izquierda, como decoración |
| `https://pagos-online.example/arca.gob.ar` | `pagos-online.example` | ❌ No | El nombre está en el camino, después de la barra |
| `https://arca-gob-ar.com/clave` | `arca-gob-ar.com` | ❌ No | Guiones en lugar de puntos |
| `https://www.arrca.com.ar` | `arrca.com.ar` | ❌ No | Una letra repetida |

:::important
El candado y el `https://` solo dicen que la conexión está cifrada, **no que el sitio sea de quien dice ser**. Una página falsa también puede tener candado.
:::

### Trucos más difíciles de ver

- **Letras que se parecen.** La `r` y la `n` juntas parecen una `m` (`rnicrosoft.com`), el número `0` parece una `o` y el `1` parece una `l`. Leé despacio, letra por letra.
- **Letras de otros alfabetos.** Hay letras de otros idiomas, como el ruso, que se ven idénticas a las nuestras. Si en la dirección aparece `xn--`, el nombre usa caracteres especiales: no entres.
- **Un arroba dentro del enlace.** En una dirección web, todo lo que está antes de un `@` se ignora. En `https://www.arca.gob.ar@mi-turno.example`, el sitio real es `mi-turno.example`.
- **Enlaces acortados y códigos QR.** Una dirección como `bit.ly/...` o un QR no muestran el destino. Si no podés ver a dónde lleva, no entres: buscá el sitio vos.

:::tip[El atajo más seguro]
No hace falta descifrar cada enlace. Si tenés la menor duda, no lo toques: escribí vos la dirección oficial en el navegador o entrá desde la app.
:::

## No es solo el correo

Los mismos trucos llegan por otros caminos:

- **SMS** (smishing): "Tu paquete está retenido, pagá el envío acá".
- **WhatsApp y redes**: un contacto "con número nuevo" que te pide plata, o un supuesto soporte técnico.
- **Llamadas** (vishing): alguien que dice ser del banco y te pide el código que "te acaba de llegar".
- **Códigos QR** (quishing): un QR pegado en la calle o mandado por correo que lleva a una página falsa.

En todos los casos la defensa es la misma: no uses el contacto que te dan; buscá vos el canal oficial.

## Qué hacer si te llega uno

1. **No hagas clic ni respondas.** Tampoco descargues los adjuntos.
2. **Verificá por otro canal** si tenés dudas: la app oficial, la web escrita a mano o el teléfono oficial.
3. **Reportalo.** En el trabajo, avisá al área de sistemas o seguridad con el botón de reporte si lo tienen. En tu correo personal, marcalo como phishing o spam.
4. **Borralo** una vez que lo reportaste.

## Qué hacer si ya hiciste clic

Le pasa a cualquiera. Lo importante es actuar rápido:

1. **Si escribiste una contraseña**, cambiala ya desde la web o la app oficial, y también en cualquier otro sitio donde uses la misma.
2. **Activá la verificación en dos pasos** en esa cuenta si todavía no la tenías.
3. **Si diste datos de la tarjeta o de tu banco**, llamá al banco al número oficial para bloquearla y revisar movimientos.
4. **Si descargaste o abriste un archivo**, desconectá el equipo de la red y avisá al área de sistemas (en el trabajo) o pasá un antivirus actualizado (en tu casa).
5. **Avisá.** En el trabajo, contarlo rápido ayuda a proteger al resto: seguramente el mismo mensaje les llegó a otras personas.

:::danger
Nunca le pases a nadie un código de verificación que te llegó por SMS, correo o la app, aunque diga ser del banco o de soporte. Con ese código pueden entrar a tu cuenta.
:::

## Resumen

- Urgencia + pedido de datos o pagos = frená y verificá.
- Buscá al **dueño** de cada enlace: lo que está justo antes de la primera barra `/`, mirando el final. Compará letra por letra con el oficial.
- El candado no garantiza que el sitio sea legítimo.
- Verificá siempre por un canal que elijas vos.
- Si caíste: cambiá la contraseña, activá la verificación en dos pasos y avisá.

## Fuentes

- [ARCA: reportes de phishing](https://www.afip.gob.ar/seguridad/consejos-de-seguridad/phishing/reportes.asp)
- [Con Vos en la Web (Argentina): phishing](https://www.argentina.gob.ar/justicia/convosenlaweb/situaciones/phishing)
- [INCIBE: cómo comprobar si un enlace es malicioso](https://www.incibe.es/ciudadania/formacion/recursosdescargables/comprobar-enlace-malicioso)
- [CISA: Recognize and Report Phishing](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)
- [Malwarebytes: cómo comprobar si un enlace es seguro](https://www.malwarebytes.com/es/cybersecurity/basics/how-to-check-if-a-link-is-safe)
- [SANS Internet Storm Center: One URL, Three Different Tricks](https://isc.sans.edu/diary/33366)
- [Huntress: What Is Punycode?](https://www.huntress.com/cybersecurity-101/topic/what-is-punycode-cybersecurity-guide)
