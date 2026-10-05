#!/usr/bin/env node
// Runs both Style Dictionary builds (light :root + dark theme) from
// tokens/style-dictionary.config.mjs. The CLI only takes one config, so
// this small runner exists to build the dark theme in the same step.
import StyleDictionary from 'style-dictionary';
import light, { dark } from '../tokens/style-dictionary.config.mjs';

for (const config of [light, dark]) {
  const sd = new StyleDictionary(config);
  await sd.buildAllPlatforms();
}
