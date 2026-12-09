// Approach: Floyd-Warshall minimum weight cycle. Before relaxing through vertex
// k, dist[i][j] holds the shortest path using only intermediates < k, so for
// any i < j < k with edges (i, k) and (k, j), dist[i][j] + w[i][k] + w[k][j]
// is a valid cycle with maximum vertex k. Self-loops and parallel edges are
// handled while loading the weight matrix from the adjacency list.
// Complexity: O(V^3) time, O(V^2) extra space.
import java.util.ArrayList;
import java.util.Arrays;

class Solution {
    public int findMinCycle(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int V = adj.size();
        final int INF = 100_000_000;
        int[][] weight = new int[V][V];
        int[][] dist = new int[V][V];

        for (int i = 0; i < V; i++) {
            Arrays.fill(weight[i], INF);
            weight[i][i] = 0;
        }

        int minCycle = INF;
        for (int u = 0; u < V; u++) {
            for (ArrayList<Integer> e : adj.get(u)) {
                int v = e.get(0), w = e.get(1);
                if (u == v) {
                    minCycle = Math.min(minCycle, w);
                    continue;
                }
                if (v < u) {
                    continue;
                }
                if (weight[u][v] != INF) {
                    minCycle = Math.min(minCycle, weight[u][v] + w);
                }
                if (w < weight[u][v]) {
                    weight[u][v] = w;
                    weight[v][u] = w;
                }
            }
        }

        for (int i = 0; i < V; i++) {
            System.arraycopy(weight[i], 0, dist[i], 0, V);
        }

        for (int k = 0; k < V; k++) {
            for (int i = 0; i < k; i++) {
                int wik = weight[i][k];
                if (wik == INF) {
                    continue;
                }
                for (int j = i + 1; j < k; j++) {
                    int wkj = weight[k][j];
                    if (wkj != INF && dist[i][j] != INF) {
                        int cycle = dist[i][j] + wik + wkj;
                        if (cycle < minCycle) {
                            minCycle = cycle;
                        }
                    }
                }
            }

            for (int i = 0; i < V; i++) {
                int dik = dist[i][k];
                if (dik == INF || i == k) {
                    continue;
                }
                for (int j = i + 1; j < V; j++) {
                    int dkj = dist[k][j];
                    if (dkj != INF && dik + dkj < dist[i][j]) {
                        dist[i][j] = dist[j][i] = dik + dkj;
                    }
                }
            }
        }

        return minCycle == INF ? -1 : minCycle;
    }
}
