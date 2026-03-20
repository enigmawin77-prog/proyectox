# Saidex 4.0 - Estructura del Proyecto

## Estructura de archivos

```
monster/
├── index.html          # Página principal
├── servicios.html      # Página de servicios (catálogo extenso, preparada para BD)
├── css/
│   ├── variables.css   # Variables CSS (colores, fuentes)
│   ├── base.css        # Reset, tipografía, botones
│   ├── header.css      # Navbar
│   ├── hero.css        # Sección hero
│   ├── sections.css    # Features, Authority
│   ├── servicios.css   # Sección servicios
│   ├── cta-footer.css  # CTA banner y footer
│   ├── chatbot.css     # Estilos del chatbot
│   └── responsive.css  # Media queries
├── js/
│   ├── main.js         # Navegación, scroll, efectos
│   ├── chatbot.js      # Lógica del chatbot
│   └── servicios-data.js # Ejemplo de datos para futura BD/API
└── images/
    └── Logo.PNG
```

## Orden de carga CSS

Los archivos se cargan en orden para respetar dependencias (variables primero, responsive al final).

## Página de Servicios

- **servicios.html** es una página independiente con el catálogo completo.
- El contenedor `#servicios-lista` está preparado para cargar datos desde una API o base de datos.
- Ver `js/servicios-data.js` como ejemplo de estructura de datos.

## Modificar estilos

- **Colores/fuentes:** `css/variables.css`
- **Header/nav:** `css/header.css`
- **Servicios:** `css/servicios.css`
- **Chatbot:** `css/chatbot.css`
- **Responsive:** `css/responsive.css`
