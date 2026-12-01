// Approach: Walk the adjacency list with Union-Find, processing each undirected
// edge once (neighbor > u). If both ends already share a root, the edge closes
// a cycle; otherwise union. A self-loop is an immediate cycle.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;

class Solution {
    public boolean isCycle(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        int[] parent = new int[V];
        int[] rank = new int[V];
        for (int i = 0; i < V; i++) {
            parent[i] = i;
        }

        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                if (v == u) {
                    return true;
                }
                if (v < u) {
                    continue;
                }

                int pu = find(parent, u);
                int pv = find(parent, v);
                if (pu == pv) {
                    return true;
                }

                if (rank[pu] < rank[pv]) {
                    parent[pu] = pv;
                } else if (rank[pu] > rank[pv]) {
                    parent[pv] = pu;
                } else {
                    parent[pv] = pu;
                    rank[pu]++;
                }
            }
        }

        return false;
    }

    private int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}