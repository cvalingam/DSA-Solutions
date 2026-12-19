// Approach: Walk the words in order and match their characters against s from
// left to right. A mismatch or a word that runs past the end of s means s cannot
// be built from a prefix of words. Return true only when s is fully consumed
// exactly on a word boundary, so a partial last word is rejected. This avoids
// building a concatenated string.
// Time: O(|s|)  Space: O(1)
public class Solution {
    public bool IsPrefixString(string s, string[] words) {
        int pos = 0;
        int n = s.Length;

        foreach (string word in words) {
            for (int i = 0; i < word.Length; i++) {
                if (pos == n || s[pos] != word[i]) {
                    return false;
                }
                pos++;
            }

            if (pos == n) {
                return true;
            }
        }

        return false;
    }
}
