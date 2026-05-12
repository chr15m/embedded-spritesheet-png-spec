Spritesheets for 2d indie games are often distributed as plain PNG files. You download the PNG and integrate it into your game and then chop up the sprite sheet into separate sprites in your code. Sometimes spritesheets have animations spread across parts of the spritesheet. This document proposes a standard method to bundle the spritesheet metadata inside the PNG itself so you can just read it directly when you load the PNG.

There are existing JSON standards for describing spritesheet metadata like TexturePacker JSON, Aseprite JSON, TextureAtlas XML. We propose to store these text based formats *inside* a text chunk in the PNG.

The spec is simple. When you create a spritesheet, add the JSON into the PNG like this:

- In an `iTXt` PNG chunk;
- With a `keyword` like:
  - `Spritesheet.TexturePacker.JSON`
  - `Spritesheet.Aseprite.JSON`
  - `Spritesheet.TextureAtlas.XML`
  - or any other format in the same pattern.
- Gzip is optional and should follows the iTXt spec for that.

When loading spritesheets, you can just check the PNG metadata for this text chunk and load the data.

Note: there is also an existing PNG animation standard called APNG by Mozilla but it only supports one animation.

## Demo

[View the interactive demo](index.html) demonstrating a PNG with embedded TextureAtlas XML being parsed and animated in the browser.

References:

- <https://pixijs.com/guides/components/sprite-sheets>
- <https://www.nayuki.io/page/png-file-chunk-inspector>
 - <https://en.wikipedia.org/wiki/APNG>
