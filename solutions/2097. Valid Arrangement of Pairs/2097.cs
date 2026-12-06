// Approach: Treat pairs as directed edges and find an Eulerian path with
// iterative Hierholzer. Start at the node whose out-degree exceeds in-degree by
// one (or any node if the path is a circuit). Walk unused edges with an explicit
// stack, record nodes as they dead-end, then reverse to get the node sequence.
// Time: O(n)  Space: O(n)
public class Solution {
    public int[][] ValidArrangement(int[][] pairs) {
        var graph = new Dictionary<int, Stack<int>>();
        var balance = new Dictionary<int, int>();

        foreach (int[] p in pairs) {
            int u = p[0], v = p[1];
            if (!graph.TryGetValue(u, out var adj)) {
                adj = new Stack<int>();
                graph[u] = adj;
            }
            adj.Push(v);
            balance[u] = balance.GetValueOrDefault(u) + 1;
            balance[v] = balance.GetValueOrDefault(v) - 1;
        }

        int start = pairs[0][0];
        foreach (var kv in balance) {
            if (kv.Value == 1) {
                start = kv.Key;
                break;
            }
        }

        var path = new List<int>(pairs.Length + 1);
        var stack = new Stack<int>();
        stack.Push(start);

        while (stack.Count > 0) {
            int u = stack.Peek();
            if (graph.TryGetValue(u, out var adj) && adj.Count > 0) {
                stack.Push(adj.Pop());
            } else {
                path.Add(stack.Pop());
            }
        }

        int m = pairs.Length;
        int[][] ans = new int[m][];
        for (int i = 0; i < m; i++) {
            ans[i] = new[] { path[m - i], path[m - i - 1] };
        }
        return ans;
    }
}