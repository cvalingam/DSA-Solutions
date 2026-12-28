// Approach: A position is lit when some bulb on its left or on its right
// reaches it, so two scans over the road are enough. The first scan moves left
// to right, remembers the farthest position reached so far, and marks every
// empty position inside that reach with -1. The second scan moves right to
// left and remembers the smallest position reached by any bulb seen so far. A
// position that is still 0 and lies before that point is dark. Every existing
// bulb lights at least three positions between two dark stretches, so one new
// bulb can never help both of them. A dark stretch of length k therefore needs
// k divided by 3, rounded up. The marks are stored in the input array.
// Time: O(n)  Space: O(1)
public class Solution {
    public int MinLights(int[] lights) {
        int n = lights.Length;

        // Left to right: mark unlit-bulb positions covered by a light on their left as -1.
        int reach = -1;
        for (int i = 0; i < n; i++)
        {
            if (lights[i] > 0)
            {
                reach = Math.Max(reach, i + lights[i]);
            }
            else if (i <= reach)
            {
                lights[i] = -1;
            }
        }

        // Right to left: a position is dark if it is still 0 and no light on its right covers it.
        int left = n, cnt = 0, ans = 0;
        for (int i = n - 1; i >= 0; i--)
        {
            if (lights[i] > 0)
            {
                left = Math.Min(left, i - lights[i]);
            }

            if (lights[i] == 0 && i < left)
            {
                cnt++;
            }
            else
            {
                ans += (cnt + 2) / 3;
                cnt = 0;
            }
        }

        ans += (cnt + 2) / 3;
        return ans;
    }
}
