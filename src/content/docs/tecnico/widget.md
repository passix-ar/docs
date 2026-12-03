---
title: Widget embebible
description: Mostrá las entradas de tu evento en tu propia web y vendé con el checkout de Passix.
sidebar:
  order: 3
---

El **widget** muestra las entradas de tu evento dentro de tu web: el comprador las elige ahí, sin tener que buscar el evento en Passix.

![Widget embebible del evento](/img/panel/ev-widget.png)

## Insertarlo en tu sitio

1. En el evento, andá a **Insertar widget** (menú **Integraciones**).
2. En **Configuración del widget** elegí los **Colores** y la **Apariencia**: fondo, color primario, textos, **Texto del botón Continuar** y **Relleno**. A la derecha ves la **Vista previa del widget**.
3. En **Código de incrustación**, copiá las dos partes:
   - el código que va en el `<head>` de tu sitio;
   - el **Script de incrustación**, que va donde quieras que aparezca el widget.

Si tu sitio está hecho con React u otro framework, en **Código del componente** tenés un ejemplo de uso.

## Cómo compra la gente

1. El comprador elige las entradas en el widget, dentro de tu sitio.
2. Al tocar **Continuar**, el checkout de Passix se abre en una **pestaña nueva**: ahí carga sus datos y paga con MercadoPago o con el pago offline.
3. La entrada le llega por email, igual que en cualquier compra.

## Recomendaciones

- Probalo en tu sitio antes de difundirlo: hacé una compra de prueba de punta a punta.
- Si necesitás enterarte de cada venta en tu sistema, usá [Webhooks](/tecnico/webhooks/): el widget no le avisa a tu página cuando termina la compra.

## Estilos

El widget carga sus propios estilos. Los colores se cambian desde **Configuración del widget**, no con el CSS de tu página.

:::tip
Para mostrar tus eventos con tu propio diseño, en vez del widget, usá la [API pública](/tecnico/api/).
:::
