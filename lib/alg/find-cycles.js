import _filter from 'lodash-es/filter.js'
import tarjan from './tarjan.js'
export default findCycles

function findCycles (g) {
  return _filter(tarjan(g), function (cmpt) {
    return cmpt.length > 1 || (cmpt.length === 1 && g.hasEdge(cmpt[0], cmpt[0]))
  })
}
