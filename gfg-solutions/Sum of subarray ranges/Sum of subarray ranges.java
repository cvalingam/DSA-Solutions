// Approach: Group the subarrays by the index where they end. For each index,
// keep the sum of the maximums and the sum of the minimums of all subarrays
// ending there. Their difference is the sum of the ranges for that index. Two
// monotonic stacks keep both sums current. When the new value pops an index,
// that index was the minimum or maximum for a block of starting positions, so
// its share is subtracted and the new value takes over the block. Each index is
// pushed and popped at most once per stack, so a single pass is enough.
// Time: O(n)  Space: O(n)
class Solution {
    public int subarrayRanges(int[] arr) {
        int n = arr.length;

        // Index stacks: values increase in minStack and decrease in maxStack.
        int[] minStack = new int[n];
        int[] maxStack = new int[n];
        int minTop = -1, maxTop = -1;

        // Sum of minimums / maximums of all subarrays ending at the current index.
        long minSum = 0, maxSum = 0;
        long res = 0;

        for (int i = 0; i < n; i++) {
            // Each popped element was the minimum for (j - prev) start positions; arr[i] takes them over.
            while (minTop >= 0 && arr[minStack[minTop]] >= arr[i]) {
                int j = minStack[minTop--];
                int prev = minTop >= 0 ? minStack[minTop] : -1;
                minSum -= (long) arr[j] * (j - prev);
            }
            int prevSmaller = minTop >= 0 ? minStack[minTop] : -1;
            minSum += (long) arr[i] * (i - prevSmaller);
            minStack[++minTop] = i;

            // Same idea for maximums.
            while (maxTop >= 0 && arr[maxStack[maxTop]] <= arr[i]) {
                int j = maxStack[maxTop--];
                int prev = maxTop >= 0 ? maxStack[maxTop] : -1;
                maxSum -= (long) arr[j] * (j - prev);
            }
            int prevGreater = maxTop >= 0 ? maxStack[maxTop] : -1;
            maxSum += (long) arr[i] * (i - prevGreater);
            maxStack[++maxTop] = i;

            res += maxSum - minSum;
        }

        // The problem guarantees the result fits in a 32-bit integer, so we cast back.
        return (int) res;
    }
}
