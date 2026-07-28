# Tsuma asset sources and licenses

The MIT license covers Tsuma's application source. It does **not** grant rights
to third-party VRM or VRMA files placed under `public/assets/`.

## Project identity

The Tsuma logo at `docs/tsuma-logo.png` was created specifically for this fork
and may be distributed with the project.

Tsuma is based on [Persona by xikhar](https://github.com/xikhar/persona). The
original source remains credited and its MIT license is preserved in `LICENSE`.

## Bundled environment

The application includes the `dawn.exr` environment from `@pmndrs/assets`. That
asset collection is published under CC0 1.0 and sources its HDR environments
from Poly Haven.

## Local character media

VRM and VRMA files are intentionally ignored by Git. Local development has used
media from the following pages:

| Media | Creator / source | Distribution note |
| --- | --- | --- |
| Flow Ver.3 VRM model | [柾木門 (Kado)](https://masakikado.booth.pm/items/8118323) | Redistribution is prohibited. Download it yourself and keep it local. Follow the creator's credit and usage terms. |
| VRoid Project animation pack | [VRoid Project](https://booth.pm/ja/items/5512385) | Do not redistribute extractable animation data. Check the page for the required commercial-use credit. |
| Head-shake motion | [BOOTH item 6186161](https://booth.pm/en/items/6186161) | Check the current creator terms before packaging or redistributing it. |
| Dance 25 | [kaanyan](https://booth.pm/ja/items/8121996) | Keep the source file local unless the current terms explicitly permit redistribution. |
| Dance 28 | [kaanyan](https://booth.pm/ja/items/8122466) | Keep the source file local unless the current terms explicitly permit redistribution. |
| HACK motion | [八ツ橋まろん / Maron Yatsuhashi](https://booth.pm/ja/items/8240870) | App integration is allowed under the supplied terms, but unauthorized redistribution or resale is prohibited. |
| Reading Loop / Seated Idle | [ethereal-shop](https://booth.pm/en/items/8232106) | The listed terms prohibit redistribution and AI-related use. Do not include or use it in a public Tsuma build without explicit permission from the creator. |

The links above are provenance records, not a substitute for reading the
creator's current license. BOOTH listings and terms can change.

## Publishing rules

Before committing any character media or creating a distributable build:

1. Confirm the exact asset license permits redistribution in this application.
2. Record its license and public source in `public/assets/manifest.json`.
3. Add any required creator credit to this file and the distributed app.
4. Set `distributionAllowed` to `true` only after every asset is cleared.
5. Run `npm run assets:release`.

Never:

- publish a local model or motion merely because it was free to download;
- assume Tsuma's MIT license covers third-party character media;
- remove the VRM/VRMA ignore rules without checking every included file; or
- attach restricted media to a GitHub release.

The automated release gate checks the manifest, but the distributor remains
responsible for complying with each creator's terms.
