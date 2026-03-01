/** Application route paths. Use for router config, Link `to`, and navigate(). */
export const routes = {
  root: '/',
  home: '/home',
  myCollections: '/my-collections',
  login: '/login',
  register: '/register',
  notFound: '/404',
  collections: '/collections',
  /** Path template for collection detail. Use collectionDetail(id) for full path. */
  collectionDetail: (id: string) => `/collections/${id}`,
} as const;
