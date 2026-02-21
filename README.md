## 结构
### app 目录下的特殊文件
- page.tsx APP Router 路由入口文件
- layout.tsx 布局文件
- template.tsx 模版文件
- loading.tsx 加载文件 Suspense
- error.tsx 处理报错的文件 Error Boundary

### Template 和 Layout 区别
- Template 会包裹在 Children 外面传递进 Layout 内，包裹层级为 Layout => Template => Children
- 切换路由时，Layout 内的状态会持久化，Template 内的状态会丢失，包括 useEffect 也会重新挂载执行

## 路由
### Link 组件
- href 跳转的路由
- prefetch 默认为 true 预加载
- scroll 默认为 true 跳转路由是否滚动页面
- replace 默认为 true 替换页面

### 方法
- useRouter hooks => 使用从 `next/navigation` 导出的
- redirect => 临时重定向 307
- permanentRedirect => 永久重定向 308
