// Approach: A bulb ends on exactly when it is toggled an odd number of times,
// so each toggle flips one bit. Bulb numbers run from 1 to 100, which fits in
// two 64 bit words: bulbs below 64 use the low word and the rest use the high
// word. After all toggles, the set bits are the bulbs that are on. Reading the
// lowest set bit and clearing it visits only the bulbs that are on, in
// ascending order, so the result needs no sorting. The list is created with
// the exact capacity from the bit counts, and no state array is allocated.
// Time: O(n + k)  Space: O(1) besides the output, where k is the number of bulbs on
using System.Numerics;

public class Solution
{
    public IList<int> ToggleLightBulbs(IList<int> bulbs)
    {
        ulong low = 0;
        ulong high = 0;
        foreach (int x in bulbs)
        {
            if (x < 64)
            {
                low ^= 1UL << x;
            }
            else
            {
                high ^= 1UL << (x - 64);
            }
        }

        List<int> ans = new List<int>(BitOperations.PopCount(low) + BitOperations.PopCount(high));
        while (low != 0)
        {
            ans.Add(BitOperations.TrailingZeroCount(low));
            low &= low - 1;
        }
        while (high != 0)
        {
            ans.Add(64 + BitOperations.TrailingZeroCount(high));
            high &= high - 1;
        }
        return ans;
    }
}
