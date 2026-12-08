// Approach: One pass with a running prefix sum and a precomputed total as the
// suffix. At each index i compute floor averages of [0..i] and [i+1..n-1]
// (suffix average is 0 when the right side is empty) and track the smallest
// absolute difference, breaking early on a perfect zero.
// Time: O(n)  Space: O(1)
public class Solution {
    public int MinimumAverageDifference(int[] nums) {
        int n = nums.Length;
        long total = 0;
        for (int i = 0; i < n; i++) {
            total += nums[i];
        }

        long prefix = 0;
        int ans = 0;
        int minDiff = int.MaxValue;

        for (int i = 0; i < n; i++) {
            prefix += nums[i];
            long suffix = total - prefix;
            int leftAvg = (int)(prefix / (i + 1));
            int rightAvg = i == n - 1 ? 0 : (int)(suffix / (n - 1 - i));
            int diff = Math.Abs(leftAvg - rightAvg);

            if (diff < minDiff) {
                minDiff = diff;
                ans = i;
                if (diff == 0) {
                    break;
                }
            }
        }

        return ans;
    }
}
