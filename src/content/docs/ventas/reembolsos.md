---
title: Reembolsos y cancelaciones
description: Cómo devolver el dinero de un pedido y cancelar entradas.
sidebar:
  order: 3
---

El reembolso se hace **desde MercadoPago**, y la cancelación de las entradas, **desde Passix**. Son dos pasos distintos, y conviene hacer los dos.

## Devolver el dinero

Passix no inicia reembolsos: la plata está en **tu** cuenta de MercadoPago, así que la devolvés desde ahí.

1. En MercadoPago, buscá el pago del comprador en tu actividad.
2. Elegí **devolver el dinero** y confirmá.

Cuando MercadoPago confirma un reembolso, sea **total** o **parcial**, Passix lo registra solo:

| Devolviste | El pedido queda como |
|---|---|
| Una parte | **Reembolsado parcialmente**, con lo devuelto hasta ahora en **Total reembolsado** |
| Otra parte más | Se suma a **Total reembolsado** |
| Todo | **Reembolsado** |

Con cada reembolso, el comprador recibe un email con el monto de esa devolución.

:::note[Cobros dobles y contracargos]
Si MercadoPago le cobró dos veces el mismo pedido y le devolvés el cobro de más, el pedido **no cambia**: sigue pagado y con sus entradas. Si el comprador desconoce el pago ante su banco (un **contracargo**) y no le habías devuelto nada, el pedido figura como **Reembolsado**, sin mandarle email.
:::

Si devolvés una parte, cancelá en Passix las entradas que correspondan: el reembolso no las cancela.

## Cancelar las entradas

El reembolso **no cancela las entradas**: el QR sigue siendo válido hasta que lo cancelás. Para que no puedan entrar con él:

1. Andá a [Pedidos](/ventas/ordenes/) y abrí el pedido.
2. Elegí **Cancelar**.

Al cancelar, el **QR deja de ser válido** (en la puerta da inválido) y se **libera el stock**, junto con las [butacas](/evento/asientos/) si el evento tiene asientos numerados. También podés cancelar un [asistente puntual](/ventas/asistentes/) sin tocar el resto del pedido.

## Cancelar vs. reembolsar

| Acción | Dónde | Qué hace |
|---|---|---|
| Reembolsar | MercadoPago | Devuelve el dinero. No toca las entradas. |
| **Cancelar pedido** | Passix | Invalida el QR y libera stock y butacas. No devuelve dinero. |

## Plazos

Los tiempos de acreditación del reembolso dependen de **MercadoPago** y del medio de pago original (puede tardar días hábiles). Avisale eso al comprador.

:::caution
Definí y comunicá tu **política de reembolsos** en los [términos del evento](/evento/configuracion/) antes de vender. Evita malentendidos.
:::
