// Approach: DFS with three states: unvisited, on the current path, and done.
// Hitting a node already on the path means a directed back edge and a cycle.
// Restart from every unvisited vertex for disconnected pieces.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;

class Solution {
    public boolean isCyclic(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        int[] state = new int[V]; // 0 = unvisited, 1 = on path, 2 = done

        for (int i = 0; i < V; i++) {
            if (state[i] == 0 && dfs(i, adj, state)) {
                return true;
            }
        }
        return false;
    }

    private boolean dfs(int u, ArrayList<ArrayList<Integer>> adj, int[] state) {
        state[u] = 1;

        for (int v : adj.get(u)) {
            if (state[v] == 1) {
                return true;
            }
            if (state[v] == 0 && dfs(v, adj, state)) {
                return true;
            }
        }

        state[u] = 2;
        return false;
    }
}