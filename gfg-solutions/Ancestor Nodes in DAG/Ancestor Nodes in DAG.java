// Approach: Process vertices in Kahn topological order and keep each vertex's
// ancestors as a bitset. For every edge u -> v, OR u's ancestors plus u itself
// into v, so whole sets merge 64 vertices per word. Scanning set bits low to
// high yields each ancestor list already sorted.
// Complexity: O(E * V / 64 + V^2) time, O(V^2 / 64) extra space.
import java.util.ArrayList;

class Solution {
    public ArrayList<ArrayList<Integer>> findAncestors(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        int words = (V + 63) >>> 6;
        long[][] anc = new long[V][words];

        int[] indeg = new int[V];
        for (int u = 0; u < V; u++) {
            for (int v : adj.get(u)) {
                indeg[v]++;
            }
        }

        int[] queue = new int[V];
        int head = 0, tail = 0;
        for (int i = 0; i < V; i++) {
            if (indeg[i] == 0) {
                queue[tail++] = i;
            }
        }

        while (head < tail) {
            int u = queue[head++];
            long[] au = anc[u];
            for (int v : adj.get(u)) {
                long[] av = anc[v];
                for (int w = 0; w < words; w++) {
                    av[w] |= au[w];
                }
                av[u >>> 6] |= 1L << (u & 63);
                if (--indeg[v] == 0) {
                    queue[tail++] = v;
                }
            }
        }

        ArrayList<ArrayList<Integer>> res = new ArrayList<>(V);
        for (int i = 0; i < V; i++) {
            ArrayList<Integer> list = new ArrayList<>();
            long[] a = anc[i];
            for (int w = 0; w < words; w++) {
                long bits = a[w];
                while (bits != 0) {
                    int b = Long.numberOfTrailingZeros(bits);
                    list.add((w << 6) | b);
                    bits &= bits - 1;
                }
            }
            res.add(list);
        }
        return res;
    }
}