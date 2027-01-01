// Approach: The minimum number of strictly decreasing subsequences equals the
// length of the longest non decreasing subsequence, because values that do not
// decrease can never share one strictly decreasing subsequence. Build that
// length with an array of tails. tails[i] is the smallest tail of a non
// decreasing subsequence of length i + 1. If the current value is at least the
// last tail, it extends the longest subsequence and is appended at once.
// Otherwise the first tail strictly greater than it is found by binary search
// and replaced. This keeps the same answer and skips the search whenever the
// value continues the current longest run.
// Complexity: O(n log n) time, O(n) extra space.
import java.util.ArrayList;

class Solution {
    public int minDecreasingSub(ArrayList<Integer> arr) {
        int n = arr.size();
        int[] tails = new int[n];
        int len = 0;

        for (int i = 0; i < n; i++) {
            int x = arr.get(i);
            if (len == 0 || tails[len - 1] <= x) {
                tails[len++] = x;
                continue;
            }

            int lo = 0;
            int hi = len;
            while (lo < hi) {
                int mid = (lo + hi) >>> 1;
                if (tails[mid] <= x) {
                    lo = mid + 1;
                } else {
                    hi = mid;
                }
            }
            tails[lo] = x;
        }

        return len;
    }
}
