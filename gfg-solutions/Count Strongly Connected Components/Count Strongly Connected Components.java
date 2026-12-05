// Approach: Tarjan one-pass DFS. Assign discovery and low-link times while
// pushing nodes on a stack. When low[u] equals disc[u], u is an SCC root: pop
// until u and count one strongly connected component.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;

class Solution {
    private int[] disc, low, state, stack;
    private int timer, top, sccCount;

    public int countSCC(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        disc = new int[n];
        low = new int[n];
        state = new int[n]; // 0 unvisited, 1 on stack, 2 done
        stack = new int[n];
        timer = 0;
        top = 0;
        sccCount = 0;

        for (int i = 0; i < n; i++) {
            if (state[i] == 0) {
                dfs(i, adj);
            }
        }
        return sccCount;
    }

    private void dfs(int u, ArrayList<ArrayList<Integer>> adj) {
        disc[u] = low[u] = ++timer;
        stack[top++] = u;
        state[u] = 1;

        for (int v : adj.get(u)) {
            if (state[v] == 0) {
                dfs(v, adj);
                low[u] = Math.min(low[u], low[v]);
            } else if (state[v] == 1) {
                low[u] = Math.min(low[u], disc[v]);
            }
        }

        if (low[u] == disc[u]) {
            sccCount++;
            while (true) {
                int x = stack[--top];
                state[x] = 2;
                if (x == u) {
                    break;
                }
            }
        }
    }
}