// Approach: The first prefix sum is the first original value. Every later
// prefix sum adds exactly one new original value to the previous prefix sum,
// so that value is presum[i] - presum[i - 1]. The result list is created with
// capacity n so it does not grow and copy its storage while values are added.
// This is already optimal: each prefix sum is read once, and the returned list
// must hold n values.
// Complexity: O(n) time, O(1) extra space besides the output.
import java.util.ArrayList;

class Solution {
    public ArrayList<Integer> decodeArray(int[] presum) {
        int n = presum.length;
        ArrayList<Integer> res = new ArrayList<>(n);

        res.add(presum[0]);
        for (int i = 1; i < n; i++) {
            res.add(presum[i] - presum[i - 1]);
        }

        return res;
    }
}
