---
title: Webhooks
description: Recibí notificaciones en tiempo real de eventos en Passix para integrar con tus sistemas.
sidebar:
  order: 2
---

Los **webhooks** te permiten enterarte al instante de lo que pasa en Passix (una venta, un check-in, un reembolso) sin estar consultando la [API](/tecnico/api/) todo el tiempo. Sirven para integrar con tu CRM, tus herramientas de marketing o tu base de datos.

![Configuración de webhooks](/img/panel/ev-webhooks.png)

## Cómo funcionan

1. Configurás una URL tuya (un endpoint HTTPS).
2. Cuando pasa algo a lo que te suscribiste, Passix le manda un `POST` con los datos en JSON.
3. Tu servidor lo procesa (guarda la venta, dispara un email, etc.).

## Configurar un webhook

1. Andá a **Webhooks**: en el menú del organizador, para todos tus eventos, o en el menú **Integraciones** de un evento, para ese evento solo.
2. Tocá **Agregar Webhook**.
3. Ingresá la URL de tu endpoint.
4. Elegí los eventos a los que te querés suscribir.
5. Guardá.

## Eventos

| Evento | Cuándo se dispara |
|---|---|
| `order.created` | Se confirmó un pedido: MercadoPago aprobó el pago, el pedido es gratis o quedó esperando un [pago offline](/pagos/offline/). También cuando cargás un asistente a mano. |
| `order.marked_as_paid` | Marcaste como pagado un pedido con pago offline. |
| `order.updated` | Se editaron los datos de un pedido. |
| `order.refunded` | Se registró el reembolso total de un pedido, hecho desde MercadoPago. |
| `order.cancelled` | Se canceló un pedido. |
| `attendee.created` · `attendee.updated` · `attendee.cancelled` | Cambios en un asistente. |
| `checkin.created` | Se validó un asistente en la puerta. |
| `checkin.deleted` | Se deshizo un check-in. |
| `product.created` · `product.updated` · `product.deleted` | Cambios en las entradas o productos. |
| `event.created` · `event.updated` · `event.archived` | Cambios en el evento. |

## Qué llega

Cada notificación es un JSON con tres campos:

```json
{
  "event_type": "order.created",
  "event_sent_at": "2026-12-06T00:30:00+00:00",
  "payload": {
    "id": 1234,
    "public_id": "O-ABC123XY",
    "status": "COMPLETED",
    "payment_status": "PAYMENT_RECEIVED",
    "currency": "ARS",
    "total_gross": 30000,
    "first_name": "Ana",
    "last_name": "Pérez",
    "email": "ana@ejemplo.com",
    "event_id": 56,
    "order_items": [ … ],
    "attendees": [ … ]
  }
}
```

- `event_type`: el evento de la tabla de arriba.
- `event_sent_at`: cuándo se mandó, en hora UTC.
- `payload`: el objeto completo. En los eventos `order.*` es el pedido, con sus entradas (`order_items`), sus asistentes (`attendees`) y las respuestas a las preguntas. En los `attendee.*`, el asistente; en los `checkin.*`, el check-in; y así.

## Verificar que viene de Passix

Cada webhook tiene un **secreto** que se genera al crearlo. Cada envío trae el header `Signature`: es el HMAC-SHA256 del body del pedido, en hexadecimal, firmado con ese secreto. Calculalo en tu servidor sobre el body tal como llegó y comparalo con el header; si no coinciden, descartá la notificación.

```js
// Node.js
const crypto = require('crypto');
const firma = crypto.createHmac('sha256', SECRETO).update(bodyCrudo).digest('hex');
const valido = crypto.timingSafeEqual(Buffer.from(firma), Buffer.from(req.headers['signature']));
```

Guardá el secreto como cualquier contraseña.

## Buenas prácticas

- Respondé rápido con un `2xx`: Passix espera hasta 3 segundos. Lo pesado, procesalo después.
- **Passix no reintenta**: si tu endpoint está caído o tarda más, esa notificación se pierde. Para no perder ventas, cada tanto compará con tus [pedidos](/ventas/ordenes/) o con la [API pública](/tecnico/api/).
- Hacé tu endpoint **idempotente**: guardate qué pedidos ya procesaste, así un mismo pedido no se carga dos veces (por ejemplo, `order.created` y después `order.marked_as_paid`).
- En la pantalla de cada webhook ves los últimos envíos y lo que respondió tu endpoint: es lo primero que conviene mirar si algo no llega.

## Probarlo

Mientras desarrollás, podés usar herramientas como **Webhook.site** o **ngrok** para ver qué llega y probar tu endpoint.

:::note
Si solo querés leer datos cuando los necesitás, usá la [API pública](/tecnico/api/). Si querés reaccionar en tiempo real, usá webhooks.
:::
