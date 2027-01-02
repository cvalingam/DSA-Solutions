// Approach: Count the subarrays in one scan. start is the index just after the
// last value greater than r, so every subarray ending at the current index and
// starting at or after start has maximum at most r. valid is how many of those
// subarrays also have maximum at least l. A value above r clears the window. A
// value inside [l, r] makes every start from start through the current index
// valid. A value below l leaves the previous valid count unchanged, because
// the new element does not raise the maximum. Add valid for every ending
// index. The largest answer is n * (n + 1) / 2 with n at most 50000, which
// fits in an int.
// Complexity: O(n) time, O(1) extra space.
class Solution {
    public int countSubarrays(int[] arr, int l, int r) {
        int count = 0;
        int valid = 0;
        int start = 0;

        for (int j = 0; j < arr.length; j++) {
            int x = arr[j];
            if (x > r) {
                valid = 0;
                start = j + 1;
            } else if (x >= l) {
                valid = j - start + 1;
            }
            count += valid;
        }

        return count;
    }
}
