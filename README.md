# LiDAR Scene Studio — browser-only edition (experimental)

Upload the contents of this directory to GitHub Pages or any HTTPS static web host, and open `index.html`. No Python, ArcPy, server-side converter, account or installation is required for local conversion. Internet access is needed for ArcGIS Maps SDK 4.31, online basemaps/elevation and laz-perf 0.0.7 (WebAssembly LAZ decoding). Use a current desktop browser with WebGL 2, Web Workers and CompressionStream support. Do not open index.html using file://; serve it over HTTPS or localhost. For local development, any static HTTP server works.

## Workflow
1. Select a LAS/LAZ file, or try the included synthetic sample. Verify the source horizontal coordinate system (EPSG/WKID) and vertical units. Embedded metadata is used when available; unknown CRS requires manual entry.
2. Display the cloud, change the basemap, color, point size and terrain options. Preview may sample points.
3. Choose Download .slpk (experimental). Export re-reads every point (up to 1,000,000), projects XY to WGS84, converts elevation units to meters, and builds an I3S 2.0 point-cloud package with JavaScript. Preview offsets and styles are not exported. No source file is uploaded. If using the optional vertical WKID, enter the correct **meter-based output vertical CRS**; no vertical datum transformation is performed.
4. Validate the file in ArcGIS Pro (Validate Scene Layer) and open it before attempting to publish it in ArcGIS Online. Publishing is not part of the app and may require an account and credits.

## Export limitations
- Experimental, not an official Esri writer or tested equivalent to ArcPy. ArcGIS compatibility is not yet confirmed. Use ArcGIS Pro's Create Point Cloud Scene Layer Content for production work.
- A conservative cap of 1 million source points and 512 MiB source file size; extent must be no more than two degrees in each horizontal dimension. Larger files must be split externally. Memory use varies by browser.
- Includes XYZ, intensity, class code, and RGB where present (converted to 8-bit). Other attributes, including GPS time, return information, flags and extra bytes, are not carried into the SLPK. Coordinates are quantized to 1e-8 degrees XY and 0.005 m Z maximum encoding error relative to projected coordinates; projection and vertical datum accuracy are separate issues.
- Simple binary spatial hierarchy with coarse parent samples and all points in leaf nodes; not optimized like the ArcGIS Pro exporter. Elevation-based default renderer; no preservation of preview styling.
- The static app does not require any Python. `test_export.cjs` and `test_las.cjs` are optional Node.js tests.

## Tests performed
JavaScript syntax checks; LAS parser tests; generated a package using the 22,500-point synthetic LAS. Independent Python validation of the ZIP CRCs, MD5 path/offset index, LEPCC checksum and decoding, leaf coordinate precision, intensity, classification, and tree references passed. The sample has three nodes. No live browser, compressed LAZ decode, ArcGIS Pro validation, or ArcGIS Online publishing test was possible in the build environment.

## Implementation
- `index.html`, `style.css`, `app.js`: UI, ArcGIS rendering and projection.
- `worker.js`, `las.js`: LAS/LAZ parsing and WebAssembly decompression.
- `export-worker.js`, `slpk.js`: JavaScript encoding, node hierarchy, gzip resources, ZIP STORE archive and path hash table.
- `sample.las`: synthetic sample input.

References: [Esri I3S specification](https://github.com/Esri/i3s-spec), [point cloud profile](https://github.com/Esri/i3s-spec/blob/master/docs/2.0/pcsl_ReadMe.md), [LEPCC reference](https://github.com/Esri/lepcc), [laz-perf](https://github.com/hobuinc/laz-perf). The LEPCC implementation is based on Esri's Apache-2.0 reference algorithm (Copyright 2016 Esri; contributors Thomas Maurer and Lucian Plesea). See LICENSE-LEPCC.txt.
