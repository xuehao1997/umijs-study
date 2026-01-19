import { defineConfig } from '@umijs/max';

export default defineConfig({
  plugins: ['./plugins/print-bundle-info.js'],
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '@umijs/max',
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '权限演示',
      path: '/access',
      component: './Access',
    },
    {
      name: ' CRUD 示例',
      path: '/table',
      component: './Table',
    },
    {
      name: ' TS 示例',
      path: '/ts',
      component: './ts-page',
    },
    {
      name: '手撕代码',
      path: '/code',
      routes: [
        {
          name: '瀑布流',
          path: '/code/waterfall',
          component: './Code/Waterfall',
        },
        {
          name: 'rAF演示',
          path: '/code/raf-demo',
          component: './Code/RAFDemo',
        },
        {
          name: 'Dify演示',
          path: '/code/dify',
          component: './Code/Dify',
        },
        {
          name: '跨组件数据传递',
          path: '/code/context-demo',
          component: './Code/ContextDemo',
        },
        {
          name: '虚拟列表',
          path: '/code/virtual-list',
          component: './Code/VirtualList',
        },
        {
          name: 'Redux使用',
          path: '/code/redux-demo',
          component: './Code/ReduxDemo',
        },
      ],
    },
  ],
  npmClient: 'pnpm',
});
