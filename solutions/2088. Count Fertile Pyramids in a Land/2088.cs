// Approach: DP the largest pyramid height with apex at each cell. Bottom-up
// builds upright pyramids from the row below; top-down builds inverse ones from
// the row above. A fertile apex with height h contributes h - 1 valid pyramids.
// Rolling arrays keep only the previous row so the grid is never copied or mutated.
// Time: O(m * n)  Space: O(n)
public class Solution {
    public int CountPyramids(int[][] grid) {
        return Count(grid, upright: true) + Count(grid, upright: false);
    }

    private static int Count(int[][] grid, bool upright) {
        int m = grid.Length, n = grid[0].Length;
        int[] dp = new int[n];
        int ans = 0;

        int first = upright ? m - 1 : 0;
        int last = upright ? -1 : m;
        int step = upright ? -1 : 1;

        for (int j = 0; j < n; j++) {
            dp[j] = grid[first][j];
        }

        for (int i = first + step; i != last; i += step) {
            int[] next = new int[n];
            next[0] = grid[i][0];
            next[n - 1] = grid[i][n - 1];

            for (int j = 1; j < n - 1; j++) {
                if (grid[i][j] == 0) {
                    next[j] = 0;
                } else {
                    next[j] = Math.Min(dp[j - 1], Math.Min(dp[j], dp[j + 1])) + 1;
                    ans += next[j] - 1;
                }
            }

            dp = next;
        }

        return ans;
    }
}
