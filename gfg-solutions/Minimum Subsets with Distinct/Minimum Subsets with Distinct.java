// Approach: Each subset can hold at most one copy of a value, so a value that
// appears f times needs f different subsets. That many subsets are also enough
// for every other value, since none of them appears more often. The answer is
// therefore the highest frequency of any value in the array. Count frequencies
// in a hash map during one pass and remember the largest count seen.
// Time: O(n)  Space: O(n)
class Solution {
    public int minSubsets(int[] arr) {
        // Pre-size the map for one entry per element to avoid resizing.
        HashMap<Integer, Integer> map = new HashMap<>(arr.length * 4 / 3 + 1);
        int maxFreq = 0;
        for (int num : arr) {
            int freq = map.merge(num, 1, Integer::sum);
            maxFreq = Math.max(maxFreq, freq);
        }
        return maxFreq;
    }
}
