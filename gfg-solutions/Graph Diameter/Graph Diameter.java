// Approach: In a tree (or connected undirected unweighted graph), the diameter
// is the longest shortest path. BFS from any node finds a farthest vertex u;
// BFS from u then returns the farthest distance, which is the diameter. Reuse
// a dist array and a primitive queue across both passes.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;
import java.util.Arrays;

class Solution {
    public int diameter(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        if (V <= 1) {
            return 0;
        }

        int[] dist = new int[V];
        int[] queue = new int[V];
        int[] first = bfs(0, adj, dist, queue);
        int[] second = bfs(first[0], adj, dist, queue);
        return second[1];
    }

    // returns {farthestNode, farthestDistance}
    private int[] bfs(int start, ArrayList<ArrayList<Integer>> adj,
                      int[] dist, int[] queue) {
        Arrays.fill(dist, -1);
        int head = 0, tail = 0;
        dist[start] = 0;
        queue[tail++] = start;

        int farthest = start;
        while (head < tail) {
            int u = queue[head++];
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    queue[tail++] = v;
                    if (dist[v] > dist[farthest]) {
                        farthest = v;
                    }
                }
            }
        }
        return new int[] {farthest, dist[farthest]};
    }
}
