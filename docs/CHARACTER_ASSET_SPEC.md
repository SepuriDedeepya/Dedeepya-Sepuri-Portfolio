# 3D character: asset specification (future reference)

> Note: In v2.0.0, the unused experimental 3D viewer and guide services were removed from the active codebase to keep the production bundle lean. This specification is kept for future reference if a rigged GLB model is added later.

The one thing a 3D upgrade needs is **`public/models/female-character.glb`**. Until then, the site uses the lightweight nine-way gaze character (`public/hero/`).

## 1. How to get the model (choose one)

| Route | Likeness to you | Effort | Notes |
|---|---|---|---|
| A. Character artist or studio (Blender / Maya) builds a stylised or semi-realistic character from your photos | Best | Highest cost | Give them this document. Ask for the clips in section 4. |
| B. Scan-to-avatar tools (Character Creator 4 + Headshot, MetaHuman Creator, or a photogrammetry service) | Good | Medium | Export to FBX/GLB, clean up in Blender. Check each tool's licence for web use. |
| C. Avatar builder (for example Ready Player Me, VRoid Studio) | Only similar, not exact | Lowest | Set hair, skin, maroon blazer, cream trousers and white shoes by hand. Mixamo can add clips. |

Use only your own photos, or photos you have the right to use. Do not use a random character: the brief requires
her likeness, so reject a model that is not recognisably her.

## 2. Look
- Professional Indian woman, natural human proportions, long dark-brown hair with a centre parting.
- Maroon blazer (about #6e2d3c), white or cream top, cream trousers, white shoes, gold necklace, smartwatch, small bindi optional.
- Realistic or semi-realistic PBR materials (base colour, normal, roughness). No baked-in lighting or shadows.
- Natural standing pose in the bind pose: A-pose or T-pose, feet flat on y = 0, facing +Z.

## 3. Rig
- Humanoid skeleton. Mixamo naming (`mixamorigHead`, `mixamorigNeck`, ...) or Ready Player Me naming both work: the viewer finds the bones whose names end in `Head` and `Neck`.
- Separate controllable shoulders, upper arms, forearms, wrists, all five fingers on both hands, spine (3 bones), neck, head, hips, legs, feet.
- Face blend shapes: the 52 ARKit shapes if possible. At minimum `eyeBlinkLeft` and `eyeBlinkRight` (any name containing "blink" is used), plus `mouthSmile*` for smiling. Without blink shapes the character does not blink; nothing is faked.
- One skinned mesh per body part is fine. Skin weights: maximum 4 influences per vertex.

## 4. Animation clips (names matter)
All clips share the same skeleton, 30 fps, in place (no travel), starting and ending near the idle pose.
A clip is matched to a state when its name contains one of the words in brackets.

| State | Clip name should contain | Length | What it looks like | Loop |
|---|---|---|---|---|
| idle | `idle` (stand, breath) | 6 to 10 s | Breathing, weight shift, relaxed shoulders, tiny head movement, slow sway | loops |
| greeting | `greet` (wave, hello) | 2.5 to 3.5 s | Looks at the visitor, smiles, raises one hand, short calm wave with wrist and fingers, returns | once |
| explaining | `explain` (talk, gesture) | 4 to 6 s | Slight turn, open-palm gestures, small head movement, eye contact | once |
| presenting | `present` (project, showcase) | 3 to 4 s | Turn toward content, open hand presentation gesture, no pointing | once |
| thoughtful | `thought` (think, ponder) | 3 to 5 s | Head tilt, relaxed hand near the chin or at the waist, thoughtful look | once |
| welcome | `welcome` (contact, invite) | 3 to 4 s | Faces the visitor, gentle smile, friendly open-hand gesture | once |

Each one-shot returns to idle automatically with a 0.45 s crossfade. A missing clip means that state keeps idle.
(Optional: a `walk` clip. It is not used yet.)

## 5. Budgets
- Triangles: 30k to 50k total. Bones: up to about 70.
- Textures: 2048 x 2048 maximum for body and face, 1024 for hair and clothes. Compress to WebP/JPEG inside the GLB, or KTX2.
- File size: 6 MB or smaller after compression. The viewer supports Meshopt compression (`gltfpack -cc`). Draco is not wired in.
- Export: glTF Binary (.glb), Y-up, metres, apply transforms, include animations.

## 6. Check before sending it to the site
1. Open it at https://gltf-viewer.donmccurdy.com/ and play every clip. No clip should pop at its loop point.
2. Confirm the clip names contain the words in section 4.
3. Put it at `public/models/female-character.glb` and open the site. The browser console prints a warning if loading fails.
