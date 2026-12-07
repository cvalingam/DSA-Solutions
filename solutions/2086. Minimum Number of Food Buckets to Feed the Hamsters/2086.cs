// Approach: Greedy left to right. For an unfed hamster, prefer a bucket on its
// right since it can also feed the hamster two cells ahead; then skip those
// cells. Otherwise use the empty cell on its left, or fail if neither exists.
// Time: O(n)  Space: O(1)
public class Solution {
    public int MinimumBuckets(string hamsters) {
        int n = hamsters.Length;
        int buckets = 0;

        for (int i = 0; i < n; i++) {
            if (hamsters[i] != 'H') {
                continue;
            }

            if (i + 1 < n && hamsters[i + 1] == '.') {
                buckets++;
                i += 2;
            } else if (i > 0 && hamsters[i - 1] == '.') {
                buckets++;
            } else {
                return -1;
            }
        }

        return buckets;
    }
}
