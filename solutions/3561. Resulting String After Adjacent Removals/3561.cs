// Approach: Stack simulation. Push each character; if it is alphabet-adjacent
// to the top (diff 1, or a/z wrap with diff 25), pop instead. The remaining
// stack is the string after all cascading removals.
// Time: O(n)  Space: O(n)
public class Solution {
    public string ResultingString(string s) {
        char[] stack = new char[s.Length];
        int top = 0;

        foreach (char c in s) {
            if (top > 0) {
                int d = Math.Abs(stack[top - 1] - c);
                if (d == 1 || d == 25) {
                    top--;
                    continue;
                }
            }
            stack[top++] = c;
        }

        return new string(stack, 0, top);
    }
}