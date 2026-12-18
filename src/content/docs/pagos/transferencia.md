---
title: Cobrar por transferencia
description: Tus compradores pagan con una transferencia bancaria y tu parte llega a tu banco a los minutos de cada venta.
sidebar:
  order: 2
---

Con el cobro por **transferencia**, el comprador paga desde la app de su banco o billetera a un **CVU** que se genera para su compra. El cobro lo procesa **Talo**. La entrada se emite sola apenas se acredita la transferencia, y tu parte llega a **tu** banco a los minutos de cada venta.

Funciona solo en eventos en **pesos**, y se suma a MercadoPago: el comprador elige con qué pagar.

## Cargar tu cuenta receptora

La cuenta receptora es la cuenta bancaria donde recibís tu parte. Se carga una vez para toda la organización.

1. Entrá a **Configuración de la cuenta → Pago y plan**.
2. En **Pagos por transferencia (Talo)**, completá **Titular de la cuenta** (como figura en el banco), **CUIT** y **CBU**.
3. Tocá **Guardar cuenta receptora**.

:::note
Solo el **dueño de la cuenta** (quien la creó) puede cargar o cambiar la cuenta receptora. El CBU tiene que estar a nombre de ese CUIT.
:::

Después la revisamos nosotros. Suele tardar menos de una hora, de 9 a 21. Mientras tanto ves el aviso **Estamos revisando esta cuenta** en **Pago y plan**, y la transferencia todavía no se puede prender en tus eventos: podés seguir vendiendo con MercadoPago. Apenas la aprobamos te llega un email, y desde ahí la activás en cada evento.

Si no la podemos aprobar, ves el aviso **No pudimos aprobar esta cuenta** y te llega un email. Escribinos a soporte para saber por qué, o cargá otra cuenta.

### Cambiar el CBU

Tocá **Cambiar CBU** y cargá el nuevo. También lo revisamos antes de usarlo: mientras tanto tus ventas siguen yendo al CBU anterior, sin cortar la venta. Desde que se aprueba, las ventas nuevas van al CBU nuevo; lo que ya estaba en camino sale al anterior. Te llega un email cada vez que cargás una cuenta y cuando la aprobamos.

El **CUIT no se puede cambiar**. Si lo necesitás, escribinos a soporte.

## Activarlo en cada evento

La transferencia no viene activada: la prendés evento por evento.

1. En la [configuración del evento](/evento/configuracion/), andá a **Pago y facturación**.
2. Tildá **Transferencia (Talo)** y guardá.

## Cómo se cobra

1. El comprador elige **Transferencia** en el checkout y toca **Pagar por transferencia**.
2. Ve el **CVU**, el **alias** y el monto exacto, con el tiempo que le queda para transferir.
3. Transfiere desde su banco. En su banco, el destinatario figura como **Talo**.
4. Apenas se acredita, se emiten las entradas y el pedido queda **Completado**.
5. Tu parte sale hacia tu banco en minutos.

**Tu parte** es el total que pagó el comprador menos la comisión de Passix y la comisión de Talo por la transferencia. La de Passix funciona igual que con MercadoPago → ver [Cómo cobra Passix](/pagos/como-cobra-passix/).

## Tus retiros

En **Configuración de la cuenta → Pago y plan**, debajo de tu cuenta receptora, están los **Últimos retiros** a tu banco, con su estado:

| Estado | Qué significa |
|---|---|
| **Enviado** | El retiro salió hacia tu banco. |
| **En curso** | Talo lo está procesando. |
| **Fallido** | El banco no lo aceptó. La plata sigue guardada y se reintenta sola. |

Si un retiro falla varias veces seguidas, ves el aviso **Los retiros a esta cuenta están en pausa**. No tenés que hacer nada: lo revisamos nosotros, y tus ventas quedan guardadas mientras tanto.

## Devolver una compra

Passix **no devuelve** los pagos por transferencia. Para devolver la plata, transferila desde tu banco a la cuenta de la que vino:

1. Andá a [Pedidos](/ventas/ordenes/) y abrí el pedido.
2. En **Quién pagó** tenés el **titular**, el **CUIT** y el **CBU o CVU** desde donde se hizo cada transferencia.
3. Transferí el monto desde tu banco a esa cuenta.
4. Volvé al pedido y elegí **Cancelar**, para que el QR deje de ser válido y se libere el lugar → ver [Reembolsos y cancelaciones](/ventas/reembolsos/).

:::caution
Usá los datos de **Quién pagó** solo para devolver la plata de esa compra.
:::

## Lo que Passix resuelve solo

Hay casos en que el comprador transfiere algo que no corresponde. Ahí la devolución la hace Passix, a la cuenta de origen, sin que hagas nada, y el comprador recibe un email:

- transfiere **de más**, hasta un 10% arriba del total: se emiten las entradas y se le devuelve la diferencia;
- la transferencia llega **después de que venció** el tiempo para pagar, o la compra quedó **incompleta** al vencer: se le devuelve todo y no se emiten entradas;
- transfiere para un pedido que **ya no espera** ese pago (por ejemplo, porque lo pagó con MercadoPago o se canceló): se le devuelve todo.

Lo que el comprador tiene que saber para pagar está en [Pagar por transferencia](/compradores/pagar-por-transferencia/).
