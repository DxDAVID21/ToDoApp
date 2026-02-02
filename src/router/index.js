import {createRouter, createWebHistory} from 'vue-router';

import Home from '../views/Home.vue';
import Tasks from '@/views/Tasks.vue';

const routes = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/tasks',
      name: 'tasks',
      component: Tasks
    }
  ]
});

export default routes;