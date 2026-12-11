import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

const constantRouterMap = [
  {
    path: '*',
    id: '404',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/errorPage/404'),
    hidden: true,
    meta: { title: '' },
    children: [],
  },
  {
    path: '/500',
    id: '500',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/errorPage/500'),
    hidden: true,
    meta: { title: '500' },
    children: [],
  },
  {
    path: '/sharepage',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/sharepage/index.vue'),
    name: 'sharepage',
    id: 'sharepage',
  },
  {
    path: '/dataanalysis',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/dataanalysis/index.vue'),
    name: 'dataanalysis',
    id: 'dataanalysis',
  },
  {
    path: '/dbpage',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/dbpage/index.vue'),
    name: 'dbpage',
    id: 'dbpage',
  },
  {
    path: '/morepage',
    component: () =>
        import(/* webpackChunkName:'page' */ '@/components/morepage/index.vue'),
    name: 'morepage',
    id: 'morepage',
  },
  {
    path: '/dbwidget',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/dbwidget/index.vue'),
    name: 'dbwidget',
    id: 'dbwidget',
  },
  {
    path: '/rbpage',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/rbpage/index.vue'),
    name: 'rbpage',
    id: 'rbpage',
  },
  {
    path: '/apppage',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/apppage/index.vue'),
    name: 'apppage',
    id: 'apppage',
  },
  {
    path: '/yibiaoban',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/yibiaoban/index.vue'),
    name: 'yibiaoban',
    id: 'yibiaoban',
  },
  {
    path: '/baogaoban',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/baogaoban/index.vue'),
    name: 'baogaoban',
    id: 'baogaoban',
  },
  {
    path: '/previewpage',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/previewPage/index.vue'),
    name: 'previewpage',
    id: 'previewpage',
  },
  {
    path: '/editchart',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/editchart/index.vue'),
    name: 'editchart',
    id: 'editchart',
  },
  {
    path: '/login',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/views/login/index.vue'),
  },
  {
    path: '/',
    component: () =>
      import(/* webpackChunkName:'page' */ '@/components/layout/AppLayout.vue'),
    children: [
      {
        path: '/',
        component: () =>
          import(/* webpackChunkName:'page' */ '@/views/dashboard/index.vue'),
      },
    ],
  },
]
const originalPush = Router.prototype.push
Router.prototype.push = function (location) {
  return originalPush.call(this, location).catch((err) => err)
}
const router = new Router({
  // mode: 'history', // require service support
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRouterMap,
})

export default router
