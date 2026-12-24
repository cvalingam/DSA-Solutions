// Approach: Keep a window and a decreasing deque of indices, so the front is
// always the maximum value inside the window. Making every element equal to
// that maximum costs max * length - sum increments. Extend the window to the
// right, and while the cost is more than k, drop elements from the left and
// remove a front index that has left the window. The longest valid window is
// the answer. The deque is an int array, so indices are not boxed. The cost
// can reach about 10^14, so the sum and the product are computed in long.
// Complexity: O(n) time, O(n) extra space.
class Solution {
    public int longestEqualK(int[] arr, int k) {
        int n = arr.length;
        int[] dq = new int[n];
        int head = 0;
        int tail = 0;
        long sum = 0;
        int left = 0;
        int ans = 0;

        for (int right = 0; right < n; right++) {
            sum += arr[right];

            while (head < tail && arr[dq[tail - 1]] <= arr[right]) {
                tail--;
            }
            dq[tail++] = right;

            while ((long) arr[dq[head]] * (right - left + 1) - sum > k) {
                sum -= arr[left];
                if (dq[head] == left) {
                    head++;
                }
                left++;
            }

            ans = Math.max(ans, right - left + 1);
        }

        return ans;
    }
}
