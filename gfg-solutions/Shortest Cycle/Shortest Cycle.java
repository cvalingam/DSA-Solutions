// Approach: BFS from each vertex to find the shortest cycle (girth) in an
// undirected unweighted graph. Revisit of a non-parent vertex closes a cycle of
// length dist[u] + dist[v] + 1. Reuse dist, parent, and an array queue across
// runs, and prune each BFS once 2 * dist[u] >= best.
// Complexity: O(V * (V + E)) time, O(V) extra space.
import java.util.ArrayList;
import java.util.Arrays;

class Solution {
    public int shortCycle(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        int ans = Integer.MAX_VALUE;
        int[] dist = new int[V];
        int[] parent = new int[V];
        int[] queue = new int[V];

        for (int start = 0; start < V; start++) {
            Arrays.fill(dist, -1);
            int head = 0, tail = 0;
            dist[start] = 0;
            parent[start] = -1;
            queue[tail++] = start;

            while (head < tail) {
                int u = queue[head++];
                int du = dist[u];
                if (2 * du >= ans) {
                    break;
                }

                for (int v : adj.get(u)) {
                    if (dist[v] == -1) {
                        dist[v] = du + 1;
                        parent[v] = u;
                        queue[tail++] = v;
                    } else if (parent[u] != v) {
                        int cycleLen = du + dist[v] + 1;
                        if (cycleLen < ans) {
                            ans = cycleLen;
                        }
                    }
                }
            }
        }

        return ans == Integer.MAX_VALUE ? -1 : ans;
    }
}
