// Approach: Bulb k is toggled once for every divisor of k. Divisors come in
// pairs, so the count is even unless one divisor is repeated, which happens
// only when k is a perfect square. Every bulb starts off, so only the perfect
// square positions stay on. Their count is the largest integer whose square
// is at most n, which is the integer part of the square root of n.
// Every integer from 0 through 10^9 is exact in a double, and the square root
// gap near the next integer is far larger than floating point rounding, so the
// conversion never lands on the wrong side. This is already optimal: the
// answer is a closed formula, with no loop over the bulbs.
// Time: O(1)  Space: O(1)

public class Solution
{
    public int BulbSwitch(int n)
    {
        return (int)Math.Sqrt(n);
    }
}