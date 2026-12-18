// Approach: Run Dijkstra once from the destination so every vertex knows its
// shortest distance to dest. Then walk from src, and at each vertex choose the
// smallest numbered neighbor that stays on a shortest path
// (dist[node] == dist[neighbor] + weight). That greedy choice yields the
// lexicographically smallest shortest path. A second Dijkstra from the source
// is unnecessary.
// Complexity: O((V + E) log V) time, O(V) extra space besides the adjacency list.
import java.util.ArrayList;
import java.util.Arrays;
import java.util.PriorityQueue;

class Solution {
    public ArrayList<Integer> shortestPath(ArrayList<ArrayList<ArrayList<Integer>>> adj,
                                           int src, int dest) {
        int n = adj.size();
        ArrayList<Integer> path = new ArrayList<>();

        if (src == dest) {
            path.add(src);
            return path;
        }

        long[] dist = dijkstra(adj, dest, n);
        if (dist[src] == Long.MAX_VALUE) {
            path.add(-1);
            return path;
        }

        int node = src;
        path.add(node);
        while (node != dest) {
            int next = Integer.MAX_VALUE;
            for (ArrayList<Integer> edge : adj.get(node - 1)) {
                int nei = edge.get(0);
                int wt = edge.get(1);
                if (dist[nei] != Long.MAX_VALUE
                        && dist[node] == dist[nei] + wt
                        && nei < next) {
                    next = nei;
                }
            }
            node = next;
            path.add(node);
        }

        return path;
    }

    private long[] dijkstra(ArrayList<ArrayList<ArrayList<Integer>>> adj, int src, int n) {
        long[] dist = new long[n + 1];
        Arrays.fill(dist, Long.MAX_VALUE);
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));

        dist[src] = 0;
        pq.offer(new long[] { 0, src });

        while (!pq.isEmpty()) {
            long[] cur = pq.poll();
            long d = cur[0];
            int node = (int) cur[1];
            if (d > dist[node]) {
                continue;
            }

            for (ArrayList<Integer> edge : adj.get(node - 1)) {
                int nei = edge.get(0);
                int wt = edge.get(1);
                long nd = d + wt;
                if (nd < dist[nei]) {
                    dist[nei] = nd;
                    pq.offer(new long[] { nd, nei });
                }
            }
        }

        return dist;
    }
}
