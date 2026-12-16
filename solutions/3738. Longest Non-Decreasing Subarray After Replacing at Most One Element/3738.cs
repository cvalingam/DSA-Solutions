// Approach: Grow a sliding window and record each index where the value drops
// below the previous one. A window is repairable with one replacement only when
// those drops can be covered by changing a single position: no drops; one drop
// that can be bridged by rewriting that index or the index before it; or two
// consecutive drops whose outer values can meet at the middle index. Shrink
// from the left until the window is valid, and keep the longest length seen.
// Time: O(n)  Space: O(1)
public class Solution
{
    public int LongestSubarray(int[] nums)
    {
        int n = nums.Length;
        int ans = 1;
        int left = 0;
        int d1 = -1, d2 = -1, d3 = -1;
        int drops = 0;

        for (int right = 0; right < n; right++)
        {
            if (right > 0 && nums[right] < nums[right - 1])
            {
                if (drops == 0)
                {
                    d1 = right;
                }
                else if (drops == 1)
                {
                    d2 = right;
                }
                else
                {
                    d3 = right;
                }
                drops++;
            }

            while (!CanFix(nums, left, right, drops, d1, d2))
            {
                left++;
                if (drops > 0 && d1 <= left)
                {
                    d1 = d2;
                    d2 = d3;
                    d3 = -1;
                    drops--;
                }
            }

            ans = Math.Max(ans, right - left + 1);
        }

        return ans;
    }

    private static bool CanFix(int[] nums, int left, int right, int drops, int d1, int d2)
    {
        if (drops == 0)
        {
            return true;
        }
        if (drops > 2)
        {
            return false;
        }
        if (drops == 1)
        {
            bool fixDrop = d1 == right || nums[d1 - 1] <= nums[d1 + 1];
            bool fixPrev = d1 - 1 == left || nums[d1 - 2] <= nums[d1];
            return fixDrop || fixPrev;
        }

        return d2 == d1 + 1 && nums[d1 - 1] <= nums[d1 + 1];
    }
}
