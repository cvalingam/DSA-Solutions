// Approach: Use the returned array as a difference array. For each interval
// [l, r, count], add count at index l so the contribution starts there, and
// subtract count at index r + 1, when that index exists, so the contribution
// stops after r. A prefix sum then carries each change across the points it
// covers. The output array holds the differences, so no separate array is
// allocated. Each point total is at most 10^5 * 10^4 = 10^9, which fits in an int.
// Complexity: O(n + m) time, O(1) auxiliary space besides the output.
class Solution {
    public int[] pointCounts(int n, int[][] intervals) {
        int[] result = new int[n];

        for (int[] interval : intervals) {
            int count = interval[2];
            result[interval[0]] += count;
            int end = interval[1] + 1;
            if (end < n) {
                result[end] -= count;
            }
        }

        for (int i = 1; i < n; i++) {
            result[i] += result[i - 1];
        }

        return result;
    }
}
