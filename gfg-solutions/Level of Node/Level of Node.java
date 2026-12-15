// Approach: BFS from node 0, processing the queue level by level. The first time
// x is dequeued, the current level is its distance from the root. Mark visited
// on enqueue so each vertex is processed once.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Queue;

class Solution {
    public int nodeLevel(ArrayList<ArrayList<Integer>> adj, int x) {
        int n = adj.size();
        boolean[] vis = new boolean[n];
        Queue<Integer> q = new ArrayDeque<>();

        q.offer(0);
        vis[0] = true;
        int level = 0;

        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                int node = q.poll();
                if (node == x) {
                    return level;
                }
                for (int nei : adj.get(node)) {
                    if (!vis[nei]) {
                        vis[nei] = true;
                        q.offer(nei);
                    }
                }
            }
            level++;
        }

        return -1;
    }
}
