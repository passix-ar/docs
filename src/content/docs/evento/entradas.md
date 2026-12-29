---
title: Entradas y productos
description: Creá entradas General, VIP, gratuitas, con donación o escalonadas, y controlá el stock.
sidebar:
  order: 3
---

Las **entradas** (productos) son lo que vendés dentro del evento. Podés tener varias, cada una con su precio, stock y reglas.

![Listado de entradas y productos del evento](/img/panel/ev-products.png)

## Crear una entrada

1. En el evento, andá a **Entradas y productos** (menú **Venta de entradas**).
2. Tocá **Crear** → **Entrada o producto**.
3. Completá:
   - **Nombre** (ej. General, VIP, Early Bird).
   - **Tipo de precio** (ver abajo).
   - **Cantidad disponible** (el stock; vacío es ilimitado).
   - **Descripción** opcional.
4. Tocá **Crear producto**.

## Tipos de precio

| Tipo | Descripción |
|---|---|
| **Producto de pago** | Precio fijo (ej. $10.000). |
| **Producto gratuito** | Sin costo; igual genera entrada con QR. Sirve también para anotarse a un evento sin cobrar. |
| **Donación / Producto de paga lo que quieras** | El comprador elige cuánto pagar, con un **Precio mínimo** opcional. |
| **Producto escalonado** | Varios precios en una misma entrada, cada uno con su etiqueta y su stock. |

## Niveles y preventas

Con un **Producto escalonado** armás preventas en una misma entrada: *Early Bird $8.000*, *2ª preventa $10.000*, *Puerta $12.000*. Cada nivel de **Niveles de precio** tiene su propia etiqueta, precio, cantidad y fechas de venta.

### Liberar niveles en orden

Con **Liberar niveles en orden** prendido, cada nivel sale a la venta recién cuando se agotan o terminan los de arriba. La *2ª preventa* arranca sola cuando se vende la última *Early Bird*, sin que tengas que cambiar nada a mano.

1. Cargá los niveles en el orden en que se venden. Para cambiar el orden, arrastrá cada nivel desde los puntitos de arriba a la derecha.
2. Poné una **Cantidad disponible** en todos los niveles menos el último, que puede quedar ilimitado.
3. Prendé **Liberar niveles en orden**, abajo de **Agregar nivel**, y guardá.

En la página del evento, los niveles que todavía no salieron aparecen como **Aún no está a la venta**.

Un nivel le deja paso al siguiente cuando:

| Pasa esto | Ejemplo |
|---|---|
| Se vendió todo, o lo que queda no llega al **Mínimo por pedido** | Con un mínimo de 2 y una sola entrada libre, sale el nivel siguiente. |
| Pasó su **Fecha de finalización de la venta** | La *Early Bird* termina el viernes aunque le sobren entradas. |
| Está oculto con **Ocultar este nivel a los usuarios** | Un nivel oculto no frena a los de abajo. |

:::note
Las entradas que alguien tiene reservadas mientras paga cuentan como vendidas. Si esa compra no se completa, o si cancelás una entrada de un nivel anterior, ese nivel vuelve a tener lugar: se vende primero y el siguiente se cierra hasta que se agote de nuevo.
:::

La [venta en puerta](/check-in/taquilla/) y la carga de [asistentes a mano](/ventas/asistentes/#crear-un-asistente-a-mano) no siguen el orden: desde ahí podés vender o asignar cualquier nivel.

## Límites y disponibilidad

- **Mínimo por pedido** y **Máximo por pedido**: cuántas puede comprar una persona.
- **Período de venta** (**Fecha de inicio de la venta** y **Fecha de finalización de la venta**): desde y hasta cuándo está disponible. Fuera de esas fechas Passix **rechaza la compra**, aunque el comprador haya dejado la página abierta desde antes.
- **Ocultar este producto a los clientes**: la entrada no se ve salvo con un [código promocional](/evento/codigos-promocionales/).
- **Cantidad disponible**: cuando se vende todo, la entrada aparece **Agotado** (podés activar la [lista de espera](/evento/lista-espera/) con **Habilitar lista de espera**).

## Categorías

Agrupá entradas en categorías (ej. "Preventas", "Combos", "Mesas") con **Crear** → **Categoría**, para ordenar la página del comprador. Con **¿Ocultar esta categoría?** la ocultás completa al público.

## Butacas numeradas

Si querés que el comprador elija **dónde se sienta**, vinculá la entrada a una sección de asientos: se le abre un plano de la sala y elige su butaca. La entrada sigue siendo la misma, solo cambia cómo se compra. Ver [Asientos numerados](/evento/asientos/).

## Impuestos y cargos

A cada entrada podés asociarle impuestos o tarifas, en su sección **Impuestos y honorarios**. Ver [Impuestos y cargos](/pagos/impuestos-cargos/).

:::caution
Si bajás el stock por debajo de lo ya vendido, Passix no cancela entradas existentes: simplemente no permite vender más.
:::
