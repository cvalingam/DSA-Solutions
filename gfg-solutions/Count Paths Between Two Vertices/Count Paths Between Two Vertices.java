// Approach: On a DAG the number of paths from any node to v is fixed, so
// memoize DFS: each vertex expands once and reuses neighbor path counts.
// Sum ways modulo 1e9+7; equal endpoints count as one empty path.
// Complexity: O(V + E) time, O(V) extra space.
import java.util.ArrayList;
import java.util.Arrays;

class Solution {
    static final int MOD = 1_000_000_007;

    public int countPaths(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int[] dp = new int[adj.size()];
        Arrays.fill(dp, -1);
        return dfs(adj, u, v, dp);
    }

    private int dfs(ArrayList<ArrayList<Integer>> adj, int curr, int target, int[] dp) {
        if (curr == target) {
            return 1;
        }
        if (dp[curr] != -1) {
            return dp[curr];
        }

        long ways = 0;
        for (int nxt : adj.get(curr)) {
            ways = (ways + dfs(adj, nxt, target, dp)) % MOD;
        }

        return dp[curr] = (int) ways;
    }
}