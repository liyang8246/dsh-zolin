import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: {
    'uv-run': 'src/uv-run/index.ts',
    'tinyfish': 'src/tinyfish/index.ts',
    'tool-mask': 'src/tool-mask/index.ts',
  },
  outDir: 'lib',
  format: 'esm',
  platform: 'node',
  target: 'node22',
  fixedExtension: false,
  clean: true,
  dts: false,
  sourcemap: false,
  deps: {
    alwaysBundle: [/.*/],
  },
})
