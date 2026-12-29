module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      if (webpackConfig.mode === "production") {
        const minimizer = webpackConfig.optimization?.minimizer;
        if (Array.isArray(minimizer)) {
          minimizer.forEach((plugin) => {
            if (plugin.constructor.name === "TerserPlugin") {
              plugin.options.extractComments = false;
              plugin.options.minimizer = {
                ...plugin.options.minimizer,
                options: {
                  ...(plugin.options.minimizer?.options || {}),
                  compress: {
                    ...(plugin.options.minimizer?.options?.compress || {}),
                    pure_funcs: ["console.log"],
                  },
                  format: {
                    ...(plugin.options.minimizer?.options?.format || {}),
                    comments: false,
                  },
                },
              };
            }
          });
        }
      }
      return webpackConfig;
    },
  },
};
