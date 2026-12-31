// Approach: Build the deck by placing cards from 1 to n into the positions they
// must occupy. Keep the unused positions, and remember which unused position is
// currently at the front. For card k, move forward k unused positions and place
// k in the position that then sits at the front. A Fenwick tree stores how many
// unused positions lie in each range, so the chosen unused position can be found
// in logarithmic time. After the card is placed, that position is removed and
// the next front is the unused position that followed it. Exactly one
// arrangement works for every n.
// Time: O(n log n)  Space: O(n)
import java.util.ArrayList;

class Solution {
    public ArrayList<Integer> rotation(int n) {
        int[] ans = new int[n];
        FenwickTree bit = new FenwickTree(n);
        int remaining = n;
        int pos = 0;

        for (int k = 1; k <= n; k++) {
            pos = (pos + k) % remaining;
            int slot = bit.findKth(pos + 1);
            ans[slot] = k;
            bit.add(slot, -1);
            remaining--;
        }

        ArrayList<Integer> result = new ArrayList<>(n);
        for (int val : ans)
            result.add(val);
        return result;
    }

    static class FenwickTree {
        private final int n;
        private final int[] tree;

        FenwickTree(int n) {
            this.n = n;
            this.tree = new int[n + 1];
            for (int i = 1; i <= n; i++) {
                tree[i]++;
                int parent = i + (i & -i);
                if (parent <= n)
                    tree[parent] += tree[i];
            }
        }

        void add(int idx, int delta) {
            for (int i = idx + 1; i <= n; i += i & -i)
                tree[i] += delta;
        }

        int findKth(int target) {
            int idx = 0;
            for (int step = Integer.highestOneBit(n); step > 0; step >>= 1) {
                if (idx + step <= n && tree[idx + step] < target) {
                    target -= tree[idx + step];
                    idx += step;
                }
            }
            return idx;
        }
    }
}
