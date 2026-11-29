# AEE Sulzbach Webseite

Das **A**ktionsbündnis für **e**rneuerbare **E**nergien (AEE) ist ein Bündnis von enagierten Menschen die den Ausbau und den Nutzen von Erneuerbaren Energien in Sulzbach am Taunus vorran bringen wollen. Das Bündnis gestalten Events und Berät im Themenkomplex Erneuerbare Energien. 

Diese Repository beinhaltet die Webseite des Bündnis. 

## Lokale Entwicklung

```sh
npm install
npm run dev
```

Mit `npm run build` werden alle Seiten einschließlich der Termin-Collection gebaut.

Auf NTFS-Laufwerken mit aktivierten Datenströmen können virtuelle Module wie
`astro:content` und `astro:assets` fälschlich als installiertes Paket erkannt
werden. Die Vite-Einstellungen in [astro.config.mjs](./astro.config.mjs)
verhindern diese Paketauflösung und verwenden für Assets und das SSR-Manifest
direkt Astros virtuelle Modul-IDs. Diese Einstellungen sind auch auf anderen
Dateisystemen nutzbar.

Falls die optionale Bildbibliothek Sharp wegen einer global installierten
libvips-Version nicht installiert wird, lassen sich die vorgefertigten Binärdateien
unter Linux so installieren:

```sh
SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm install --include=optional
```


