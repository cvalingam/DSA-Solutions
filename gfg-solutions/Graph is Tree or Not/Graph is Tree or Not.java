// Approach: A tree has exactly V - 1 edges and no cycle. After that edge
// count check, union the endpoints of every edge. If an edge joins two
// vertices that already share a component, the graph has a cycle and is not
// a tree. V - 1 unions with no cycle leave one connected component, so a
// separate traversal is unnecessary. Self loops and duplicate edges fail the
// same cycle check. Union by rank and path compression keep the unions nearly
// constant time, and the method stores only parent and rank arrays.
// Complexity: O(V α(V)) time, O(V) extra space.
class Solution {
    public boolean isTree(int V, int[][] edges) {
        if (edges.length != V - 1) {
            return false;
        }

        int[] parent = new int[V];
        int[] rank = new int[V];
        for (int i = 0; i < V; i++) {
            parent[i] = i;
        }

        for (int[] edge : edges) {
            int u = find(parent, edge[0]);
            int v = find(parent, edge[1]);
            if (u == v) {
                return false;
            }
            if (rank[u] < rank[v]) {
                parent[u] = v;
            } else if (rank[u] > rank[v]) {
                parent[v] = u;
            } else {
                parent[v] = u;
                rank[u]++;
            }
        }

        return true;
    }

    private static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
