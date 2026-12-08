// Approach: Lazy Prim from vertex 0. Keep the lightest known edge into each
// unvisited vertex; only push an edge when it improves that weight. Skip
// stale heap entries, and stop once V vertices are in the tree.
// Complexity: O(E log E) time, O(V + E) extra space.
import java.util.ArrayList;
import java.util.Arrays;
import java.util.PriorityQueue;

class Solution {
    public int primMST(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int V = adj.size();
        if (V == 0) {
            return 0;
        }

        boolean[] visited = new boolean[V];
        int[] best = new int[V];
        Arrays.fill(best, Integer.MAX_VALUE);
        best[0] = 0;

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        pq.offer(new int[] {0, 0});

        int mstSum = 0;
        int taken = 0;

        while (!pq.isEmpty() && taken < V) {
            int[] curr = pq.poll();
            int wt = curr[0];
            int u = curr[1];

            if (visited[u]) {
                continue;
            }

            visited[u] = true;
            mstSum += wt;
            taken++;

            for (ArrayList<Integer> edge : adj.get(u)) {
                int v = edge.get(0);
                int w = edge.get(1);
                if (!visited[v] && w < best[v]) {
                    best[v] = w;
                    pq.offer(new int[] {w, v});
                }
            }
        }

        return mstSum;
    }
}
