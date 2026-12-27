---
title: Asistentes
description: "La lista de personas con entrada: buscar, editar, reenviar QR y check-in manual."
sidebar:
  order: 2
---

Un **asistente** es cada persona que ingresa con una entrada. Un pedido de 3 entradas genera 3 asistentes, cada uno con su **QR** propio.

![Listado de asistentes](/img/panel/ev-attendees.png)

## Ver los asistentes

En el evento, andá a **Asistentes**. Ves nombre, email, tipo de entrada y estado de **check-in**. Podés **buscar** y **filtrar** (por entrada, por ingresados/pendientes).

Si tu evento tiene [asientos numerados](/evento/asientos/), aparece además la columna **Asiento** con la butaca de cada persona (por ejemplo `Sector VIP - A5`).

## Acciones

- **Reenviar correo de la entrada**: le vuelve a mandar su entrada con QR.
- **Editar** nombre/datos del asistente.
- Marcar el ingreso a mano (útil si no tiene el QR): se hace en la puerta, buscándolo por nombre en la lista de registro y tocando **Registrar entrada**. Ver [Escanear](/check-in/escanear/).
- **Cancelar** una entrada puntual. Si el evento tiene butacas, se **libera su asiento** y vuelve a estar disponible en el plano.
- Ver las **respuestas** a las [preguntas por asistente](/evento/preguntas/).

## Crear un asistente a mano

Podés **agregar un asistente** manualmente (ej. invitados, prensa, cortesías, o alguien que te pagó por fuera) sin pasar por el checkout. Se le genera su entrada con QR igual que a una compra normal.

1. En **Asistentes**, tocá **Crear**.
2. Elegí la **entrada** y completá sus datos.
3. Si querés que la entrada también le llegue por WhatsApp, completá **WhatsApp (opcional)** con su celular: si es de Argentina, con la característica (por ejemplo `341 512 3456`); si es de otro país, con `+` y el código del país. Abajo del campo ves cómo queda el número.
4. Si esa entrada tiene [asientos numerados](/evento/asientos/), aparece el plano: elegí una butaca **libre** o una **bloqueada** (las punteadas). Las vendidas y reservadas no se pueden elegir.

Al guardar, la butaca queda vendida a su nombre y sale en su entrada, en el email y en el escáner, igual que en una compra normal. Si alguien la tomó mientras elegías, Passix te avisa que ya no está disponible.

Si cargaste su WhatsApp, le llega un mensaje con el link a su pedido, desde donde ve y descarga su entrada, en el **Idioma** que elegiste. Sale aunque apagues **Enviar la confirmación del pedido y el correo de la entrada**. El campo aparece cuando tu cuenta tiene el email confirmado.

Con el WhatsApp cargado, el email pasa a ser opcional: alcanza con uno de los dos, pero sin ninguno no se puede crear. Sin email no le llega ningún correo (ni la entrada, ni los mensajes que le mandes, ni los avisos de cambios del evento): solo le llega el WhatsApp con el link a su pedido. Si el campo de WhatsApp no aparece, el email sigue siendo obligatorio. Después lo podés **Editar** como a cualquier asistente, aunque no tenga email.

:::caution[Revisá el número antes de guardar]
Si el número está mal, el mensaje le llega a otra persona. Para corregirlo, buscá su pedido en **Pedidos** y volvé a mandarlo desde la sección **WhatsApp**: ver [Mandar las entradas por WhatsApp](/ventas/ordenes/#mandar-las-entradas-por-whatsapp). **Reenviar correo de la entrada** manda solo el email.
:::

## Exportar

Con **Exportar**, arriba de la lista, bajás los asistentes en CSV (con sus respuestas y, si corresponde, su asiento) para control en puerta o acreditación.

:::tip
Para acreditaciones grandes, exportá la lista ordenada por apellido y llevala también impresa como respaldo por si falla la conexión.
:::
