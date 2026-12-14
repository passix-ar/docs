---
title: Venta en puerta
description: Vendé entradas el día del evento desde el celular, con un link y un PIN, y cobrá en efectivo, con Mercado Pago u otro medio.
sidebar:
  order: 3
---

La **venta en puerta** sirve para vender entradas el día del evento. Tu personal entra a una **caja** desde el celular con un **link y un PIN**, sin cuenta en Passix, arma la venta y la cobra. Las entradas salen en el momento, se descuentan del mismo stock que la venta online y quedan registradas con quién vendió y cómo se cobró.

:::note
La venta en puerta se habilita **por cuenta**. Si en **Venta en puerta** te aparece *La venta en puerta no está habilitada para tu cuenta*, tocá **Escribinos por WhatsApp** y te la habilitamos.
:::

## Crear una caja

1. En el evento, andá a **Venta en puerta** (menú **Venta de entradas**) y tocá **Crear caja**.
2. Ponele un **Nombre**, por ejemplo *Entrada principal*.
3. Elegí qué se vende ahí:
   - Con **Vender lo que se vende online** prendido, la caja vende lo mismo que tu página, dentro de sus fechas de venta.
   - Apagalo para elegir los productos. Así podés vender en la puerta entradas **ocultas** o que ya cerraron su venta online.
