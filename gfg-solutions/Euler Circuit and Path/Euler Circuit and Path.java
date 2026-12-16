// Approach: An undirected graph has an Euler circuit when every non-isolated
// vertex has even degree and those vertices form one connected component. It
// has only an Euler path when that component is connected and exactly two
// degrees are odd. Count odd degrees in one scan and stop once more than two
// appear. Then walk the component of the first non-isolated vertex with an
// iterative stack so a long path cannot overflow the call stack. Isolated
// vertices are ignored because they carry no edges.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;

class Solution {
    public int isEulerCircuit(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int start = -1;
        int odd = 0;

        for (int i = 0; i < n; i++) {
            int deg = adj.get(i).size();
            if (deg == 0) {
                continue;
            }
            if (start == -1) {
                start = i;
            }
            if ((deg & 1) == 1) {
                odd++;
                if (odd > 2) {
                    return 0;
                }
            }
        }

        if (start == -1) {
            return 2;
        }

        boolean[] vis = new boolean[n];
        int[] stack = new int[n];
        int top = 0;
        vis[start] = true;
        stack[top++] = start;

        while (top > 0) {
            int u = stack[--top];
            ArrayList<Integer> nei = adj.get(u);
            for (int i = 0, len = nei.size(); i < len; i++) {
                int v = nei.get(i);
                if (!vis[v]) {
                    vis[v] = true;
                    stack[top++] = v;
                }
            }
        }

        for (int i = 0; i < n; i++) {
            if (!vis[i] && !adj.get(i).isEmpty()) {
                return 0;
            }
        }

        return odd == 0 ? 2 : 1;
    }
}
