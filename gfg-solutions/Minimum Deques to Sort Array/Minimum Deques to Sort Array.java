// Approach: Sort the values and look at the original positions in that sorted
// order. One deque can hold a run of sorted values only if their positions
// first decrease, as values are pushed on the front, and then increase, as
// values are pushed on the back. A position larger than both of its neighbors
// is a peak where an increase turns back into a decrease, so a new deque must
// start there. The answer is the number of peaks plus one. Each value and its
// index are packed into one long, with the value in the high 32 bits and the
// index in the low 32 bits, so a primitive sort orders them by value and the
// index is recovered with a cast. This avoids boxing and a comparator.
// Complexity: O(n log n) time, O(n) extra space.
import java.util.Arrays;

class Solution {
    public int minDeques(int[] arr) {
        int n = arr.length;
        if (n == 0) {
            return 0;
        }

        long[] keys = new long[n];
        for (int i = 0; i < n; i++) {
            keys[i] = ((long) arr[i] << 32) | i;
        }
        Arrays.sort(keys);

        int peaks = 0;
        int prev = (int) keys[0];
        for (int i = 1; i < n - 1; i++) {
            int cur = (int) keys[i];
            if (cur > prev && cur > (int) keys[i + 1]) {
                peaks++;
            }
            prev = cur;
        }

        return peaks + 1;
    }
}
