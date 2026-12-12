// Approach: Scan left to right. Within each run of the same color, keep the
// balloon with the largest neededTime (remove the cheaper ones). Accumulate
// min(runMax, neededTime[i]) on each collision and update the run max.
// Time: O(n)  Space: O(1)
public class Solution {
    public int MinCost(string colors, int[] neededTime) {
        int ans = 0;
        int runMax = neededTime[0];

        for (int i = 1; i < colors.Length; i++) {
            if (colors[i] == colors[i - 1]) {
                ans += Math.Min(runMax, neededTime[i]);
                if (neededTime[i] > runMax) {
                    runMax = neededTime[i];
                }
            } else {
                runMax = neededTime[i];
            }
        }

        return ans;
    }
}
