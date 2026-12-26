# Phabs Editing: sitio

Archivos: index.html, favicon.svg, robots.txt, sitemap.xml, functions/api/contact.js, schema.sql.

Antes de subir, reemplaza `https://TU-DOMINIO.com` por la URL real:

    sed -i 's#https://TU-DOMINIO.com#https://TU-URL-REAL#g' index.html robots.txt sitemap.xml

Base de datos (Cloudflare D1):

    npx wrangler d1 create leads-db
    npx wrangler d1 execute leads-db --remote --file=schema.sql

Ver mensajes recibidos:

    npx wrangler d1 execute leads-db --remote --command "SELECT * FROM leads ORDER BY id DESC"
