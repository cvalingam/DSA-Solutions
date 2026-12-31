// Approach: In a star graph the center is the only node that belongs to every
// edge. Any two edges therefore share exactly one node, and that node is the
// center. Compare the first endpoint of the first edge with both endpoints of
// the second edge. If it matches either one, it is the center. Otherwise the
// other endpoint of the first edge is the center. No other edge needs to be
// read.
// Time: O(1)  Space: O(1)

public class Solution
{
    public int FindCenter(int[][] edges)
    {
        return (edges[0][0] == edges[1][0] || edges[0][0] == edges[1][1])
            ? edges[0][0]
            : edges[0][1];
    }
}
