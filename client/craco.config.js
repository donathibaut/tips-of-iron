module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      if (webpackConfig.mode === "production") {
        const minimizer = webpackConfig.optimization?.minimizer;
        if (Array.isArray(minimizer)) {
          minimizer.forEach((plugin) => {
            if (plugin.constructor.name === "TerserPlugin") {
              plugin.options.extractComments = false;
              const opts = plugin.options.minimizer?.options;
              if (opts) {
                delete opts.output;
                opts.compress = {
                  ...(opts.compress || {}),
                  pure_funcs: ["console.log"],
                };
                opts.format = {
                  ...(opts.format || {}),
                  comments: false,
                };
              }
            }
          });
        }
      }
      return webpackConfig;
    },
  },
};
