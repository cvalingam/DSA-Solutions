// Approach: Process requests in order with DSU. For a request (u, v), find the
// two current components. If they are already the same, accept it. Otherwise,
// scan the restrictions: if any restricted pair currently lies exactly across
// those two components, the merge is forbidden; otherwise union them.
// Time: O(q * r * alpha(n)) Space: O(n)
class UnionFind
{
    public UnionFind(int n)
    {
        id = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; ++i)
            id[i] = i;
    }

    public void UnionRootsByRank(int i, int j)
    {
        if (i == j)
            return;
        if (rank[i] < rank[j])
        {
            id[i] = j;
        }
        else if (rank[i] > rank[j])
        {
            id[j] = i;
        }
        else
        {
            id[i] = j;
            ++rank[j];
        }
    }

    public int Find(int u)
    {
        return id[u] == u ? u : (id[u] = Find(id[u]));
    }

    private int[] id;
    private int[] rank;
}

class Solution
{
    public bool[] FriendRequests(int n, int[][] restrictions, int[][] requests)
    {
        bool[] ans = new bool[requests.Length];
        UnionFind uf = new UnionFind(n);

        for (int i = 0; i < requests.Length; ++i)
        {
            int pu = uf.Find(requests[i][0]);
            int pv = uf.Find(requests[i][1]);
            bool isValid = true;
            if (pu != pv)
            {
                foreach (int[] restriction in restrictions)
                {
                    int px = uf.Find(restriction[0]);
                    int py = uf.Find(restriction[1]);
                    if ((pu == px && pv == py) || (pu == py && pv == px))
                    {
                        isValid = false;
                        break;
                    }
                }
            }
            ans[i] = isValid;
            if (isValid)
                uf.UnionRootsByRank(pu, pv);
        }

        return ans;
    }
}