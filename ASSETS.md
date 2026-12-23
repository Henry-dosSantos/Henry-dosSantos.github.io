# Asset checklist

Figures the site has, and the ones that would improve it. Nothing on the site shows a placeholder today: to add a figure marked "Wanted", put the file at the path shown and add a `<Figure>` line to the project's `.mdx` file.

- Formats: `.jpg`, `.png`, or `.webp`. Export iPhone HEIC photos as JPG first.
- Size: upload the original. Aim for at least 1600 px on the long side. The build resizes and compresses.
- Before uploading a photo, check the frame for anything that should not be public: other lab hardware, whiteboards, screens, badges.

All paths are relative to `src/assets/projects/`.

## Cold plate testbed

| File | What it should show |
| --- | --- |
| `cold-plate-testbed/cover.jpg` | Delivered. The testbed on a bench. Shown on the home page. |
| `cold-plate-testbed/body-straight.png` | Delivered. CAD render of the straight-channel body, channel side. |
| `cold-plate-testbed/body-serpentine.png` | Delivered. CAD render of the serpentine body, channel side. |
| `cold-plate-testbed/body-high-density.png` | Delivered. CAD render of the high-density multi-channel body, channel side. |
| `cold-plate-testbed/body-pin-fin.png` | Delivered. CAD render of the pin-fin body, channel side. |
| `cold-plate-testbed/channel-body-outside.png` | Delivered. CAD render of a channel body from the outside. |
| `cold-plate-testbed/testbed-overview.jpg` | Delivered. The testbed on the bench: laptop, power supply, DAQ, pump and reservoir, cold plate, radiator. |
| `cold-plate-testbed/copper-base.jpg` | Delivered. Underside of the cold plate, the copper base plate. |
| `cold-plate-testbed/printed-serpentine-body.jpg` | Delivered. Printed serpentine channel body, channel side, with the gasket bead. |
| `cold-plate-testbed/heater-stack.jpg` | Delivered. Cold plate on the heater block. |
| `cold-plate-testbed/daq.jpg` | Delivered. Thermocouple amplifier boards wired to the Arduino Mega. |
| `cold-plate-testbed/loop-diagram.png` | Wanted. Loop diagram with component order and the location of each thermocouple, the flow sensor, and the pressure taps. |
| `cold-plate-testbed/cold-plate-assembly.jpg` | Delivered. Assembled cold plate with the push-to-connect fittings. |
| `cold-plate-testbed/cfd-temperature.png` | Wanted. Temperature contours from the Fluent half-symmetry CHT model at 100 W, and a mesh image. |

The thermal resistance and energy balance charts are drawn by `src/components/PowerChart.astro` from the measured data table.

Raw logs, analysis scripts, CAD, firmware, and CFD files go in the `cold-plate-testbed` repository, not here. That repository's README lists where each belongs.

## ITherm 2027

Nothing before the Jan 4, 2027 submission and team approval. After that:

| File | What it should show |
| --- | --- |
| `itherm-2027/cover.png` | Delivered (approved by the team for publication on Nov 23, 2026). Home page image: CAD render of the pin-fin base. |
| `itherm-2027/render-pin-fin.png`, `render-straight-fin.png` | Delivered (approved by the team for publication on Nov 23, 2026). CAD renders of the two fin layouts. |
| `itherm-2027/layout-pin-fin.jpg`, `layout-straight-fin.png` | Delivered (approved by the team for publication on Nov 23, 2026). Top-view layout drawings. |
| `itherm-2027/cfd-results.png` | Held until after Jan 4, 2027 and team approval. CFD temperature and pressure fields against the competition limits. |
| `itherm-2027/prototype.jpg` | Held until after Jan 4, 2027 and team approval. Machined prototype. |
| `itherm-2027/test-data.png` | Held until after Jan 4, 2027 and team approval. Measured temperature and pressure drop. |

When these go up, add a results section to `src/content/projects/itherm-2027.mdx` and delete the "Publication hold" callout.

## Cold plate optimizer

| File | What it should show |
| --- | --- |
| `cold-plate-optimizer/cover.png` | Home page image. |
| `cold-plate-optimizer/ui.png` | Screenshot of the application. |
| `cold-plate-optimizer/geometries.png` | Example generated geometries. |
| `cold-plate-optimizer/pareto.png` | Example Pareto front with the three selected designs marked. |

Only use output the tool has actually produced.

## 3D-printed hardware

| File | What it should show |
| --- | --- |
| `printed-hardware/cover.jpg` | Delivered. CAD render of the rack layer. Shown on the home page. |
| `printed-hardware/wrench-kit-assembled.jpg`, `wrench-kit-open.jpg`, `wrench-kit-parts.jpg` | Delivered. Photos of the printed wrench kit (small originals, shown at most about 17rem wide). |
| `printed-hardware/wrench-kit-render.jpg` | Delivered. CAD render of an open wrench kit. |
| `printed-hardware/rack-connectors.jpg`, `rack-mesh-detail.jpg` | Delivered. CAD renders of the 7 connector designs, and a connector on a rail. |
| `printed-hardware/rack.jpg` | Wanted. The second rack layer installed at Cherith Farms, connectors visible. |
| `printed-hardware/rack-beam-analysis.png` | Scan or clean copy of the hand beam analysis. |
| `printed-hardware/mouthpiece-visualizers.jpg` | Delivered. CAD render of the visualizers in four sizes. |
| `printed-hardware/hair-dryer-mount.jpg` | Delivered. Printed hair dryer mount. |
| `printed-hardware/detergent-container.jpg` | Delivered. CAD render of a detergent container with lid and scoop. |

## ME 1670 projects

| File | What it should show |
| --- | --- |
| `tree-drone/*` | Delivered. Renders, exploded view, and body drawing from the final team report. |
| `tank-model/*` | Delivered. CAD views, sketches, and assembly drawing from the final report. |
| `tank-model/print.jpg` | Wanted. Photo of the SLS nylon print. |

## CubeSat

| File | What it should show |
| --- | --- |
| `cubesat-thermal/frame.jpg` | Wanted. The printed frame prototype or a render of the 3U frame, if the club agrees. |

## Site-wide

| File | Notes |
| --- | --- |
| `public/Henry-dos-Santos-Resume.pdf` | One page, no phone number. Then set `resume: true` in `src/site.config.mjs`. |
