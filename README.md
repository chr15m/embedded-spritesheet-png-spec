Spritesheets for 2d indie games are often distributed as plain PNG files. You download the PNG and integrate it into your game and then chop up the sprite sheet into separate sprites in your code. Sometimes you get a separate JSON or XML file describing the layout and animations inside the spritesheet. We propose a standard method to bundle the spritesheet metadata inside the PNG itself so you can just read it directly when you load the PNG.

There are existing JSON standards for describing spritesheet metadata like TexturePacker JSON, Aseprite JSON, TextureAtlas XML. We propose a standard to store these text based formats *inside* a text chunk in the PNG.

The spec is simple. When you create a spritesheet, add the JSON/XML into the PNG like this:

- In an `iTXt` PNG chunk;
- With a `keyword` like:
  - `Spritesheet.TexturePacker.JSON`
  - `Spritesheet.Aseprite.JSON`
  - `Spritesheet.TextureAtlas.XML`
  - (or any other format in the same pattern).
- Gzip is optional and should follows the iTXt spec for that.

See [`bundle.js`](bundle.js) for a Node.js example of how to embed this metadata programmatically.

When loading a spritesheets, check the PNG metadata for these text chunks and load the data, instead of loading from a separate file.

## Demo

[View the interactive demo](https://mccormick.cx/games/embedded-spritesheet-png-spec) demonstrating a PNG with embedded TextureAtlas XML being parsed and animated in the browser.

## License

This specification and the accompanying code are released into the Public Domain under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).

References:

- <https://pixijs.com/guides/components/sprite-sheets>
- <https://www.nayuki.io/page/png-file-chunk-inspector>
 - <https://en.wikipedia.org/wiki/APNG>
