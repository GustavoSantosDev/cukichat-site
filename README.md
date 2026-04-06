# CukiChat Landing

Landing page de presentacion publica para `cukichat.com`, separada del backend y de la app Flutter.

## Stack
- HTML
- CSS
- JavaScript (vanilla)

## Estructura
- `index.html`
- `styles.css`
- `script.js`
- `vercel.json`

## Correr local
```bash
cd cukichat-site
python3 -m http.server 4173
```
Abrir `http://localhost:4173`.

## Deploy en Vercel
1. Crear repo nuevo en GitLab para esta carpeta.
2. Importar repo en Vercel.
3. Build command: vacio.
4. Output directory: `.`
5. Asignar dominio `cukichat.com` o `www.cukichat.com`.

## Nota
Esta landing es estatica para presentacion y marketing. La app productiva sigue en sus repos separados (Rails/Go/Flutter).
