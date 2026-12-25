// Approach: Only the parity of each button matters, because pressing the same
// button twice cancels out and the order of presses does not change the result.
// The first three bulbs determine every later bulb, so n can be capped at 3.
// With no presses there is one status. One press gives 2, 3, or 4 statuses.
// Two presses give 2, 4, or 7 statuses. Three or more presses reach every
// status the buttons can produce, which is 2, 4, or 8.
// Time: O(1)  Space: O(1)
public class Solution {
    public int FlipLights(int n, int m) {
        n = Math.Min(n, 3);

        if (m == 0)
            return 1;
        if (m == 1)
            return new int[] { 2, 3, 4 }[n - 1];
        if (m == 2)
            return new int[] { 2, 4, 7 }[n - 1];

        return (int)Math.Pow(2, n);
    }
}
