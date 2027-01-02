// Approach: Scan the string once and keep the largest and second largest
// distinct digits, both starting at -1. A digit larger than the current
// maximum moves that maximum into second place. A digit strictly between the
// two updates only the second place. Equal digits change nothing, so repeated
// digits are ignored. The string is read directly, and a digit is converted
// with c - '0'. Returning the second value gives -1 when fewer than two
// distinct digits appear. This is already optimal in time: every character
// may need to be read. The scan uses constant extra space.
// Time: O(n)  Space: O(1)
public class Solution
{
    public int SecondHighest(string s)
    {
        int first = -1;
        int second = -1;

        foreach (char c in s)
        {
            if (c < '0' || c > '9')
            {
                continue;
            }

            int digit = c - '0';
            if (digit > first)
            {
                second = first;
                first = digit;
            }
            else if (digit < first && digit > second)
            {
                second = digit;
            }
        }

        return second;
    }
}
