// Approach: Binary search the answer. A number x is ugly if divisible by a, b,
// or c. Count how many ugly numbers <= x with inclusion-exclusion using LCMs
// of the pairwise and triple products, then find the smallest x with count >= n.
// Time: O(log(max))  Space: O(1)
public class Solution {
    public int NthUglyNumber(int n, int a, int b, int c) {
        long ab = Lcm(a, b);
        long ac = Lcm(a, c);
        long bc = Lcm(b, c);
        long abc = Lcm(ab, c);

        int lo = 1, hi = 2_000_000_000;
        while (lo < hi) {
            long mid = lo + (hi - lo) / 2;
            long cnt = mid / a + mid / b + mid / c
                     - mid / ab - mid / ac - mid / bc
                     + mid / abc;
            if (cnt >= n) {
                hi = (int)mid;
            } else {
                lo = (int)mid + 1;
            }
        }

        return lo;
    }

    private static long Lcm(long x, long y) {
        return x / Gcd(x, y) * y;
    }

    private static long Gcd(long x, long y) {
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        return x;
    }
}