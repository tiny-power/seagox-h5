import Vue from 'vue'
import App from '@/App.vue'
import router from '@/router'
import store from '@/store'
import '@/axios'

import 'lib-flexible'

import '@/css/main.css'
import '@/css/iconfont.css'

import * as utils from '@/utils/utils'
Vue.prototype.utils = utils

import dayjs from 'dayjs'
Vue.prototype.dayjs = dayjs

new Vue({
    router,
    store,
    render: h => h(App)
}).$mount('#app')
