import dfs from './dfs.js'
export default preorder

function preorder (g, vs) {
  return dfs(g, vs, 'pre')
}
