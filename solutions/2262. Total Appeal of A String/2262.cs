// Approach: Let dp be the total appeal of all substrings ending at index i.
// Extending every substring that ends at i - 1 with s[i] raises its appeal by
// one only when it does not already contain s[i], so it must start after the
// last occurrence of s[i]. Counting the new single character substring too,
// that gives i - lastSeen[s[i]] increases. Add dp to the answer at each index.
// dp is at most 26 * n, so it fits in an int, while the answer needs a long.
// This is already optimal: every character must be read at least once, and the
// only extra storage is a fixed array of 26 positions.
// Time: O(n)  Space: O(1)
public class Solution {
    public long AppealSum(string s) {
        long ans = 0;
        // the total appeal of all substrings ending in the index so far
        int dp = 0;
        int[] lastSeen = new int[26];
        Array.Fill(lastSeen, -1);

        for (int i = 0; i < s.Length; ++i) {
            // the total appeal of all substrings ending in s[i]
            // = the total appeal of all substrings ending in s[i - 1]
            // + the number of substrings ending in s[i] that contain only this s[i]
            int c = s[i] - 'a';
            dp += i - lastSeen[c];
            ans += dp;
            lastSeen[c] = i;
        }

        return ans;
    }
}