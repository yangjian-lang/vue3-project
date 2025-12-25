// vite.config.ts
import { defineConfig, loadEnv } from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/vite/dist/node/index.js";
import vue from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import VueSetupExtend from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/vite-plugin-vue-setup-extend/dist/index.mjs";
import AutoImport from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/unplugin-auto-import/dist/vite.js";
import Components from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/unplugin-vue-components/dist/vite.mjs";
import { ElementPlusResolver } from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/unplugin-vue-components/dist/resolvers.mjs";
import { createSvgIconsPlugin } from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/vite-plugin-svg-icons/dist/index.mjs";
import { viteMockServe } from "file:///F:/vue3%E9%A1%B9%E7%9B%AE/vue3_admin_template/project/node_modules/vite-plugin-mock/dist/index.js";
import path from "path";
var vite_config_default = defineConfig(
  ({ command, mode }) => {
    const env = loadEnv(mode, process.cwd());
    return {
      plugins: [
        VueSetupExtend(),
        vue(),
        AutoImport({
          resolvers: [ElementPlusResolver()]
        }),
        Components({
          resolvers: [ElementPlusResolver()]
        }),
        createSvgIconsPlugin({
          // 指定要缓存的图标文件夹
          iconDirs: [path.resolve(process.cwd(), "src/assets/icons")],
          // 指定symbolId格式
          symbolId: "icon-[dir]-[name]"
        }),
        viteMockServe({
          // 保证开发阶段可以使用mock接口
          localEnabled: command === "serve"
        })
      ],
      resolve: {
        alias: {
          "@": path.resolve("./src"),
          // 相对路径别名配置，使用 @ 代替 src
          "public": path.resolve("./public"),
          "components": path.resolve("./src/components")
        }
      },
      // scss全局变量配置
      css: {
        preprocessorOptions: {
          scss: {
            javascriptEnabled: true,
            additionalData: '@import "./src/styles/variable.scss";'
          }
        }
      },
      // 代理跨越
      server: {
        host: "0.0.0.0",
        proxy: {
          [env.VITE_APP_BASE_API]: {
            // 获取数据的服务器地址设置
            target: env.VITE_SERVE,
            // 需要代理跨越
            changeOrigin: true,
            // 路径重写
            rewrite: (path2) => path2.replace(/^\/api/, "")
          }
        }
      }
    };
  }
);
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJGOlxcXFx2dWUzXHU5ODc5XHU3NkVFXFxcXHZ1ZTNfYWRtaW5fdGVtcGxhdGVcXFxccHJvamVjdFwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRjpcXFxcdnVlM1x1OTg3OVx1NzZFRVxcXFx2dWUzX2FkbWluX3RlbXBsYXRlXFxcXHByb2plY3RcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Y6L3Z1ZTMlRTklQTElQjklRTclOUIlQUUvdnVlM19hZG1pbl90ZW1wbGF0ZS9wcm9qZWN0L3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnLCBsb2FkRW52IH0gZnJvbSBcInZpdGVcIlxuaW1wb3J0IHZ1ZSBmcm9tIFwiQHZpdGVqcy9wbHVnaW4tdnVlXCJcbmltcG9ydCBWdWVTZXR1cEV4dGVuZCBmcm9tICd2aXRlLXBsdWdpbi12dWUtc2V0dXAtZXh0ZW5kJ1xuLy8gXHU2MzA5XHU5NzAwXHU1RjE1XHU1MTY1XG5pbXBvcnQgQXV0b0ltcG9ydCBmcm9tICd1bnBsdWdpbi1hdXRvLWltcG9ydC92aXRlJ1xuaW1wb3J0IENvbXBvbmVudHMgZnJvbSAndW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvdml0ZSdcbmltcG9ydCB7IEVsZW1lbnRQbHVzUmVzb2x2ZXIgfSBmcm9tICd1bnBsdWdpbi12dWUtY29tcG9uZW50cy9yZXNvbHZlcnMnXG5cbmltcG9ydCB7IGNyZWF0ZVN2Z0ljb25zUGx1Z2luIH0gZnJvbSAndml0ZS1wbHVnaW4tc3ZnLWljb25zJ1xuaW1wb3J0IHsgdml0ZU1vY2tTZXJ2ZSB9IGZyb20gJ3ZpdGUtcGx1Z2luLW1vY2snXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJ1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IGNvbW1hbmQsIG1vZGUgfSkgPT4ge1xuICAvLyBcdTgzQjdcdTUzRDZcdTU0MDRcdTc5Q0RcdTczQUZcdTU4ODNcdTRFMEJcdTVCRjlcdTVFOTRcdTc2ODRcdTUzRDhcdTkxQ0ZcbiAgY29uc3QgZW52ID0gbG9hZEVudihtb2RlLCBwcm9jZXNzLmN3ZCgpKTtcbiAgcmV0dXJuIHtcbiAgICBwbHVnaW5zOiBbXG4gICAgICBWdWVTZXR1cEV4dGVuZCgpLFxuICAgICAgdnVlKCksXG4gICAgICBBdXRvSW1wb3J0KHtcbiAgICAgICAgcmVzb2x2ZXJzOiBbRWxlbWVudFBsdXNSZXNvbHZlcigpXSxcbiAgICAgIH0pLFxuICAgICAgQ29tcG9uZW50cyh7XG4gICAgICAgIHJlc29sdmVyczogW0VsZW1lbnRQbHVzUmVzb2x2ZXIoKV0sXG4gICAgICB9KSxcbiAgICAgIGNyZWF0ZVN2Z0ljb25zUGx1Z2luKHtcbiAgICAgICAgLy8gXHU2MzA3XHU1QjlBXHU4OTgxXHU3RjEzXHU1QjU4XHU3Njg0XHU1NkZFXHU2ODA3XHU2NTg3XHU0RUY2XHU1OTM5XG4gICAgICAgIGljb25EaXJzOiBbcGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksICdzcmMvYXNzZXRzL2ljb25zJyldLFxuICAgICAgICAvLyBcdTYzMDdcdTVCOUFzeW1ib2xJZFx1NjgzQ1x1NUYwRlxuICAgICAgICBzeW1ib2xJZDogJ2ljb24tW2Rpcl0tW25hbWVdJyxcbiAgICAgIH0pLFxuICAgICAgdml0ZU1vY2tTZXJ2ZSh7XG4gICAgICAgIC8vIFx1NEZERFx1OEJDMVx1NUYwMFx1NTNEMVx1OTYzNlx1NkJCNVx1NTNFRlx1NEVFNVx1NEY3Rlx1NzUyOG1vY2tcdTYzQTVcdTUzRTNcbiAgICAgICAgbG9jYWxFbmFibGVkOiBjb21tYW5kID09PSAnc2VydmUnLFxuICAgICAgfSlcbiAgICBdLFxuICAgIHJlc29sdmU6IHtcbiAgICAgIGFsaWFzOiB7XG4gICAgICAgIFwiQFwiOiBwYXRoLnJlc29sdmUoXCIuL3NyY1wiKSwgLy8gXHU3NkY4XHU1QkY5XHU4REVGXHU1Rjg0XHU1MjJCXHU1NDBEXHU5MTREXHU3RjZFXHVGRjBDXHU0RjdGXHU3NTI4IEAgXHU0RUUzXHU2NkZGIHNyY1xuICAgICAgICBcInB1YmxpY1wiOiBwYXRoLnJlc29sdmUoJy4vcHVibGljJyksXG4gICAgICAgIFwiY29tcG9uZW50c1wiOiBwYXRoLnJlc29sdmUoJy4vc3JjL2NvbXBvbmVudHMnKVxuICAgICAgfVxuICAgIH0sXG4gICAgLy8gc2Nzc1x1NTE2OFx1NUM0MFx1NTNEOFx1OTFDRlx1OTE0RFx1N0Y2RVxuICAgIGNzczoge1xuICAgICAgcHJlcHJvY2Vzc29yT3B0aW9uczoge1xuICAgICAgICBzY3NzOiB7XG4gICAgICAgICAgamF2YXNjcmlwdEVuYWJsZWQ6IHRydWUsXG4gICAgICAgICAgYWRkaXRpb25hbERhdGE6ICdAaW1wb3J0IFwiLi9zcmMvc3R5bGVzL3ZhcmlhYmxlLnNjc3NcIjsnLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICAgIC8vIFx1NEVFM1x1NzQwNlx1OERFOFx1OEQ4QVxuICAgIHNlcnZlcjoge1xuICAgICAgaG9zdDogJzAuMC4wLjAnLFxuICAgICAgcHJveHk6IHtcbiAgICAgICAgW2Vudi5WSVRFX0FQUF9CQVNFX0FQSV06IHtcbiAgICAgICAgICAvLyBcdTgzQjdcdTUzRDZcdTY1NzBcdTYzNkVcdTc2ODRcdTY3MERcdTUyQTFcdTU2NjhcdTU3MzBcdTU3NDBcdThCQkVcdTdGNkVcbiAgICAgICAgICB0YXJnZXQ6IGVudi5WSVRFX1NFUlZFLFxuICAgICAgICAgIC8vIFx1OTcwMFx1ODk4MVx1NEVFM1x1NzQwNlx1OERFOFx1OEQ4QVxuICAgICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgICAgICAvLyBcdThERUZcdTVGODRcdTkxQ0RcdTUxOTlcbiAgICAgICAgICByZXdyaXRlOiAocGF0aCkgPT4gcGF0aC5yZXBsYWNlKC9eXFwvYXBpLywgJycpLFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4pIl0sCiAgIm1hcHBpbmdzIjogIjtBQUF5VCxTQUFTLGNBQWMsZUFBZTtBQUMvVixPQUFPLFNBQVM7QUFDaEIsT0FBTyxvQkFBb0I7QUFFM0IsT0FBTyxnQkFBZ0I7QUFDdkIsT0FBTyxnQkFBZ0I7QUFDdkIsU0FBUywyQkFBMkI7QUFFcEMsU0FBUyw0QkFBNEI7QUFDckMsU0FBUyxxQkFBcUI7QUFDOUIsT0FBTyxVQUFVO0FBR2pCLElBQU8sc0JBQVE7QUFBQSxFQUFhLENBQUMsRUFBRSxTQUFTLEtBQUssTUFBTTtBQUVqRCxVQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQ3ZDLFdBQU87QUFBQSxNQUNMLFNBQVM7QUFBQSxRQUNQLGVBQWU7QUFBQSxRQUNmLElBQUk7QUFBQSxRQUNKLFdBQVc7QUFBQSxVQUNULFdBQVcsQ0FBQyxvQkFBb0IsQ0FBQztBQUFBLFFBQ25DLENBQUM7QUFBQSxRQUNELFdBQVc7QUFBQSxVQUNULFdBQVcsQ0FBQyxvQkFBb0IsQ0FBQztBQUFBLFFBQ25DLENBQUM7QUFBQSxRQUNELHFCQUFxQjtBQUFBO0FBQUEsVUFFbkIsVUFBVSxDQUFDLEtBQUssUUFBUSxRQUFRLElBQUksR0FBRyxrQkFBa0IsQ0FBQztBQUFBO0FBQUEsVUFFMUQsVUFBVTtBQUFBLFFBQ1osQ0FBQztBQUFBLFFBQ0QsY0FBYztBQUFBO0FBQUEsVUFFWixjQUFjLFlBQVk7QUFBQSxRQUM1QixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsU0FBUztBQUFBLFFBQ1AsT0FBTztBQUFBLFVBQ0wsS0FBSyxLQUFLLFFBQVEsT0FBTztBQUFBO0FBQUEsVUFDekIsVUFBVSxLQUFLLFFBQVEsVUFBVTtBQUFBLFVBQ2pDLGNBQWMsS0FBSyxRQUFRLGtCQUFrQjtBQUFBLFFBQy9DO0FBQUEsTUFDRjtBQUFBO0FBQUEsTUFFQSxLQUFLO0FBQUEsUUFDSCxxQkFBcUI7QUFBQSxVQUNuQixNQUFNO0FBQUEsWUFDSixtQkFBbUI7QUFBQSxZQUNuQixnQkFBZ0I7QUFBQSxVQUNsQjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUE7QUFBQSxNQUVBLFFBQVE7QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE9BQU87QUFBQSxVQUNMLENBQUMsSUFBSSxpQkFBaUIsR0FBRztBQUFBO0FBQUEsWUFFdkIsUUFBUSxJQUFJO0FBQUE7QUFBQSxZQUVaLGNBQWM7QUFBQTtBQUFBLFlBRWQsU0FBUyxDQUFDQSxVQUFTQSxNQUFLLFFBQVEsVUFBVSxFQUFFO0FBQUEsVUFDOUM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQ0E7IiwKICAibmFtZXMiOiBbInBhdGgiXQp9Cg==
