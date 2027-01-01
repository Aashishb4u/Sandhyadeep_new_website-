// Serves the static build in out/. PM2's own `serve` cannot serve folder URLs such as /en/.
module.exports = {
  apps: [
    {
      name: 'sandhyadeep',
      cwd: __dirname,
      script: 'node_modules/serve/build/main.js',
      args: 'out -l 7005',
    },
  ],
};
