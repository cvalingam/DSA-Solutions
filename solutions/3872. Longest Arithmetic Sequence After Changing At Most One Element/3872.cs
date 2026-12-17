// Approach: Scan left to right while the adjacent difference stays constant.
// When the difference breaks, replace that breaking value so the previous
// difference can continue, then measure how far the repaired run reaches.
// Restart the window at the break and keep the longest length seen. A second
// scan in reverse order catches a replacement that only lines up when the
// outlier sits before the run it should join. The better of the two scans is
// the answer. Each scan is linear because a repaired suffix is walked once
// and later breaks inside that suffix stop immediately.
// Time: O(n)  Space: O(1)
public class Solution
{
    public int LongestArithmetic(int[] nums)
    {
        return Math.Max(Scan(nums, false), Scan(nums, true));
    }

    private static int Scan(int[] nums, bool reverse)
    {
        int n = nums.Length;
        int result = 2;
        int left = 0;
        int diff = At(nums, 1, reverse) - At(nums, 0, reverse);

        for (int right = 2; right < n; right++)
        {
            int curr = At(nums, right, reverse) - At(nums, right - 1, reverse);
            if (curr == diff)
            {
                result = Math.Max(result, right - left + 1);
                continue;
            }

            int r = right;
            while (r + 1 < n)
            {
                int prev = r != right
                    ? At(nums, r, reverse)
                    : At(nums, right - 1, reverse) + diff;
                if (At(nums, r + 1, reverse) - prev != diff)
                {
                    break;
                }
                r++;
            }

            result = Math.Max(result, r - left + 1);
            left = right - 1;
            diff = curr;
        }

        return result;
    }

    private static int At(int[] nums, int i, bool reverse)
    {
        return reverse ? nums[nums.Length - 1 - i] : nums[i];
    }
}
