// Approach: Search positions in both encoded strings together with the signed
// difference between wildcard characters that one side still has to match.
// A run of digits can be split into several numbers, so every split of that run
// changes the difference by its total. When the difference is zero, matching
// letters must be equal. Otherwise the side that is behind consumes one letter
// against the extra wildcards. Failed states are memoized in dictionaries that
// are created only for position pairs the search actually visits. The possible
// totals of each digit run are computed once, without rebuilding substrings.
// Time: O(n * m * D)  Space: O(n * m * D)
public class Solution
{
    private string s1 = "";
    private string s2 = "";
    private int[][] options1 = Array.Empty<int[]>();
    private int[][] options2 = Array.Empty<int[]>();
    private int[] next1 = Array.Empty<int>();
    private int[] next2 = Array.Empty<int>();
    private Dictionary<int, bool>?[,] memo = new Dictionary<int, bool>?[0, 0];

    public bool PossiblyEquals(string s1, string s2)
    {
        this.s1 = s1;
        this.s2 = s2;
        options1 = BuildOptions(s1, out next1);
        options2 = BuildOptions(s2, out next2);
        memo = new Dictionary<int, bool>?[s1.Length + 1, s2.Length + 1];
        return Search(0, 0, 0);
    }

    private bool Search(int i, int j, int diff)
    {
        var cell = memo[i, j];
        if (cell != null && cell.TryGetValue(diff, out bool cached))
        {
            return cached;
        }

        bool result = false;
        if (i == s1.Length && j == s2.Length)
        {
            result = diff == 0;
        }
        else if (i < s1.Length && char.IsDigit(s1[i]))
        {
            foreach (int num in options1[i])
            {
                if (Search(next1[i], j, diff + num))
                {
                    result = true;
                    break;
                }
            }
        }
        else if (j < s2.Length && char.IsDigit(s2[j]))
        {
            foreach (int num in options2[j])
            {
                if (Search(i, next2[j], diff - num))
                {
                    result = true;
                    break;
                }
            }
        }
        else if (diff > 0)
        {
            if (j < s2.Length)
            {
                result = Search(i, j + 1, diff - 1);
            }
        }
        else if (diff < 0)
        {
            if (i < s1.Length)
            {
                result = Search(i + 1, j, diff + 1);
            }
        }
        else if (i < s1.Length && j < s2.Length && s1[i] == s2[j])
        {
            result = Search(i + 1, j + 1, 0);
        }

        if (!result)
        {
            cell ??= memo[i, j] = new Dictionary<int, bool>();
            cell[diff] = false;
        }
        return result;
    }

    private static int[][] BuildOptions(string s, out int[] next)
    {
        int n = s.Length;
        var options = new int[n][];
        next = new int[n];

        for (int i = 0; i < n; i++)
        {
            if (!char.IsDigit(s[i]))
            {
                continue;
            }

            int end = i;
            while (end < n && char.IsDigit(s[end]))
            {
                end++;
            }

            int len = end - i;
            int whole = 0;
            for (int p = i; p < end; p++)
            {
                whole = whole * 10 + (s[p] - '0');
            }

            var values = new List<int> { whole };
            if (len == 2)
            {
                values.Add((s[i] - '0') + (s[i + 1] - '0'));
            }
            else if (len == 3)
            {
                int a = s[i] - '0';
                int b = s[i + 1] - '0';
                int c = s[i + 2] - '0';
                values.Add(a + (b * 10 + c));
                values.Add((a * 10 + b) + c);
                values.Add(a + b + c);
            }

            var arr = values.ToArray();
            for (int p = i; p < end; p++)
            {
                options[p] = arr;
                next[p] = end;
            }
            i = end - 1;
        }

        return options;
    }
}
