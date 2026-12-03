// Approach: Backtracking colors vertices with 1..m. Try high-degree vertices
// first so conflicts appear early. Skip search when m >= maxDegree+1 (always
// enough by greedy coloring). A color is legal only if no neighbor already
// uses it.
// Complexity: O(m^V) time worst case, O(V) extra space.
import java.util.ArrayList;
import java.util.Arrays;

class Solution {
    public boolean graphColoring(ArrayList<ArrayList<Integer>> adj, int m) {
        int V = adj.size();
        if (V == 0) {
            return true;
        }

        int maxDeg = 0;
        Integer[] order = new Integer[V];
        for (int i = 0; i < V; i++) {
            order[i] = i;
            int deg = adj.get(i).size();
            if (deg > maxDeg) {
                maxDeg = deg;
            }
            for (int nei : adj.get(i)) {
                if (nei == i) {
                    return false;
                }
            }
        }

        if (m >= maxDeg + 1) {
            return true;
        }

        Arrays.sort(order, (a, b) -> adj.get(b).size() - adj.get(a).size());

        int[] color = new int[V];
        return dfs(0, order, color, m, adj);
    }

    private boolean dfs(int pos, Integer[] order, int[] color, int m,
                        ArrayList<ArrayList<Integer>> adj) {
        if (pos == order.length) {
            return true;
        }

        int node = order[pos];
        for (int c = 1; c <= m; c++) {
            if (!isSafe(node, c, color, adj)) {
                continue;
            }
            color[node] = c;
            if (dfs(pos + 1, order, color, m, adj)) {
                return true;
            }
            color[node] = 0;
        }
        return false;
    }

    private boolean isSafe(int node, int c, int[] color,
                           ArrayList<ArrayList<Integer>> adj) {
        for (int nei : adj.get(node)) {
            if (color[nei] == c) {
                return false;
            }
        }
        return true;
    }
}