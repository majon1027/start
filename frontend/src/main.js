import { createApp } from 'vue'
import './style.css'
import App from './App.vue'


//引入element的样式
import 'element-plus/dist/index.css'
// 导入路由配置，使app.vue中的路由语句生效
import router from './router'



//使用路由
const app = createApp(App)
app.use(router)
app.mount('#app')