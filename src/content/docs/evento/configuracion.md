---
title: Configuración del evento
description: Datos, fecha, ubicación, opciones de pago y ajustes generales de tu evento.
sidebar:
  order: 2
---

En **Configuración del evento** definís todos los datos y el comportamiento de tu evento.

El menú de secciones (en el celular, el selector de arriba) elige cuál ves. Cada sección se guarda con su propio botón **Guardar**.

![Configuración del evento](/img/panel/ev-settings.png)

## Detalles del evento

- **Nombre** y **Categoría** del evento.
- **Fecha de inicio** y **Fecha de finalización**.
- **Descripción** (aparece en la página pública).
- **Divisa** (por ejemplo ARS) y **Zona horaria** (importante para las fechas de venta y los recordatorios).

El estado del evento no se cambia acá: arriba de todo, en el panel del evento, el botón dice **Borrador** o **En vivo**, y al tocarlo lo publicás o lo despublicás.

## Ubicación

- Un evento con lugar: **Nombre del lugar**, dirección y ciudad (se muestra un mapa).
- Un evento online: tildá **Este es un evento en línea** y cargá los **Detalles de conexión** (el link de acceso), que ve el comprador después de comprar.

## Pago y facturación

- **Métodos de pago** habilitados: **Aceptá pagos a través de MercadoPago**, **Transferencia (Talo)** (solo en eventos en pesos) y/o **Pagos offline**.
- Ver [Cómo cobra Passix](/pagos/como-cobra-passix/), [MercadoPago](/pagos/mercadopago/) y [Cobrar por transferencia](/pagos/transferencia/).

Un evento **publicado** tiene que quedarse siempre con al menos un método con el que cobrar. Si intentás destildarlos todos, no te va a dejar guardar: pasalo a **Borrador** primero.

Ojo con esto: tener MercadoPago tildado no alcanza si la cuenta de la organización no está conectada. En ese caso el evento se comporta como si no tuviera ese método, y para publicarlo vas a necesitar [conectar MercadoPago](/pagos/mercadopago/) o habilitar el [pago offline](/pagos/offline/).

## Proceso de compra

- **Tiempo de espera del pedido**: cuántos minutos se le reservan las entradas a un comprador mientras paga. Por defecto son **15 minutos**. Pasado ese plazo, si no pagó, las entradas (y las [butacas](/evento/asientos/)) vuelven a estar disponibles para otros, y MercadoPago ya no acepta pagos con tarjeta ni con dinero en cuenta. Un cupón de efectivo generado a tiempo se puede pagar después.
- **Mensaje previo al pago** y **Mensaje posterior al pago**: textos que ve el comprador antes de pagar y al terminar.
- **Recopilación de información del asistente**: **Por pedido** (los datos de quien compra) o **Por entrada** (los de cada asistente).
- **Mostrar casilla de aceptación de marketing**: suma una casilla para que el comprador acepte recibir novedades.

## SEO y compartir

Textos e imagen para cuando el link se comparte en redes o WhatsApp. La imagen que se usa es el flyer del evento → ver [Imágenes del evento](/evento/imagenes/).

## Correo y plantillas

- **Correo electrónico de soporte**: la dirección de contacto que ve el comprador en los emails del evento.
- **Mensaje de pie de página de correo electrónico**: un texto que se suma al final de todos los emails de este evento.
- **Notificar al organizador de nuevos pedidos**: te llega un email por cada compra.

Los emails al comprador salen en el idioma de su navegador, y si Passix no tiene ese idioma, en español. Las fechas y horas van en la zona horaria del evento.

Acá también podés escribir **plantillas propias** para los emails automáticos, que reemplazan a las de tu organización solo en este evento → ver [Emails automáticos y plantillas](/organizacion/emails/).

## Misceláneo

- **Modo de visualización de precios**: elegís cómo ve el comprador los [impuestos y cargos](/pagos/impuestos-cargos/).

| Opción | Qué ve el comprador |
|---|---|
| **Incluye impuestos y tasas en el precio.** | Un solo precio final, con todo adentro. |
| **Mostrar impuestos y tarifas por separado** | El precio de la entrada y, debajo, los cargos discriminados. |

- **Ocultar página de inicio**: saca del menú lateral la pantalla **Empezando** (la lista de pasos para preparar el evento). Útil cuando ya sabés el circuito y no querés el recordatorio.

## Zona de peligro

Al fondo de la configuración están las acciones que no se deshacen solas. Solo los administradores de la cuenta pueden usarlas: si no lo sos, vas a ver **Acceso de administrador requerido**.

### Archivar

**Archivar evento** saca el evento de la vista pública sin borrar nada: deja de ser visible y de venderse, pero conservás los pedidos, los asistentes y los reportes. Es reversible con **Restaurar evento**.

Es lo que querés en el 95% de los casos: un evento que ya pasó, o uno que se suspendió.

### Eliminar

**Eliminar evento** borra el evento y todos sus datos asociados, de forma permanente. Para confirmarlo tenés que **escribir una palabra de confirmación**.

:::caution
Un evento con **pedidos completados no se puede eliminar**. Passix te lo va a impedir y te va a pedir que primero canceles esos pedidos.

Esto es a propósito: esos pedidos son el respaldo de una venta real. Si lo que querés es sacar el evento de circulación, **archivalo** — no lo elimines.
:::

## Duplicar un evento

Si repetís una fecha, no arranques de cero: en el listado de eventos, desde el menú de la tarjeta del evento, elegí **Duplicar evento**.

Se abre un formulario donde ponés el **nombre y las fechas nuevas** y tildás qué querés copiar:

| Se puede copiar | |
|---|---|
| **Productos** | Tus entradas con precios y stock. |
| **Preguntas** | Las [preguntas del checkout](/evento/preguntas/). |
| **Ajustes** | La configuración del evento. |
| **Códigos promocionales** | Los [códigos](/evento/codigos-promocionales/). Se copian aunque no copies las entradas: en ese caso quedan sin restricción de entradas hasta que los vuelvas a asociar. |
| **Asignaciones de capacidad** | Los topes de [aforo](/evento/capacidad/). |
| **Listas de registro** | Las [listas de check-in](/check-in/listas/). |
| **Imagen de portada del evento** | El flyer **y el banner destacado**. |
| **Logo de la entrada** | El logo del [diseño de entradas](/evento/diseno-entradas/). |
| **Webhooks** y **Afiliados** | Las integraciones y los [afiliados](/organizacion/afiliados/). |

El evento nuevo se crea en **Borrador**, con cero ventas y sus propias entradas y QR.

:::caution
Lo que **no** se copia: las **secciones de [asientos numerados](/evento/asientos/)**. Si tu evento vende butacas, tenés que volver a armar el plano en el evento duplicado.
:::

:::tip
Cargá bien la zona horaria y la divisa **antes** de vender: cambiarlas con ventas hechas puede confundir reportes.
:::
