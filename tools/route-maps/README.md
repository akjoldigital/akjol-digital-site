# Route maps for the demo sites

Builds the terrain route maps used by the demos (`demo/assets/maps/`).
Not part of the website itself.

- `specs.json` – one entry per map: area (`bbox` west, south, east, north), lakes,
  and the day legs as `[lon, lat, snapRadiusMetres]` waypoints. Legs follow the
  easiest terrain between waypoints (valleys and passes) using real elevation data.
- `build.py` – downloads SRTM elevation tiles (AWS Terrain Tiles), draws the relief
  (`<id>-relief.jpg`), contour lines (`<id>-contours.svg`), lakes, rivers and the
  route, and measures distance, climb and highest point for every day.
- `export.py` – writes the geometry into `demo/assets/maps/<id>.js`.

Run (Python 3 with numpy, scipy, scikit-image, pillow):

    python3 build.py specs.json OUTDIR            # all maps
    python3 export.py ../../demo/assets/maps OUTDIR/../geo-all.json

A tour uses a map with `route: { map: "<id>" }` in its config. Day texts come from the
tour's `itinerary` (or `route.stages`); the numbers come from the map.
