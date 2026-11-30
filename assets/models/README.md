# PEASLab scene models (GLB)

Standalone 3D models of the PEASLab scene elements, for use outside the web app (Unity, Unreal, WebXR, Quest, Blender).
They are exported from the same code the web app uses (`js/view/props-3d.js`, `characters-3d.js`, `robot-tools-3d.js`, `dirt-texture.js`), so they always match what learners see.

## Format

- **glTF binary (`.glb`)**: geometry, PBR materials, colours and textures embedded in one file.
- **Units:** metres, real-world scale (the web scene itself runs at roughly 2–3× real size).
- **Up:** +Y. **Floor:** y = 0. **Front:** +Z (glTF convention; Unity's importer converts to its own axes).
- Web-only soft contact shadows are not included; let the engine cast real shadows.
- Animation is not baked in. Movable parts are separate, named nodes (below) so they can be animated or rigged in the engine. The web app animates them procedurally in code.

## Files

| File | Real size | Named moving parts |
|---|---|---|
| `robot.glb` | 0.36 m wide | `wheel_left/right`, `side_brush_left/right`, `mop_pad`, `arm` → `arm_shoulder` → `arm_elbow` → `arm_wrist` → `gripper_finger_left/right`, `dock_pins`, `speaker` |
| `charging_dock.glb` | 0.17 m wide | `status_led` (emissive: green idle, amber charging in the web app) |
| `cat.glb` | 0.74 m nose to tail tip | `leg_front_left/right`, `leg_back_left/right`, `tail`, `head` |
| `person.glb` | 1.68 m tall | `hip_left/right`, `shoulder_left/right`, `head` |
| `crumpled_paper.glb`, `soda_can.glb` | 0.15 m | trash |
| `mug.glb`, `food_bowl.glb` | 0.10 m / 0.18 m | belongings |
| `dirt_decal_1–4.glb` | 0.3 m patch | flat transparent decal; place just above the floor |
| `spill_decal.glb` | 0.65 m puddle | flat transparent decal with wet ring and droplets |

All robot hardware is exported visible. In the app each part appears only when the learner installs that actuator.

## Using them

- **Unity:** add the free [glTFast](https://docs.unity3d.com/Packages/com.unity.cloud.gltfast@latest) package (Package Manager → Add by name: `com.unity.cloud.gltfast`), then drag the `.glb` files into `Assets/`. Use URP Lit (or the glTFast shader) for the transparent decals.
- **Unreal:** enable the built-in glTF Importer plugin, then import.
- **Blender:** File → Import → glTF 2.0. From there you can also save as FBX if a pipeline needs it.
- **WebXR / three.js:** load directly with `GLTFLoader`.

## Regenerating

After changing any model code:

1. `node server.js 8089`
2. Open `http://localhost:8089/scripts/export-models.html` and click **Download all**, then replace the files here.
3. Check them at `http://localhost:8089/scripts/preview-models.html`, which reloads every file and shows its real size.
