import dfs from './dfs.js'
export default postorder

function postorder (g, vs) {
  return dfs(g, vs, 'post')
}
