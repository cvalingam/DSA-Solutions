// Approach: Map each distinct value in nums to its index. For each operation
// [oldVal, newVal], update nums[index] in place, move the index entry from
// oldVal to newVal, and return nums.
// Time: O(n + m)  Space: O(n)
public class Solution {
    public int[] ArrayChange(int[] nums, int[][] operations) {
        var indexOf = new Dictionary<int, int>(nums.Length);
        for (int i = 0; i < nums.Length; i++) {
            indexOf[nums[i]] = i;
        }

        foreach (int[] op in operations) {
            int oldVal = op[0];
            int newVal = op[1];
            int idx = indexOf[oldVal];
            nums[idx] = newVal;
            indexOf.Remove(oldVal);
            indexOf[newVal] = idx;
        }

        return nums;
    }
}
