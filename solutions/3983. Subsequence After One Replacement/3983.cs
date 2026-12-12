// Approach: Keep the earliest end index in t for matching the current prefix of
// s without a replacement (a) and with at most one (b). For each character of
// s, advance both pointers through t: a must land on an exact match, while b
// can either match exactly or take the next index after a (spend the
// replacement). Fail as soon as b runs past t.
// Time: O(|s| + |t|)  Space: O(1)
public class Solution {
    public bool CanMakeSubsequence(string s, string t) {
        int n = s.Length, m = t.Length;
        if (n > m) {
            return false;
        }

        int a = -1, b = -1;
        foreach (char ch in s) {
            while (b + 1 < m && t[b + 1] != ch) {
                b++;
            }
            b = Math.Min(a + 1, b + 1);

            while (a + 1 < m && t[a + 1] != ch) {
                a++;
            }
            a++;

            if (b >= m) {
                return false;
            }
        }

        return true;
    }
}
