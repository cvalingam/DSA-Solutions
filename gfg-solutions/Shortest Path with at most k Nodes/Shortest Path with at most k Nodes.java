// Approach: Limited Bellman-Ford. Round r holds the cheapest cost using at most
// r edges; k intermediate nodes allow k + 1 edges. Each round relaxes every edge
// from the previous round's costs only, so paths never exceed the edge budget.
// Two buffers are reused, and the loop stops early once a round changes nothing.
// Complexity: O(k * E) time, O(V) extra space.
import java.util.Arrays;

class Solution {
    public int findCheapestCost(int V, int[][] edges, int src, int dst, int k) {
        final int INF = Integer.MAX_VALUE;
        int[] cost = new int[V];
        int[] next = new int[V];
        Arrays.fill(cost, INF);
        cost[src] = 0;

        for (int step = 0; step <= k; step++) {
            System.arraycopy(cost, 0, next, 0, V);
            boolean changed = false;

            for (int[] e : edges) {
                int from = e[0];
                if (cost[from] == INF) {
                    continue;
                }
                int cand = cost[from] + e[2];
                if (cand < next[e[1]]) {
                    next[e[1]] = cand;
                    changed = true;
                }
            }

            int[] tmp = cost;
            cost = next;
            next = tmp;
            if (!changed) {
                break;
            }
        }

        return cost[dst] == INF ? -1 : cost[dst];
    }
}
