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
- Cargar o corregir su **WhatsApp** y volver a mandar el mensaje → ver [Mandar las entradas por WhatsApp](#mandar-las-entradas-por-whatsapp).

## Mandar las entradas por WhatsApp

En un pedido **Completado**, la sección **WhatsApp** muestra el número del pedido y cómo salió el último mensaje con el link a las entradas. Desde ahí podés cargar un número si el pedido no tenía, corregir uno mal escrito y volver a mandar el mensaje.

1. Abrí el pedido y desplegá **WhatsApp**.
2. Completá **WhatsApp** con el celular: si es de Argentina, con la característica (por ejemplo `341 512 3456`); si es de otro país, con `+` y el código del país. Abajo del campo ves cómo queda el número.
3. Tocá **Enviar por WhatsApp**. El mensaje sale al número que cargaste.

Para cargar o corregir el número, tu cuenta tiene que tener el email confirmado. El estado del mensaje se actualiza solo:

| Estado | Significado |
|---|---|
| **Todavía no se envió** | El número está cargado y el mensaje está por salir. |
| **Enviando** | El mensaje está saliendo. Hasta que termine, no se puede volver a mandar. |
| **Enviado** | WhatsApp recibió el mensaje para entregarlo. |
| **Entregado** | El mensaje llegó al celular. |
| **Leído** | La persona abrió el mensaje. |
| **Fallido** | No se pudo mandar. Abajo dice por qué: el número no tiene WhatsApp, o el número o tu cuenta llegaron al límite de mensajes del día. |
| **Sin confirmar** | No se sabe si el mensaje salió, así que no se puede volver a mandar por WhatsApp. Usá **Reenviar correo electrónico del pedido**. |

## Exportar

Con **Exportar**, arriba de la lista, bajás los pedidos en CSV para tu contabilidad. Los totales por día y por entrada están en [Reportes](/ventas/reportes/).

:::tip
Si un comprador dice que "no le llegó la entrada", lo más rápido es abrir su pedido y usar **Reenviar correo electrónico del pedido** (pedile que revise spam). Si dejó su WhatsApp al comprar, el link también le llegó por ahí. **Reenviar correo electrónico del pedido** manda solo el email: para volver a mandarlo por WhatsApp, usá **Enviar por WhatsApp**.
:::
