// Approach: The minimum number of edges in an unweighted graph is the BFS
// distance. Start from u, expand level by level, and the first time v is
// reached the current level is the minimum edge count.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayDeque;
import java.util.ArrayList;

class Solution {

    public int minEdges(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        if (u == v) {
            return 0;
        }

        int n = adj.size();
        boolean[] vis = new boolean[n];
        ArrayDeque<Integer> que = new ArrayDeque<>();

        que.offer(u);
        vis[u] = true;
        int edges = 0;

        while (!que.isEmpty()) {
            int size = que.size();
            edges++;

            while (size-- > 0) {
                int x = que.poll();
                for (int y : adj.get(x)) {
                    if (y == v) {
                        return edges;
                    }
                    if (!vis[y]) {
                        vis[y] = true;
                        que.offer(y);
                    }
                }
            }
        }

        return -1;
    }
}