import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

//导入element相关
import AutoImport from 'unplugin-auto-import/vite'  // 自动导入 API 的插件
import Components from 'unplugin-vue-components/vite'  // 自动导入组件的插件
//element的包的引入
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'  // Element Plus 的解析器


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),  //使用vue3插件
    AutoImport({  //配置 自动导入
      resolvers: [ElementPlusResolver()], //使用element的解析器
    }),
    Components({  //配置 组件自动导入
      resolvers: [ElementPlusResolver()], //使用element的组件
    }),
  ],
})
