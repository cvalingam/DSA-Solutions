// Approach: Repeatedly trim leaves (degree 1) like a topological peel. The
// last one or two remaining nodes are the tree centers and minimize height.
// Handle single-node and two-node trees as base cases.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Queue;

class Solution {
    public ArrayList<Integer> minHeightRoot(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        ArrayList<Integer> result = new ArrayList<>();

        if (V == 1) {
            result.add(0);
            return result;
        }
        if (V == 2) {
            result.add(0);
            result.add(1);
            return result;
        }

        int[] deg = new int[V];
        for (int i = 0; i < V; i++) {
            deg[i] = adj.get(i).size();
        }

        Queue<Integer> leaves = new ArrayDeque<>();
        for (int i = 0; i < V; i++) {
            if (deg[i] == 1) {
                leaves.offer(i);
            }
        }

        int remaining = V;
        while (remaining > 2) {
            int size = leaves.size();
            remaining -= size;
            for (int i = 0; i < size; i++) {
                int u = leaves.poll();
                for (int v : adj.get(u)) {
                    if (--deg[v] == 1) {
                        leaves.offer(v);
                    }
                }
            }
        }

        result.addAll(leaves);
        Collections.sort(result);
        return result;
    }
}
