// Approach: Scan i from 0 toward the middle and return the first index where
// s[i] equals its mirror s[n - 1 - i]. Odd lengths always hit the center; even
// lengths may find no match.
// Time: O(n)  Space: O(1)
public class Solution {
    public int FirstMatchingIndex(string s) {
        int n = s.Length;
        for (int i = 0; i < (n + 1) / 2; i++) {
            if (s[i] == s[n - 1 - i]) {
                return i;
            }
        }
        return -1;
    }
}