// Approach: Build a suffix automaton for the shorter string. It stores every
// substring of that string in linear space. Then scan the other string and
// keep the longest suffix of the scanned prefix that also occurs in the first
// string. If the next character has a transition, extend the match. Otherwise
// follow suffix links until the character can extend some suffix, or reset the
// match if it cannot. The largest matched length seen during the scan is the
// longest common substring.
// Complexity: O(n + m) time, O(n + m) space.
import java.util.Arrays;

class Solution {
    public int longCommSubstr(String s1, String s2) {
        if (s1.length() > s2.length()) {
            String tmp = s1;
            s1 = s2;
            s2 = tmp;
        }

        int cap = 2 * s1.length() + 2;
        int[] len = new int[cap];
        int[] link = new int[cap];
        int[][] next = new int[cap][128];
        for (int[] row : next) {
            Arrays.fill(row, -1);
        }
        link[0] = -1;
        int size = 1;
        int last = 0;

        for (int i = 0; i < s1.length(); i++) {
            int c = s1.charAt(i);
            int cur = size++;
            len[cur] = len[last] + 1;

            int p = last;
            while (p != -1 && next[p][c] == -1) {
                next[p][c] = cur;
                p = link[p];
            }

            if (p == -1) {
                link[cur] = 0;
            } else {
                int q = next[p][c];
                if (len[p] + 1 == len[q]) {
                    link[cur] = q;
                } else {
                    int clone = size++;
                    len[clone] = len[p] + 1;
                    System.arraycopy(next[q], 0, next[clone], 0, 128);
                    link[clone] = link[q];
                    while (p != -1 && next[p][c] == q) {
                        next[p][c] = clone;
                        p = link[p];
                    }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
        }

        int state = 0;
        int matched = 0;
        int best = 0;
        for (int i = 0; i < s2.length(); i++) {
            int c = s2.charAt(i);
            while (state != 0 && next[state][c] == -1) {
                state = link[state];
                matched = len[state];
            }
            if (next[state][c] != -1) {
                state = next[state][c];
                matched++;
            } else {
                matched = 0;
            }
            if (matched > best) {
                best = matched;
            }
        }

        return best;
    }
}
