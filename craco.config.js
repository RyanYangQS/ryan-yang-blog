module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // 添加对markdown文件的支持
      webpackConfig.module.rules.push({
        test: /\.md$/,
        use: 'raw-loader',
        type: 'javascript/auto'
      });

      // @supabase/realtime-js 内部用动态表达式 require，
      // 只是 webpack 的 "Critical dependency" 提示，不影响运行，这里静默掉以免干扰启动日志
      webpackConfig.ignoreWarnings = [
        ...(webpackConfig.ignoreWarnings || []),
        /Critical dependency: the request of a dependency is an expression/,
      ];

      return webpackConfig;
    }
  }
};
