// Approach: Precompute a 128x128 ASCII reachability table where every character
// maps to itself plus any given mapping. Slide sub across every valid start in
// s and check each position in O(1), stopping early on the first mismatch.
// Time: O(n * m + |mappings|)  Space: O(1)
public class Solution {
    public bool MatchReplacement(string s, string sub, char[][] mappings) {
        bool[] canMap = new bool[128 * 128];
        for (int c = 0; c < 128; c++) {
            canMap[(c << 7) | c] = true;
        }
        foreach (char[] m in mappings) {
            canMap[(m[0] << 7) | m[1]] = true;
        }

        int n = s.Length, mLen = sub.Length;
        int limit = n - mLen;
        for (int i = 0; i <= limit; i++) {
            int j = 0;
            while (j < mLen && canMap[(sub[j] << 7) | s[i + j]]) {
                j++;
            }
            if (j == mLen) {
                return true;
            }
        }

        return false;
    }
}
