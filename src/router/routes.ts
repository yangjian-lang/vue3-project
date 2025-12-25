// 常量路由
export const constantRoute = [
  {
    // 登录
    path: "/login",
    component: () => import("@/pages/login/index.vue"),
    name: "login",
    meta: {
      title: "登录", // 菜单标题
      hidden: true, // 在菜单当中是否需要隐藏
      icon: "Promotion", // 菜单左侧图标
    },
  },
  // 首页
  {
    // 登录后数据的展示
    path: "/",
    component: () => import("@/layout/index.vue"),
    name: "layout",
    hidden: false,
    redirect: "/home",
    meta: {
      title: "",
      hidden: false,
      icon: "HomeFilled",
    },
    children: [
      {
        path: "/home",
        component: () => import("@/pages/home/index.vue"),
        meta: {
          title: "首页",
          hidden: false,
          icon: "HomeFilled",
        },
      },
    ],
  },
  // 数据大屏
  {
    path: "/screen",
    component: () => import("@/pages/screen/index.vue"),
    name: "Screen",
    meta: {
      title: "数据大屏",
      hidden: false,
      icon: "Platform",
    },
  },
  {
    path: "/404",
    component: () => import("@/pages/404/index.vue"),
    name: "404",
    meta: {
      title: "404", // 菜单标题
      hidden: true,
      icon: "WarnTriangleFilled",
    },
  },
]

// 异步路由
export const asnycRoute = [
  // 权限
  {
    path: "/acl",
    name: "Acl",
    component: () => import("@/layout/index.vue"),
    redirect: "/acl/user",
    meta: {
      title: "权限管理",
      hidden: false,
      icon: "Lock",
    },
    children: [
      {
        path: "/acl/user",
        name: "User",
        component: () => import("@/pages/acl/user/index.vue"),
        meta: {
          title: "用户管理",
          hidden: false,
          icon: "User",
        },
      },
      {
        path: "/acl/role",
        name: "Role",
        component: () => import("@/pages/acl/role/index.vue"),
        meta: {
          title: "角色管理",
          hidden: false,
          icon: "UserFilled",
        },
      },
      {
        path: "/acl/permission",
        name: "Permission",
        component: () => import("@/pages/acl/permission/index.vue"),
        meta: {
          title: "菜单管理",
          hidden: false,
          icon: "Monitor",
        },
      },
    ],
  },
  // 商品管理
  // hidden 可以不写，不写就是undefined，也就是false
  {
    path: "/product",
    name: "Product",
    component: () => import("@/layout/index.vue"),
    redirect: "/product/trademark",
    meta: {
      title: "商品管理",
      icon: "Goods",
    },
    children: [
      {
        path: "/product/trademark",
        name: "Trademark",
        component: () => import("@/pages/product/trademark/index.vue"),
        meta: {
          title: "品牌管理",
          icon: "ShoppingCartFull",
        },
      },
      {
        path: "/product/attr",
        name: "Attr",
        component: () => import("@/pages/product/attr/index.vue"),
        meta: {
          title: "属性管理",
          icon: "ChromeFilled",
        },
      },
      {
        path: "/product/sku",
        name: "Sku",
        component: () => import("@/pages/product/sku/index.vue"),
        meta: {
          title: "SKU管理",
          icon: "Orange",
        },
      },
      {
        path: "/product/spu",
        name: "Spu",
        component: () => import("@/pages/product/spu/index.vue"),
        meta: {
          title: "SPU管理",
          icon: "Calendar",
        },
      },
    ],
  },
]

// 任意路由
export const anyRoute = {
  // 重定向
  path: "/:pathMatch(.*)*",
  redirect: "/404",
  name: "Any",
  meta: {
    title: "任意路由", // 菜单标题
    hidden: true,
    icon: "CircleCloseFilled",
  },
}
