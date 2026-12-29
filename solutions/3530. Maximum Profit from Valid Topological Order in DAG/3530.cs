// Approach: Store each set of already placed nodes as a bitmask. For every
// reachable set, keep only the best profit earned so far, because the order
// used inside the set does not change which nodes can come next. The next
// position is the number of set bits plus one. A node can be placed when all
// of its direct prerequisites are inside the set, and placing it adds its
// score times that position. Only the nodes still outside the set are tried.
// The answer is the profit stored for the set that holds every node.
// Time: O(n * 2^n)  Space: O(2^n)
public class Solution {
    public int MaxProfit(int n, int[][] edges, int[] score) {
        int full = (1 << n) - 1;
        // need[i] := the bitmask representing all nodes that must be placed before node i
        int[] need = new int[n];
        // dp[mask] := the maximum profit achievable by placing the set of nodes represented by `mask`
        // Scores are positive, so 0 marks an unreachable non-empty mask.
        int[] dp = new int[full + 1];

        foreach (int[] edge in edges)
        {
            need[edge[1]] |= 1 << edge[0];
        }

        for (int mask = 0; mask < full; mask++)
        {
            int cur = dp[mask];
            if (cur == 0 && mask != 0)
                continue;

            // Position of the next node to be placed (1-based).
            int pos = BitOperations.PopCount((uint)mask) + 1;

            // Visit only the nodes that haven't been placed yet.
            for (int rest = full ^ mask; rest != 0; rest &= rest - 1)
            {
                int i = BitOperations.TrailingZeroCount(rest);
                // Check if all dependencies of node `i` are already placed.
                if ((mask & need[i]) == need[i])
                {
                    int newMask = mask | (1 << i);
                    int profit = cur + score[i] * pos;
                    if (profit > dp[newMask])
                        dp[newMask] = profit;
                }
            }
        }

        return dp[full];
    }
}
