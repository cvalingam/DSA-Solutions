// Approach: A strictly increasing then strictly decreasing sequence from
// [l, r] holds at most r - l values on each side of a peak, so it is
// impossible when n is more than 2 * (r - l) + 1. The largest sequence in
// dictionary order puts the peak r as early as possible and starts as high as
// possible, so use one value before the peak when the falling side can hold
// the other n - 2 values. Otherwise the falling side takes all r - l values
// below r and the rising side takes the rest. Fill the rising run ending at r,
// then the falling run below r, directly into the result array. The span
// r - l is computed in long so neither it nor 2 * (r - l) can overflow.
// Complexity: O(n) time, O(1) extra space besides the output.
class Solution {
    public int[] bitonicArray(int n, int l, int r) {
        long span = (long) r - l;
        if (n > 2 * span + 1) {
            return new int[] {-1};
        }

        int left;
        int right;
        if (n - 2 <= span) {
            left = 1;
            right = n - 2;
        } else {
            right = (int) span;
            left = n - 1 - right;
        }

        int[] res = new int[n];
        int start = r - left;
        for (int i = 0; i <= left; i++) {
            res[i] = start + i;
        }
        for (int i = 1; i <= right; i++) {
            res[left + i] = r - i;
        }
        return res;
    }
}
