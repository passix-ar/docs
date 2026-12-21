---
title: Pedidos
description: "Consultá, filtrá y gestioná cada compra: estados, pagos, reenvíos y cancelaciones."
sidebar:
  order: 1
---

Un **pedido** es cada compra que hace una persona. Agrupa una o más entradas y guarda el estado del pago, los datos del comprador y las respuestas del checkout.

![Listado de pedidos](/img/panel/ev-orders.png)

## Ver los pedidos

En el evento, andá a **Pedidos** (menú **Venta de entradas**). Ves la lista con el cliente, el detalle del pedido, el monto, el pago y el estado. Podés buscar por nombre o email y filtrar por estado.

## Estados

| Estado | Significado |
|---|---|
| **Completado** | Pago confirmado, entradas emitidas. |
| **Reservado** | El comprador está pagando: las entradas se le guardan durante el tiempo de espera del pedido. |
| **Esperando pago** | MercadoPago todavía no confirmó el pago (por ejemplo, un cupón de efectivo). |
| **Esperando pago offline** | Falta que confirmes un [pago offline](/pagos/offline/). |
| **Pago fallido** | El pago no se pudo completar. |
| **Reembolsado** | Se devolvió el total desde MercadoPago (Passix lo registra solo). |
| **Cancelado** | Anulado; el stock se libera. |
| **Abandonado** | La reserva venció sin que se pagara. |

Las [ventas en puerta](/check-in/taquilla/) muestran además el **Operador** que vendió y el **Pago** con que se cobró.

## Acciones sobre un pedido

Abriendo un pedido podés:

- **Reenviar correo electrónico del pedido**, con las entradas.
- **Marcar como pagado** (para [pago offline](/pagos/offline/)).
- **Cancelar pedido** y liberar el stock.
- Los **reembolsos** se hacen desde MercadoPago, no desde acá → ver [Reembolsos](/ventas/reembolsos/).
- Ver las **respuestas** a las [preguntas del checkout](/evento/preguntas/).
- Editar datos del comprador o de los asistentes.

## Exportar

Con **Exportar**, arriba de la lista, bajás los pedidos en CSV para tu contabilidad. Los totales por día y por entrada están en [Reportes](/ventas/reportes/).

:::tip
Si un comprador dice que "no le llegó la entrada", lo más rápido es abrir su pedido y usar **Reenviar correo electrónico del pedido** (pedile que revise spam). Si dejó su WhatsApp al comprar, el link también le llegó por ahí. **Reenviar correo electrónico del pedido** manda solo el email.
:::
