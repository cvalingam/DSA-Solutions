// Approach: Count each lowercase letter in an array of 26. If at most k
// distinct letters are present, no deletion is needed. Otherwise remove the
// distinct letters with the smallest frequencies, because deleting a letter
// entirely costs all of its occurrences. Frequencies are at most the string
// length, so group them by frequency and remove groups from the smallest
// frequency upward. This avoids a dictionary, a list, sorting, and LINQ.
// Time: O(n + 26)  Space: O(1)
public class Solution
{
    public int MinDeletion(string s, int k)
    {
        int[] count = new int[26];
        foreach (char c in s)
        {
            count[c - 'a']++;
        }

        int distinct = 0;
        int[] byFrequency = new int[s.Length + 1];
        for (int i = 0; i < 26; i++)
        {
            if (count[i] > 0)
            {
                distinct++;
                byFrequency[count[i]]++;
            }
        }

        if (distinct <= k)
        {
            return 0;
        }

        int remove = distinct - k;
        int deletions = 0;
        for (int freq = 1; freq < byFrequency.Length && remove > 0; freq++)
        {
            int take = Math.Min(remove, byFrequency[freq]);
            deletions += take * freq;
            remove -= take;
        }

        return deletions;
    }
}
