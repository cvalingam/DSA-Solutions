// Approach: Give every ungrouped item its own group, then Kahn-sort items and
// groups. Item edges come from beforeItems; group edges come from dependencies
// that cross groups (deduped). Bucket the item order by group and emit those
// buckets in group topological order so members stay contiguous.
// Time: O(n + E)  Space: O(n + E)
public class Solution {
    public int[] SortItems(int n, int m, int[] group, IList<IList<int>> beforeItems) {
        int[] g = (int[])group.Clone();
        int groups = m;
        for (int i = 0; i < n; i++) {
            if (g[i] == -1) {
                g[i] = groups++;
            }
        }

        var itemGraph = new List<int>[n];
        var groupGraph = new List<int>[groups];
        var groupEdge = new HashSet<int>[groups];
        int[] itemIndeg = new int[n];
        int[] groupIndeg = new int[groups];

        for (int i = 0; i < n; i++) {
            itemGraph[i] = new List<int>();
        }
        for (int i = 0; i < groups; i++) {
            groupGraph[i] = new List<int>();
            groupEdge[i] = new HashSet<int>();
        }

        for (int v = 0; v < n; v++) {
            foreach (int u in beforeItems[v]) {
                itemGraph[u].Add(v);
                itemIndeg[v]++;

                int gu = g[u], gv = g[v];
                if (gu != gv && groupEdge[gu].Add(gv)) {
                    groupGraph[gu].Add(gv);
                    groupIndeg[gv]++;
                }
            }
        }

        List<int> itemOrder = Topo(itemGraph, itemIndeg, n);
        if (itemOrder.Count != n) {
            return System.Array.Empty<int>();
        }

        List<int> groupOrder = Topo(groupGraph, groupIndeg, groups);
        if (groupOrder.Count != groups) {
            return System.Array.Empty<int>();
        }

        var buckets = new List<int>[groups];
        for (int i = 0; i < groups; i++) {
            buckets[i] = new List<int>();
        }
        foreach (int item in itemOrder) {
            buckets[g[item]].Add(item);
        }

        int[] ans = new int[n];
        int idx = 0;
        foreach (int grp in groupOrder) {
            foreach (int item in buckets[grp]) {
                ans[idx++] = item;
            }
        }

        return ans;
    }

    private static List<int> Topo(List<int>[] graph, int[] indeg, int count) {
        var q = new Queue<int>();
        for (int i = 0; i < count; i++) {
            if (indeg[i] == 0) {
                q.Enqueue(i);
            }
        }

        var order = new List<int>(count);
        while (q.Count > 0) {
            int u = q.Dequeue();
            order.Add(u);
            foreach (int v in graph[u]) {
                if (--indeg[v] == 0) {
                    q.Enqueue(v);
                }
            }
        }

        return order;
    }
}