// Approach: Rooms reachable from every room form the unique sink SCC of the
// digraph. A mother vertex M of the transpose is a room that every room can
// reach; nodes reachable from M in the original graph are exactly that sink
// SCC. If no such M exists (multiple sinks or unreachable parts), return 0.
// Complexity: O(n + m) time, O(n + m) extra space.
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;

class Solution {
    int reachableRooms(int n, int[][] gates) {
        @SuppressWarnings("unchecked")
        List<Integer>[] adj = new ArrayList[n + 1];
        @SuppressWarnings("unchecked")
        List<Integer>[] adjT = new ArrayList[n + 1];
        for (int i = 1; i <= n; i++) {
            adj[i] = new ArrayList<>();
            adjT[i] = new ArrayList<>();
        }
        for (int[] g : gates) {
            adj[g[0]].add(g[1]);
            adjT[g[1]].add(g[0]);
        }

        boolean[] vis = new boolean[n + 1];
        int mother = 0;
        for (int i = 1; i <= n; i++) {
            if (!vis[i]) {
                dfsMark(i, vis, adjT);
                mother = i;
            }
        }

        Arrays.fill(vis, false);
        dfsMark(mother, vis, adjT);
        for (int i = 1; i <= n; i++) {
            if (!vis[i]) {
                return 0;
            }
        }

        Arrays.fill(vis, false);
        return dfsCount(mother, vis, adj);
    }

    private void dfsMark(int start, boolean[] vis, List<Integer>[] graph) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(start);
        vis[start] = true;
        while (!st.isEmpty()) {
            int u = st.pop();
            for (int v : graph[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
    }

    private int dfsCount(int start, boolean[] vis, List<Integer>[] graph) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(start);
        vis[start] = true;
        int count = 0;
        while (!st.isEmpty()) {
            int u = st.pop();
            count++;
            for (int v : graph[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        return count;
    }
}
