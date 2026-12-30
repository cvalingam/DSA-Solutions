// Approach: A string is distinct when it appears only once. Count every string
// first, then walk the array again in the original order and keep the strings
// whose count is 1. Each string has length at most 5 and uses only lowercase
// letters, so it can be packed into one integer. Counting those integers is
// cheaper than hashing the strings themselves. The kth such string is the
// answer. If fewer than k distinct strings exist, return an empty string.
// Time: O(n)  Space: O(n)
using System.Runtime.InteropServices;

public class Solution
{
    public string KthDistinct(string[] arr, int k)
    {
        Dictionary<int, int> count = new Dictionary<int, int>(arr.Length);

        foreach (string a in arr)
        {
            ref int c = ref CollectionsMarshal.GetValueRefOrAddDefault(count, Encode(a), out _);
            c++;
        }

        foreach (string a in arr)
            if (count[Encode(a)] == 1 && --k == 0)
                return a;

        return string.Empty;
    }

    // Each string has length 1 to 5 and uses lowercase letters, so it maps to one
    // integer in base 27 with letters numbered 1 through 26. The encoding is unique.
    private static int Encode(string s)
    {
        int x = 0;
        foreach (char c in s)
            x = x * 27 + (c - 'a' + 1);
        return x;
    }
}
