// Approach: Put the crossing times in increasing order. The two fastest people
// stay useful for the whole trip, so only those two values need to be kept after
// the order is known. While more than three people remain on the near side, move
// the two slowest people across and choose the cheaper way to bring the torch
// back. One plan sends the fastest person back twice. The other sends the
// fastest person out and lets the second fastest return. When three people are
// left, the usual three person trip finishes the crossing. When two are left,
// they cross together once. The times are distinct and at most 100000, so a
// presence scan orders them in linear time.
// Time: O(n + m)  Space: O(m)
class Solution {
    public int minTime(int[] times) {
        int n = times.length;
        if (n == 1)
            return times[0];

        // Values are distinct and at most 10^5, so counting puts them in order
        // in linear time and writes the sorted order back into times.
        int max = times[0];
        for (int i = 1; i < n; i++)
            if (times[i] > max)
                max = times[i];

        boolean[] seen = new boolean[max + 1];
        for (int time : times)
            seen[time] = true;

        int p = 0;
        for (int v = 1; v <= max; v++)
            if (seen[v])
                times[p++] = v;

        int fastest = times[0];
        int second = times[1];
        long total = 0;
        int i = n - 1;

        // Each step moves the two slowest people and keeps the cheaper return plan.
        // The shared part of both plans is times[i] + fastest.
        while (i >= 3) {
            total += (long) times[i] + fastest + Math.min(2L * second, (long) fastest + times[i - 1]);
            i -= 2;
        }

        if (i == 2)
            total += (long) fastest + second + times[2];
        else
            total += second;

        return (int) total;
    }
}
