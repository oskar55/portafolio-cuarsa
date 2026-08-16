# Portafolio Cuarsa Studio

Sitio estático de una sola página que muestra el portafolio de sitios web desarrollados por **Cuarsa Studio**, con la identidad visual de la marca (colores, tipografías Bricolage Grotesque y Caveat).

Pensado para enviarle el enlace a clientes potenciales cuando quieren ver trabajo realizado.

## Estructura

```
index.html
assets/
  css/styles.css
  js/script.js   ← aquí vive la lista de proyectos del portafolio
```

## Agregar o editar un proyecto

Edita el arreglo `proyectos` en [assets/js/script.js](assets/js/script.js):

```js
{
  nombre: "Nombre del cliente",
  categoria: "Categoría / industria",
  url: "https://sitio-del-cliente.com/",
  color: "navy" // navy | blue | purple | lime
}
```

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (puede ser público o privado con GitHub Pro).
2. Sube este proyecto:
   ```bash
   git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
   git branch -M main
   git push -u origin main
   ```
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`.
4. En un par de minutos el sitio queda publicado en `https://<tu-usuario>.github.io/<tu-repo>/`.