4. Si querés que el personal pueda emitir entradas sin cargo, prendé **Permitir cortesías**.
5. En **Al cobrar** dejá **Escanean el QR**, o elegí [paga y pasa](#paga-y-pasa) si el comprador entra apenas paga.
6. Tocá **Crear caja**. Passix te muestra el **link** y el **PIN**.

![La venta en puerta en el panel del evento](/img/panel/ev-box-office.png)

:::caution
El **PIN se muestra una sola vez**. Anotalo y compartilo, junto con el link, solo con el personal de la caja: cualquiera que tenga los dos puede vender entradas de tu evento.
:::

Creá una caja por cada punto de venta: cada una tiene su link, su PIN y su arqueo. Desde el menú **⋮** de cada caja podés:

| Acción | Para qué |
|---|---|
| **Editar** | Cambiar el nombre, los productos, las cortesías o qué pasa **Al cobrar**. |
| **Arqueo** | Ver lo vendido por operador y medio de pago. |
| **Copiar enlace** / **Abrir caja** | Pasarle el link al personal o abrirla vos. |
| **Resetear PIN** | Generar un PIN nuevo. Se cierra la sesión de todos los que vendían con el anterior. |
| **Borrar caja** | Cerrar la sesión de su personal. Las ventas se conservan. |

## Vender

1. Abrí el link de la caja en el celular.
2. Completá **Tu nombre** (queda en cada venta que hagas) y el **PIN**, y tocá **Empezar a vender**.
3. Sumá entradas con **+** y **−**. Si el evento tiene [asientos numerados](/evento/asientos/), elegí las butacas en el mapa.
4. Si el comprador quiere las entradas por mail, cargá su email en **Comprador (opcional)**. Si no, se las podés mostrar o imprimir en el momento.
5. Tocá **Cobrar** y elegí cómo paga:

| Medio | Cómo se cobra |
|---|---|
| **Efectivo** | Cargá el **Monto recibido** y Passix te muestra el **Vuelto**. Tocá **Completar venta**. |
| **Mercado Pago** | Tocá **Mostrar código QR**: el comprador lo escanea con la cámara del celular y paga. La venta se completa sola cuando entra el pago. |
| **Otro medio** | Por ejemplo, transferencia o posnet. Cargá en **Referencia** dónde se pagó y tocá **Completar venta**. |
| **Cortesía** | Solo si la caja permite cortesías. Las entradas salen sin cargo y la venta queda en cero. |

6. Vas a ver **Venta completada**. Desde ahí podés tocar **Ver entradas** para mostrarlas o imprimirlas, mandarlas por email, y empezar una **Nueva venta**.

![Vender desde el celular](/img/panel/taquilla-vender.png)

**Mercado Pago** aparece si tenés [Mercado Pago conectado](/pagos/mercadopago/) y el evento lo acepta.

:::tip
Mientras cobrás, las entradas y las butacas quedan **reservadas por 30 minutos**. Si el comprador se arrepiente, tocá **Volver a la venta** y se liberan.
:::

## Paga y pasa

En muchas puertas el comprador paga y entra, sin que nadie le escanee el QR. Con **paga y pasa**, la caja marca el ingreso de las entradas apenas se completa la venta: el contador de ingresos queda al día, y esas entradas ya no sirven para que entre otra persona.

1. En **Venta en puerta**, abrí el menú **⋮** de la caja y tocá **Editar**.
2. En **Al cobrar**, elegí **Paga y pasa** con la [lista de check-in](/check-in/listas/) donde se marcan los ingresos.
3. Si querés lo mismo en todas las cajas del evento, tildá **Aplicar a todas las cajas del evento**. También sirve para volver todas a **Escanean el QR** de una vez.

En la lista de cajas, cada una dice **Paga y pasa** o **Escanean el QR**.

Al completar una venta, la caja muestra cómo quedó el ingreso:

| Mensaje | Qué hacer |
|---|---|
| ***Ingreso marcado: pueden pasar*** | Nada: el comprador entra. |
| ***Se marcó el ingreso de 1 de 2 entradas: las demás tienen que escanear su QR*** | Alguna entrada no está en la lista elegida. Esas se escanean en la puerta. |
| ***No se marcó el ingreso: que escaneen el QR*** | Por ejemplo, se cortó la señal o la lista está cerrada. La venta queda cobrada igual: tocá **Reintentar** o escaneá el QR. |

Tené en cuenta:

- Una caja con paga y pasa **no anula ventas**, porque el comprador ya entró. Si hubo un error, la venta la cancela alguien de tu equipo desde [Pedidos](/ventas/ordenes/).
- La caja toma el cambio **cuando el personal entra con el PIN**. Si lo cambiás con la caja abierta, que salgan y vuelvan a entrar.
- Una venta de varias entradas marca todas. Si parte del grupo llega más tarde, su QR va a decir que ya ingresó.
- Si la gente puede salir y volver a entrar, usá sello o pulsera: su entrada ya figura como usada.

## Ventas: reenviar y anular

En la pestaña **Ventas** de la caja están las últimas 20 ventas. Tocá una para:

- **Mandar las entradas por mail.** Si la venta no tenía email, cargalo en **Enviar las entradas por email**. Si ya tenía, tocá **Reenviar entradas**. Cada venta se puede enviar hasta 3 veces cada 10 minutos.
- **Anular venta**, para corregir un error en el momento. **Anular venta** cancela las entradas y libera el stock y las butacas. Se puede solo:
  - si la caja **no es** [paga y pasa](#paga-y-pasa);
  - durante los **30 minutos** siguientes a la venta;
  - si **ninguna entrada se escaneó** todavía en la puerta;
  - si **no se cobró con Mercado Pago**. Esa venta se devuelve desde Mercado Pago (ver [Reembolsos](/ventas/reembolsos/)) y se cancela desde [Pedidos](/ventas/ordenes/).

Pasados los 30 minutos, la venta la cancela alguien de tu equipo desde [Pedidos](/ventas/ordenes/).

## Arqueo y control

En el panel, **Venta en puerta** → **⋮** → **Arqueo** muestra cuántas ventas hizo cada operador con cada medio de pago y cuánto suman. Las ventas anuladas no cuentan.

Para ver una venta en particular, abrila en [Pedidos](/ventas/ordenes/). En las ventas en puerta figuran también el **Operador**, el **Pago**, la **Referencia** y, si fue en efectivo, el **Monto recibido** y el **Vuelto**.

## Comisión

En la venta en puerta, el comprador **no paga cargo de plataforma**: paga el precio de la entrada. La comisión de Passix la asume el organizador:

- con **Mercado Pago**, se descuenta del cobro, igual que en la venta online;
- en **efectivo** u **otro medio**, no hay de dónde descontarla, así que la coordinamos con vos aparte.

Las cortesías no generan comisión.

## Si algo sale mal

| Qué pasa | Qué hacer |
|---|---|
| ***PIN incorrecto*** varias veces seguidas | Después de 5 intentos fallidos desde la misma conexión (los celulares en el mismo wifi cuentan juntos), o 20 en toda la caja, hay que esperar 15 minutos. Si no podés esperar, tocá **Resetear PIN** y pasale el nuevo a tu personal. |
| ***Tu sesión terminó*** | La sesión dura 24 horas. Volvé a entrar con tu nombre y el PIN. |
| Se perdió el PIN o lo tiene alguien que no debería | Tocá **Resetear PIN**: el anterior deja de servir en todos los celulares. |
| Se recargó la página en medio de un cobro | Volvé a abrir la caja: retoma la venta que estabas cobrando, mientras siga reservada. |
