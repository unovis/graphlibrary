import { createRequire } from 'module'

import commonjs from 'rollup-plugin-commonjs'
import resolve from 'rollup-plugin-node-resolve'
import { terser } from 'rollup-plugin-terser'

// The package is `"type": "module"`, so this config is loaded as native ESM,
// where JSON cannot be imported with a plain `import`.
const pkg = createRequire(import.meta.url)('./package.json')

const externals = [
  ...Object.keys(pkg.dependencies || {}),
  ...Object.keys(pkg.peerDependencies || {})
]

const regexesOfPackages = externals // To prevent having node_modules in the build files
  .map(packageName => new RegExp(`^${packageName}(/.*)?`))

const plugins = [
  commonjs(),
  resolve({
    extensions: ['.js'],
    mainFields: ['jsnext:main', 'module', 'main', 'browser']
  })
]

export default [
  {
    input: 'lib/index.js',
    external: regexesOfPackages,
    output: {
      dir: 'dist',
      sourcemap: true,
      format: 'esm',
      preserveModules: true,
      preserveModulesRoot: './lib'
    },
    plugins
  },
  {
    input: 'lib/index.js',
    output: {
      file: 'dist/graphlib.js',
      sourcemap: true,
      format: 'umd',
      name: 'dagre',
      plugins: [terser()]
    },
    plugins
  }
]
