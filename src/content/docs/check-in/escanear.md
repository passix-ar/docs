---
title: Escanear y validar QR
description: Cómo validar entradas en la puerta con el celular, sin duplicados.
sidebar:
  order: 2
---

El día del evento validás las entradas escaneando el **QR** de cada asistente desde el celular. Es rápido y evita entradas duplicadas.

## Antes del evento

1. Creá una o varias [listas de registro](/check-in/listas/).
2. Copiá el **link de la lista** y pasáselo a tu **staff de puerta**.
3. Probá el escaneo con una entrada de prueba.

:::tip
El link de check-in **no requiere cuenta ni login**: quien lo tenga puede escanear. Compartilo solo con tu staff de confianza.
:::

## Escanear en la puerta

1. Abrí el **link de la lista de registro** desde el celular. Al abrirlo, el celular **baja la lista completa** de asistentes: esperá a que diga que está sincronizada. Si la lista tiene **instrucciones para la puerta**, aparecen la primera vez: leelas y tocá **Entendido**.
2. Permití el acceso a la **cámara**.
3. Apuntá al **QR** del asistente.
4. El resultado es inmediato, porque se resuelve en el mismo celular sin esperar a internet:

| Resultado | Significado |
|---|---|
| 🟢 **Registrado** | Entrada correcta, primer ingreso. Dejá pasar. |
| 🔴 **Ya estaba registrado** | El QR ya fue escaneado antes. Posible duplicado. |
| 🔴 **No es válida para esta lista** | La entrada es de otro tipo o de otra lista. |
| 🔴 **Entrada cancelada** | El pedido o la entrada se cancelaron. |
| 🔴 **Pedido no pagado** | El pedido todavía espera el pago (por ejemplo, un pago offline). |
| 🔴 **Asistente no encontrado** | El QR no es de este evento. |

El aviso de cada escaneo muestra el **nombre** del asistente y el **tipo de entrada**. Si tu evento tiene [asientos numerados](/evento/asientos/), suma la **butaca**: por ejemplo `VIP · Platea B7`. Sirve para indicarle en el momento dónde sentarse, sin tener que buscar el pedido.

Al lado del nombre de la lista ves cuántos **ingresaron sobre el total** (por ejemplo `120/340`). Cuenta también los ingresos que el celular todavía no envió por falta de señal.

## Últimos escaneos

Debajo del estado de sincronización queda el **último escaneo** con su resultado. Tocalo para ver los últimos 20: quién era, qué entrada traía y si pasó, ya había ingresado o fue rechazado.

Si un ingreso que se registró sin señal después es **rechazado** por Passix (por ejemplo, porque la entrada se canceló mientras tanto), ese escaneo pasa a **rojo** y aparece el aviso con la cantidad (por ejemplo **2 rechazados**): es alguien que entró sin una entrada válida.

## Si se corta la señal

El escáner **sigue funcionando sin conexión**. Los ingresos quedan guardados en el celular y se envían solos cuando vuelve la señal. Debajo del título vas a ver en qué estado está:

| Mensaje | Qué significa |
|---|---|
| **Todos los check-ins sincronizados** | Todo está registrado en Passix. |
| **Sincronizando N check-in(s)…** | Hay ingresos esperando para enviarse. |
| **Sin conexión — el escáner sigue funcionando** | Seguí escaneando: se envían cuando vuelva la señal. |

Con señal, la lista se actualiza sola, así que también ves las ventas de último momento y los ingresos que registró otro celular.

Si se cierra la pestaña o se reinicia el celular sin señal, el escáner **vuelve a abrir igual** con la lista que ya tenía, y los ingresos pendientes se envían cuando vuelve la conexión.

:::caution
Para que abra sin señal, el celular tiene que haber abierto ese link con conexión **el mismo día del evento**, antes de abrir la puerta. Hacelo en cada celular que vaya a escanear.
:::

## Consejos de operación

- Poné **varias personas** escaneando en paralelo en horas pico (cada una con su lista).
- Abrí la lista **con señal antes de que empiece a entrar la gente**, para que el celular baje la lista completa.
- Cargá los celulares o llevá **baterías**; la cámara consume.
- Si también vendés entradas en la puerta, usá la [venta en puerta](/check-in/taquilla/): las entradas salen en el momento y el escáner las reconoce.
- Si un asistente no encuentra su QR, buscalo por **nombre o email** en [Asistentes](/ventas/asistentes/) y validá manualmente.

## Check-in manual

Si alguien llega sin el QR (batería muerta, no le llegó el mail), podés buscarlo en la lista de asistentes y marcar el ingreso **a mano** tras verificar su identidad.

:::note
Cada QR se valida **una sola vez**. Si un QR ya fue escaneado, vuelve a aparecer como **ya usado**: así evitás que entren dos veces con la misma entrada.
:::
