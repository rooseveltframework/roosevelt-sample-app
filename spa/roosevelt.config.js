// roosevelt's configuration. see https://rooseveltframework.org/docs/latest/configuration for what can go in here

// a ref is a value that depends on another param, such as the location of the public folder
const { ref } = require('roosevelt/config')

module.exports = {
  makeBuildArtifacts: true,
  http: {
    enable: false
  },
  https: {
    enable: true,
    port: 29912,
    options: {
      cert: 'cert.pem',
      key: 'key.pem'
    }
  },
  favicon: 'images/favicon.ico',
  viewEngine: [
    'html: teddy'
  ],
  helmet: {
    contentSecurityPolicy: {
      directives: {
        'script-src': ["'self'", "'unsafe-inline'"], // which scripts can run: the app's own files and inline ones
        'form-action': null // where forms can lead: any site
      }
    }
  },
  css: {
    compiler: {
      enable: true,
      module: 'sass'
    }
  },
  js: {
    bundler: {
      enable: true,
      module: 'esbuild'
    },
    bundles: [
      {
        config: {
          entryPoints: [
            ref(params => `${params.js.sourcePath}/main.js`)
          ],
          bundle: true,
          outfile: ref(params => `${params.publicFolder}/js/main.js`),
          nodePaths: [
            ref(params => params.js.sourcePath),
            ref(params => `${params.buildFolder}/js`),
            ref(params => params.appDir),
            ref(params => params.controllersPath)
          ],
          define: ref(params => ({ 'process.env.NODE_ENV': JSON.stringify(params.mode === 'development' ? 'development' : 'production') }))
        }
      }
    ]
  },
  clientControllers: {
    enable: true,
    exposeAll: true,
    blocklist: [
      'server/*'
    ]
  },
  clientViews: {
    enable: true,
    exposeAll: true,
    blocklist: [
      'robots.txt'
    ],
    minify: true,
    minifyOptions: {
      caseSensitive: true,
      collapseWhitespace: true,
      removeAttributeQuotes: false
    }
  },
  clientModels: {
    enable: true,
    exposeAll: true,
    blocklist: [
      'server/*'
    ]
  },
  symlinks: [
    {
      source: ref(params => `${params.staticsRoot}/images`),
      dest: ref(params => `${params.publicFolder}/images`)
    }
  ]
}
