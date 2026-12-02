// Approach: BFS 2-coloring across every component. Give each unvisited vertex
// a color, push it, and assign the opposite color to neighbors. A neighbor that
// already has the same color means an odd cycle, so the graph is not bipartite.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Queue;

class Solution {
    public boolean isBipartite(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        int[] color = new int[V];
        Arrays.fill(color, -1);
        Queue<Integer> q = new ArrayDeque<>();

        for (int start = 0; start < V; start++) {
            if (color[start] != -1) {
                continue;
            }

            color[start] = 0;
            q.offer(start);

            while (!q.isEmpty()) {
                int curr = q.poll();
                int prev = color[curr];

                for (int neigh : adj.get(curr)) {
                    if (color[neigh] == -1) {
                        color[neigh] = prev ^ 1;
                        q.offer(neigh);
                    } else if (color[neigh] == prev) {
                        return false;
                    }
                }
            }
        }

        return true;
    }
}