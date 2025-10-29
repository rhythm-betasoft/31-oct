import { createRouter, createWebHistory } from "vue-router";
import Register from "../views/Register.vue";
import Profile from '../views/Profile.vue'
import EntireData from '../views/EntireData.vue'
import { authStore } from "../store/authStore";
const routes = [
  {
    name: "Register",
    path: "/",
    component: Register,
  },
  {
    name: "Profile",
    path: "/Profile",
    component: Profile,
    meta: { requiresAuth: true },
  },
  {
    name: "EntireData",
    path: "/EntireData",
    component: EntireData,
    meta: { requiresAuth: true },
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const store = authStore();

  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!store.isLoggedIn()) {
      alert("You must be logged in to access this page.");
      next({ name: 'Register' });
    } else {
      next();
    }
  } else {
    next();
  }
});


export default router;
