# Texture licences

## Photographed surfaces (`photo/`, added 16 October 2026)

Every picture in `photo/` is made from a material on **ambientCG** (https://ambientcg.com) by Lennart Demes and contributors,
released under **CC0 1.0 (public domain dedication)**: free to use, change and sell, with no attribution required. Credit is given
here anyway. The 1K-JPG downloads were fetched through the jgengine asset mirror
(https://github.com/Noisemaker111/jgengine/releases/tag/packs), which re-hosts ambientCG's own zips unchanged.

The colour photo was turned grey, darkened by its ambient-occlusion map where one ships, evened to a pale brightness (so the game's
own colour for a wall or floor still decides its colour) and saved at 512 pixels (phones, headsets) and 1024 pixels (`-1k`, computers).

| game surface | ambientCG material |
|---|---|
| brick | Bricks017 |
| stone | Bricks008 |
| wood | WoodFloor007 |
| siding | Planks010 |
| plaster | Plaster003 |
| concrete | Concrete006 |
| marble | Marble001 |
| metal | Metal009 |
| metalroof | MetalPlates004 |
| shingle | RoofingTiles001 |
| tile (roof) | RoofingTiles006 |
| slate | RoofingTiles003 |
| floortile | Tiles009 |
| bark | Bark004 |
| asphalt | Asphalt004 |
| grass | Grass004 |
| earth | Ground004 |
| sand | Ground025 |
| snow | Snow004 |
| paving | PavingStones006 |

No brand names or trademarks appear in any of these pictures.

## Window reflection (`env/city.jpg`, added 16 October 2026)

A street panorama from **Poly Haven** (https://polyhaven.com/hdris), released under **CC0 1.0 (public domain dedication)**,
taken from the `hdri/city.exr` file of the npm package `@pmndrs/assets` 1.7.0 (CC0), which ships Poly Haven panoramas resized to
512 x 256. It was tone-mapped to an ordinary picture and is used only as the reflection seen in windows and glass walls.

## Leaf sprays (`photo/leaves.png`, added 16 October 2026)

Drawn for the game (leaf shapes, veins and twigs placed by a script), with the mottling inside each leaf taken from the ambientCG
material Grass004 (CC0, above). Stored grey with see-through gaps, so the season's colour still decides the tree's colour.

## The Labyrinth (`maze/`, added 22 October 2026)

Also from **ambientCG** (CC0 1.0), through the same mirror: colour at 1024 pixels (`-1k`, computers) and 512 pixels (phones,
headsets), and the GL normal map at 512 pixels (`-n`, computers only).

| Labyrinth surface | ambientCG material |
|---|---|
| wall (the stone maze) | Rock022 |
| hedge (the living hedges) | Moss001 |
| floor (the stone maze's paths) | Ground037 |
| lawn (the hedge maze's paths) | Grass004 |
| plaza (the Heart and the Deep) | PavingStones020 |

## World Bundle surfaces (`bundles/`, added 24 October 2026)

Also from **ambientCG** (CC0 1.0), the same mirror. Kept in full colour (the game tints them only lightly), with a normal map
(`_n`, 512 pixels, used on computers only) for real relief. 512 pixels for phones and headsets, 1024 (`-1k`) for computers.

| file | ambientCG material | | file | ambientCG material |
|---|---|---|---|---|
| cave | Rock013 | | brass | Metal009 |
| strata | Rock022 | | iron | Metal024 |
| ashlar | Bricks008 | | velvet | Fabric002 |
| limestone | Bricks024 | | quilt | Fabric007 |
| slate | RoofingTiles002 | | damask | Fabric009 |
| terracotta | RoofingTiles006 | | cotto | Tiles027 |
| stucco | PaintedPlaster006 | | darktile | Tiles017 |
| planks | Planks012 | | checker | Tiles014 |
| oak | WoodFloor009 | | marble | Marble001 |
| deck | Planks006 | | moss | Moss001 |

## Surface relief and shine (`pbr/`, added 4 November 2026)

`<kind>-nr.jpg` (512 px) and `<kind>-nr-1k.jpg` (1024 px) hold the relief (normal map, red and green) and the shine (roughness, blue)
of the same **ambientCG** materials listed above (CC0 1.0, public domain), fetched through the same mirror. Only built surfaces
have one: brick, stone, wood, siding, metalroof, shingle, tile, slate, bark, paving.

## Texture hunt grain packs (`hunt/`, added 27 November 2026)

`ground.jpg` / `ground-1k.jpg` and `built.jpg` / `built-1k.jpg` hold, one per colour channel, grey grain pictures that the
game lays over plain and hand-painted surfaces (tools/texture-hunt). Each channel was evened to a mid-grey with its broad
shading taken out, so the surface keeps its own colour.

| pack | red | green | blue |
|---|---|---|---|
| ground | grass: ambientCG Grass004 | sand: ambientCG Ground025 | earth: ambientCG Ground004 |
| built | rock: ambientCG Rock022 | wood grain: drawn for the game (stretched noise and growth rings, no photo) | plaster: ambientCG Plaster003 |

ambientCG materials are CC0 1.0 (public domain), taken from the copies already in `photo/` and `bundles/` above.
