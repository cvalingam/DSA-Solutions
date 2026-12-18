// Approach: Charge k * (totalCost - prefixCost[l]) when a subarray starts at l so
// the segment index never appears as a DP dimension. Then
// f[i] = S[i]*C[i] + k*C[n] + min_j (f[j] - (S[i]+k)*C[j]). Each prior cut is a
// point (C[j], f[j]) on a lower hull, and queries use increasing slopes S[i]+k.
// Because both x-coordinates and slopes grow, a deque keeps the hull in linear
// time: drop the front when the next point is better, and drop the back when the
// new point breaks convexity. Cross products for the hull test use BigInteger so
// large prefix products cannot overflow. This is already optimal: every index is
// pushed and popped at most once, and the prefix, DP, and hull arrays need
// linear memory.
// Time: O(n)  Space: O(n)
using System.Numerics;

public class Solution
{
    public long MinimumCost(int[] nums, int[] cost, int k)
    {
        int n = nums.Length;
        long[] s = new long[n + 1];
        long[] c = new long[n + 1];
        for (int i = 0; i < n; i++)
        {
            s[i + 1] = s[i] + nums[i];
            c[i + 1] = c[i] + cost[i];
        }

        long[] f = new long[n + 1];
        int[] hull = new int[n + 1];
        int head = 0;
        int tail = 0;
        hull[tail++] = 0;

        for (int i = 1; i <= n; i++)
        {
            long slope = s[i] + k;
            while (head + 1 < tail
                   && Better(f, c, hull[head], hull[head + 1], slope))
            {
                head++;
            }

            int j = hull[head];
            f[i] = s[i] * c[i] + (long)k * c[n] + f[j] - slope * c[j];

            while (head + 1 < tail
                   && NotConvex(f, c, hull[tail - 2], hull[tail - 1], i))
            {
                tail--;
            }

            hull[tail++] = i;
        }

        return f[n];
    }

    // Point b is at least as good as a for this slope.
    private static bool Better(long[] f, long[] c, int a, int b, long slope)
    {
        return f[b] - f[a] <= slope * (c[b] - c[a]);
    }

    // Middle point b is on or above the chord a->i, so it is not needed.
    private static bool NotConvex(long[] f, long[] c, int a, int b, int i)
    {
        BigInteger left = (BigInteger)(f[b] - f[a]) * (c[i] - c[b]);
        BigInteger right = (BigInteger)(f[i] - f[b]) * (c[b] - c[a]);
        return left >= right;
    }
}
