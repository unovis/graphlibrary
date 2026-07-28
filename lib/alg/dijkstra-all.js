import _transform from 'lodash-es/transform.js'
import dijkstra from './dijkstra.js'
export default dijkstraAll

function dijkstraAll (g, weightFunc, edgeFunc) {
  return _transform(g.nodes(), function (acc, v) {
    acc[v] = dijkstra(g, v, weightFunc, edgeFunc)
  }, {})
}
