// Approach: After one replacement with +/-1e5, the max three-element product
// equals 1e5 times the largest absolute product of any two original elements.
// That pair is the two largest absolute values, found in one linear scan.
// Time: O(n)  Space: O(1)
public class Solution {
    public long MaxProduct(int[] nums) {
        long mx = 0, mx2 = 0;
        foreach (int x in nums) {
            long v = Math.Abs((long)x);
            if (v > mx) {
                mx2 = mx;
                mx = v;
            } else if (v > mx2) {
                mx2 = v;
            }
        }
        return mx * mx2 * 100_000L;
    }
}
