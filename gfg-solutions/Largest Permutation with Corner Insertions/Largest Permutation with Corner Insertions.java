// Approach: Take the values in order and place each one at the front when it is
// at least the current front, otherwise at the back. The front is always the
// largest value so far, so this keeps the sequence lexicographically largest.
// One buffer holds both groups: front values fill it from the right end moving
// left, and back values fill it from the left end moving right. The front
// values then already read in their final order, so no reversal is needed.
// Copy the front group first, then the back group, into a pre-sized list.
// Complexity: O(n) time, O(n) extra space.
import java.util.ArrayList;

class Solution {
    public ArrayList<Integer> largestPermutation(int[] arr) {
        int n = arr.length;
        int[] buffer = new int[n];
        int frontStart = n;
        int backEnd = 0;
        int front = Integer.MIN_VALUE;

        for (int x : arr) {
            if (x >= front) {
                front = x;
                buffer[--frontStart] = x;
            } else {
                buffer[backEnd++] = x;
            }
        }

        ArrayList<Integer> result = new ArrayList<>(n);
        for (int i = frontStart; i < n; i++) {
            result.add(buffer[i]);
        }
        for (int i = 0; i < backEnd; i++) {
            result.add(buffer[i]);
        }

        return result;
    }
}
