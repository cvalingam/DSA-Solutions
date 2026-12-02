// Approach: Swaps are transitive, so Union-Find builds the connected components
// of indices. Any permutation of letters inside a component is reachable; place
// the sorted multiset onto the sorted positions. Letters are a-z, so counting
// sort replaces a heap per component.
// Time: O(n + m)  Space: O(n)
public class Solution {
    public string SmallestStringWithSwaps(string s, IList<IList<int>> pairs) {
        int n = s.Length;
        int[] parent = new int[n];
        int[] rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }

        foreach (var pair in pairs) {
            Union(parent, rank, pair[0], pair[1]);
        }

        var groups = new Dictionary<int, List<int>>();
        for (int i = 0; i < n; i++) {
            int root = Find(parent, i);
            if (!groups.TryGetValue(root, out var list)) {
                list = new List<int>();
                groups[root] = list;
            }
            list.Add(i);
        }

        char[] ans = s.ToCharArray();
        int[] freq = new int[26];

        foreach (var indices in groups.Values) {
            Array.Clear(freq);
            foreach (int i in indices) {
                freq[s[i] - 'a']++;
            }

            int k = 0;
            foreach (int i in indices) {
                while (freq[k] == 0) {
                    k++;
                }
                ans[i] = (char)('a' + k);
                freq[k]--;
            }
        }

        return new string(ans);
    }

    private static int Find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    private static void Union(int[] parent, int[] rank, int a, int b) {
        int pa = Find(parent, a);
        int pb = Find(parent, b);
        if (pa == pb) {
            return;
        }
        if (rank[pa] < rank[pb]) {
            parent[pa] = pb;
        } else if (rank[pa] > rank[pb]) {
            parent[pb] = pa;
        } else {
            parent[pb] = pa;
            rank[pa]++;
        }
    }
}