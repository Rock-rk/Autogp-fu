import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

import removeConsole from 'vite-plugin-remove-console';

export default defineConfig(({ command }) => {
  const isBuild = command === 'build';

  return {
    plugins: [
      react(),
      // 仅在打包构建时移除 console.log，保留 error / warn 方便排查问题
      isBuild
        ? removeConsole({
            includes: ['log'],
          })
        : null,
    ].filter(Boolean),
    server: {
      hmr: {
        // 恢复默认的错误遮罩，这样编译 / 运行时报错会正常在浏览器中显示
        overlay: true,
      },
      proxy: {
        '/api': {
          target: 'http://localhost:39600/',
          changeOrigin: true,
          rewrite: (pathStr) => pathStr.replace(/^\/api/, ''),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    base: '/',
    build: {
      // build目录名称，默认为"dist"
      outDir: 'dist',
      // 静态资源存放目录名称，默认为"assets"
      assetsDir: 'static',
      // 适当提高告警阈值，避免中大型业务包频繁噪音告警
      chunkSizeWarningLimit: 800,

    },
  };
});


