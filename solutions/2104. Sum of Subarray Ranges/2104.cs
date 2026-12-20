// Approach: The sum of subarray ranges is the sum of subarray maximums minus
// the sum of subarray minimums. One left-to-right scan maintains a decreasing
// stack for maximums and an increasing stack for minimums. When an index is
// popped, it is the maximum or minimum of every subarray that starts after its
// previous boundary and ends before the index that popped it. Add that
// contribution immediately, so the previous and next boundary arrays are
// unnecessary. Equal values stay on the stack until a strictly larger or
// smaller value appears, which counts each tied subarray once.
// Time: O(n)  Space: O(n)
public class Solution
{
    public long SubArrayRanges(int[] nums)
    {
        int n = nums.Length;
        int[] maxStack = new int[n];
        int[] minStack = new int[n];
        int maxTop = 0;
        int minTop = 0;
        long ans = 0;

        for (int i = 0; i <= n; i++)
        {
            while (maxTop > 0 && (i == n || nums[maxStack[maxTop - 1]] < nums[i]))
            {
                int mid = maxStack[--maxTop];
                int left = maxTop == 0 ? -1 : maxStack[maxTop - 1];
                ans += (long)nums[mid] * (mid - left) * (i - mid);
            }

            while (minTop > 0 && (i == n || nums[minStack[minTop - 1]] > nums[i]))
            {
                int mid = minStack[--minTop];
                int left = minTop == 0 ? -1 : minStack[minTop - 1];
                ans -= (long)nums[mid] * (mid - left) * (i - mid);
            }

            if (i < n)
            {
                maxStack[maxTop++] = i;
                minStack[minTop++] = i;
            }
        }

        return ans;
    }
}
