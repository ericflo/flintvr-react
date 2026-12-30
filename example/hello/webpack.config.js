module.exports = {
  context: __dirname,
  // The shared renderer lives outside this example's node_modules tree.
  resolve: { root: __dirname + '/node_modules' },
  resolveLoader: { root: __dirname + '/node_modules' },
  entry: './hello.js',
  output: {
    path: __dirname + '/build',
    filename: 'hello.js'
  },
  module: {
    loaders: [
      {
        test: /\.jsx?$/,
        exclude: /(node_modules|bower_components)/,
        loader: 'babel',
        query: {
            presets: ['es2015', 'react', 'stage-2']
        }
      },
      {
        test: /\.(vert|frag)$/,
        loader: 'raw'
      }
    ]
  }
};