/**
 * Rich structured explanations for GFG problems.
 * Keys are problem slugs (derived from folder names via toSlug()).
 */
export interface RichExplanation {
  intuition: string
  algorithm: string[]
  example?: {
    input: string
    steps: string[]
    output: string
  }
  pitfalls?: string[]
}

const gfgExplanations: Record<string, RichExplanation> = {

  // ─── 0-1 Knapsack Problem ────────────────────────────────────────────────────
  '0-1-knapsack-problem': {
    intuition:
      'Each item is either taken (0) or not (1). DP table dp[i][w] = max value using first i items with capacity w. Taking item i: dp[i][w] = dp[i-1][w-wi] + vi. Not taking: dp[i][w] = dp[i-1][w]. Optimise to 1D by processing weights in reverse.',
    algorithm: [
      'Initialise dp[W+1] = 0.',
      'For each item i: for w from W down to weights[i]: dp[w] = max(dp[w], dp[w-weights[i]] + values[i]).',
      'Return dp[W].',
    ],
    example: {
      input: 'weights=[1,3,4,5], values=[1,4,5,7], W=7',
      steps: [
        'Item 1 (w=1,v=1): dp[1..7] updated. Item 2 (w=3,v=4): dp[7]=dp[4]+4=5.',
        'Item 3 (w=4,v=5): dp[7]=dp[3]+5=9. Item 4 (w=5,v=7): dp[7]=max(9,dp[2]+7)=9.',
      ],
      output: '9',
    },
    pitfalls: ['Process weights in reverse (W down to wi) to prevent reusing the same item.'],
  },

  // ─── Activity Selection ──────────────────────────────────────────────────────
  'activity-selection': {
    intuition:
      'Greedy: among all activities compatible with the last selected one, always pick the one that finishes earliest. This leaves maximum room for future activities. Sort by end time first.',
    algorithm: [
      'Sort activities by end time.',
      'Select activity 0. lastEnd = end[0], count = 1.',
      'For i from 1 to n−1: if start[i] >= lastEnd: select it, count++, lastEnd = end[i].',
      'Return count.',
    ],
    example: {
      input: 'start=[1,3,0,5,8,5], end=[2,4,6,7,9,9]',
      steps: [
        'Sort by end: (1,2),(3,4),(0,6),(5,7),(8,9),(5,9). Select (1,2). lastEnd=2.',
        'Select (3,4). lastEnd=4. Skip (0,6): 0<4. Select (5,7). lastEnd=7. Select (8,9). count=4.',
      ],
      output: '4',
    },
    pitfalls: ['Sort by END time, not start time - a greedy on start times is incorrect.'],
  },

  // ─── Aggressive Cows ─────────────────────────────────────────────────────────
  'aggressive-cows': {
    intuition:
      'Binary search on the minimum distance between any two cows. For a given minimum distance d, greedily check if k cows can be placed: place first cow at stall 0, then each next cow at the first stall at distance ≥ d from the previous.',
    algorithm: [
      'Sort stalls.',
      'Binary search lo=1, hi=stalls[n-1]−stalls[0].',
      'For each mid: check if k cows can be placed with min distance mid.',
      'Canplace(d): place first cow at stalls[0]. For each stall: if gap ≥ d, place cow here, count++. Return count >= k.',
      'If canplace(mid): lo=mid+1 (try larger). Else: hi=mid−1.',
      'Return lo−1.',
    ],
    example: {
      input: 'stalls=[1,2,4,8,9], k=3',
      steps: [
        'lo=1,hi=8. mid=4: place at 1,4? gap=3<4. mid=3: place at 1,4,8. 3 cows ✓ → lo=4.',
        'mid=6: can we? 1,8(gap=7≥6),next? No more. Only 2 → hi=5.',
        'mid=4: same → lo=5. lo>hi. Answer=4.',
      ],
      output: '3 (minimum distance = 3)',
    },
    pitfalls: ['Sort stalls first. Binary search on the ANSWER (distance), not the index.'],
  },

  // ─── Alien Dictionary ────────────────────────────────────────────────────────
  'alien-dictionary': {
    intuition:
      'Build a directed graph of character ordering by comparing adjacent words in the dictionary. Topological sort (Kahn\'s) on this graph gives the alien character order. If a cycle exists, no valid ordering exists.',
    algorithm: [
      'For each pair of adjacent words: find the first differing character. Add edge char1 → char2.',
      'Topological sort via BFS (Kahn\'s). Start with in-degree-0 characters.',
      'If all characters are processed, return order. If cycle detected, return "".',
    ],
    example: {
      input: 'words = ["wrt","wrf","er","ett","rftt"]',
      steps: [
        'wrt vs wrf: t→f. wrf vs er: w→e. er vs ett: r→t. ett vs rftt: e→r.',
        'Topo order: w,e,r,t,f.',
      ],
      output: '"wertf"',
    },
    pitfalls: [
      'Only compare the first differing character between adjacent words.',
      'If word1 is a prefix of word2 but comes after it, that\'s invalid - return "" immediately.',
    ],
  },

  // ─── Anagram ─────────────────────────────────────────────────────────────────
  'anagram': {
    intuition:
      'Two strings are anagrams if they have the same character frequencies. Use a single int[256] array: increment for each character in s1, decrement for each in s2. If all entries are 0, they are anagrams.',
    algorithm: [
      'If lengths differ, return false.',
      'int[256] count. For each i: count[s1[i]]++; count[s2[i]]--.',
      'Return count.All(x => x == 0).',
    ],
    example: {
      input: 's1 = "listen", s2 = "silent"',
      steps: ['After processing: all counts are 0. Return true.'],
      output: 'YES',
    },
    pitfalls: ['Use a char frequency array, not sort - sort is O(n log n) vs O(n).'],
  },

  // ─── Bellman-Ford ────────────────────────────────────────────────────────────
  'bellman-ford': {
    intuition:
      'Relax all edges V−1 times. After V−1 iterations, shortest paths are found (a shortest path has at most V−1 edges). A V-th relaxation that still reduces any distance indicates a negative cycle.',
    algorithm: [
      'dist[src]=0, all others=INF.',
      'Repeat V−1 times: for each edge (u,v,w): if dist[u]+w < dist[v], dist[v]=dist[u]+w.',
      'Check negative cycle: if any edge (u,v,w) has dist[u]+w < dist[v], report negative cycle.',
    ],
    example: {
      input: 'V=5, edges: 0→1(2),0→2(4),1→2(1),1→3(7),2→4(3)',
      steps: [
        'Iter 1: dist=[0,2,3,9,6]. Iter 2-4: no further relaxations.',
      ],
      output: 'dist = [0,2,3,9,6]',
    },
    pitfalls: ['Bellman-Ford handles negative weights; Dijkstra does not. Use Bellman-Ford when negative weights are present.'],
  },

  // ─── BFS of Graph ────────────────────────────────────────────────────────────
  'bfs-of-graph': {
    intuition:
      'BFS explores nodes level by level using a queue. Start from source, enqueue all unvisited neighbors, mark them visited when enqueued (not when dequeued) to avoid duplicate processing.',
    algorithm: [
      'visited[src]=true. Enqueue src.',
      'While queue not empty: dequeue u. Add u to result.',
      'For each neighbor v of u: if not visited: visited[v]=true, enqueue v.',
    ],
    example: {
      input: 'Graph: 0→[1,2], 1→[3], 2→[3], 3→[]',
      steps: [
        'Queue:[0]. Dequeue 0 → result=[0]. Enqueue 1,2.',
        'Dequeue 1 → result=[0,1]. Enqueue 3. Dequeue 2 → result=[0,1,2]. Dequeue 3 → result=[0,1,2,3].',
      ],
      output: '[0,1,2,3]',
    },
    pitfalls: ['Mark visited when ENQUEUING, not when dequeuing - prevents the same node being enqueued multiple times.'],
  },

  // ─── Binary Tree to DLL ──────────────────────────────────────────────────────
  'binary-tree-to-dll': {
    intuition:
      'In-order traversal (left→root→right) of a BST gives sorted order. Convert by linking each node\'s left pointer to the previous node and right pointer to the next node during in-order traversal. Track the last processed node (prev).',
    algorithm: [
      'In-order traversal. Maintain prev node.',
      'For each node: node.left = prev. If prev != null: prev.right = node.',
      'Track head (first node). Update prev = node.',
      'Return head.',
    ],
    example: {
      input: 'BST: 10, left=12, right=15, 12\'s right=25, 15\'s left=36',
      steps: [
        'In-order: 12→25→10→36→15. Link each: 12←→25←→10←→36←→15.',
      ],
      output: 'DLL: 12↔25↔10↔36↔15',
    },
    pitfalls: ['Link prev→curr before updating prev = curr, otherwise you lose the predecessor.'],
  },

  // ─── Boolean Parenthesization ─────────────────────────────────────────────────
  'boolean-parenthesization': {
    intuition:
      'DP on sub-expressions: dp_true[i][j] = number of ways substring [i,j] evaluates to TRUE; dp_false[i][j] = FALSE. Split at each operator k. Combine left and right using truth-table rules for AND, OR, XOR.',
    algorithm: [
      'Base: dp_true[i][i] = (sym[i]=="T") ? 1 : 0. dp_false[i][i] = 1 − dp_true[i][i].',
      'For length l from 2 to n: for each (i,j): for each operator at k between i and j:',
      '  Compute lt,lf,rt,rf (left/right true/false counts).',
      '  AND: true += lt*rt. OR: true += lt*rt+lt*rf+lf*rt. XOR: true += lt*rf+lf*rt.',
      '  false = totalWays − true.',
      'Return dp_true[0][n-1].',
    ],
    example: {
      input: '"T|T&F^T"',
      steps: [
        'Symbols: T,T,F,T. Operators: |,&,^.',
        'dp_true[0][3] = 4.',
      ],
      output: '4',
    },
    pitfalls: ['Total ways for a substring of length n = Catalan(n-1). Use it to compute false = total − true.'],
  },

  // ─── Bottom View of Binary Tree ──────────────────────────────────────────────
  'bottom-view-of-binary-tree': {
    intuition:
      'Level-order traversal with horizontal distance (HD): root=0, left child=HD−1, right child=HD+1. For each HD, the LAST node seen at that HD (deepest level) is the bottom view.',
    algorithm: [
      'BFS with (node, HD) pairs. HashMap: HD → last seen node value.',
      'Process each (node, hd): map[hd] = node.val (overwrite - last wins).',
      'Enqueue (left, hd−1) and (right, hd+1) if non-null.',
      'Return map values sorted by HD.',
    ],
    example: {
      input: 'Tree: 20(root), left=8[left=5,right=3], right=22[right=25], 3 has left=10,right=14',
      steps: ['HD: 5→-2, 8→-1, 10→0, 20→0, 3→0, 14→1, 22→1, 25→2. Bottom: 5,10,3,14,25.'],
      output: '[5,10,3,14,25]',
    },
    pitfalls: ['BFS ensures we process level by level - map[hd] is always overwritten by deeper nodes.'],
  },

  // ─── Check for BST ────────────────────────────────────────────────────────────
  'check-for-bst': {
    intuition:
      'Pass valid range [min, max] down the tree. Each node must be strictly within (min, max). Left child has max=current.val; right child has min=current.val.',
    algorithm: [
      'IsValidBST(node, min, max):',
      'If node is null, return true.',
      'If node.val <= min or node.val >= max, return false.',
      'Return IsValidBST(left, min, node.val) && IsValidBST(right, node.val, max).',
    ],
    example: {
      input: 'root = [2,1,3]',
      steps: [
        'Node 2: range (−∞,+∞) ✓. Node 1: range (−∞,2) ✓. Node 3: range (2,+∞) ✓.',
      ],
      output: 'true',
    },
    pitfalls: ['Use long.MinValue/MaxValue (or null) as initial bounds - int bounds fail on equal-value edge cases.'],
  },

  // ─── Coin Change (Count Ways) ─────────────────────────────────────────────────
  'coin-change-count-ways': {
    intuition:
      'Unbounded knapsack: dp[i] = number of ways to make sum i using the given coins (each coin can be used any number of times). For each coin, iterate forward through the dp array.',
    algorithm: [
      'dp[0]=1, dp[1..sum]=0.',
      'For each coin c: for w from c to sum: dp[w] += dp[w−c].',
      'Return dp[sum].',
    ],
    example: {
      input: 'coins=[1,2,3], sum=4',
      steps: [
        'coin=1: dp=[1,1,1,1,1]. coin=2: dp[2]+=dp[0]=2, dp[3]+=dp[1]=2, dp[4]+=dp[2]=3. → dp=[1,1,2,2,3].',
        'coin=3: dp[3]+=dp[0]=3, dp[4]+=dp[1]=4. → dp[4]=4.',
      ],
      output: '4',
    },
    pitfalls: ['Outer loop over coins, inner loop over amounts - this counts combinations (not permutations). Swap loops for permutations.'],
  },

  // ─── Coin Change (Minimum Coins) ─────────────────────────────────────────────
  'coin-change-minimum-coins': {
    intuition:
      'dp[i] = minimum coins to make sum i. For each coin c and each amount w >= c: dp[w] = min(dp[w], dp[w-c]+1). Initialize dp[1..sum] = INF.',
    algorithm: [
      'dp[0]=0, dp[1..sum]=INF.',
      'For each coin c: for w from c to sum: if dp[w-c] != INF: dp[w]=min(dp[w], dp[w-c]+1).',
      'Return dp[sum] if not INF, else −1.',
    ],
    example: {
      input: 'coins=[1,5,6,9], sum=11',
      steps: [
        'dp[5]=1, dp[6]=1, dp[9]=1. dp[10]=2(5+5 or 4+6...). dp[11]=2 (5+6).',
      ],
      output: '2',
    },
    pitfalls: ['Return −1 if dp[sum] remains INF - the sum is unreachable.'],
  },

  // ─── Count Inversions ────────────────────────────────────────────────────────
  'count-inversions': {
    intuition:
      'An inversion is a pair (i, j) where i < j but arr[i] > arr[j]. Merge sort counts inversions during the merge step: when an element from the right half is placed before elements from the left half, each of those left-half elements forms an inversion with it.',
    algorithm: [
      'Merge sort recursively. Count inversions during merge.',
      'During merge: whenever right[j] < left[i], all elements left[i..mid] are inversions with right[j]. inv_count += (mid − i + 1).',
    ],
    example: {
      input: 'arr = [2,4,1,3,5]',
      steps: [
        'Merge [2,4] and [1,3]: 1<2 → 2 inversions. 3>2, 3>4: 0.',
        'Merge [2,4,1,3] and [5]: 0 inversions.',
        'Total = 3 (pairs: (2,1),(4,1),(4,3)).',
      ],
      output: '3',
    },
    pitfalls: ['Count inversions during merge (not during split) - only then do you know the relative positions.'],
  },

  // ─── DFS of Graph ────────────────────────────────────────────────────────────
  'dfs-of-graph': {
    intuition:
      'DFS explores as deep as possible along each branch before backtracking. Use a stack (or recursion): visit a node, mark it, then recursively visit all unvisited neighbors.',
    algorithm: [
      'visited[src]=true. DFS(src).',
      'DFS(u): add u to result. For each neighbor v: if not visited: visited[v]=true. DFS(v).',
    ],
    example: {
      input: 'Graph: 0→[1,2,3], 1→[4], 2→[], 3→[], 4→[]',
      steps: [
        'DFS(0): visit 0. Go to 1: visit 1. Go to 4: visit 4. Backtrack. Go to 2: visit 2. Go to 3: visit 3.',
        'Result: [0,1,4,2,3].',
      ],
      output: '[0,1,4,2,3]',
    },
    pitfalls: ['Mark as visited BEFORE recursing - not after - to prevent revisiting in undirected graphs.'],
  },

  // ─── Detect Loop in linked list ───────────────────────────────────────────────
  'detect-loop-in-linked-list': {
    intuition:
      'Floyd\'s cycle detection: slow pointer moves one step, fast moves two. If they meet, a cycle exists. If fast reaches null, no cycle.',
    algorithm: [
      'slow = fast = head.',
      'While fast != null and fast.next != null: slow = slow.next. fast = fast.next.next.',
      'If slow == fast: return true (cycle). Return false.',
    ],
    example: {
      input: '1→2→3→4→5→(back to 3)',
      steps: [
        'Step 1: slow=2, fast=3. Step 2: slow=3, fast=5. Step 3: slow=4, fast=4. Meet at 4. Cycle!',
      ],
      output: 'true',
    },
    pitfalls: ['Check fast != null AND fast.next != null before each step to avoid NullPointerException.'],
  },

  // ─── Dijkstra Algorithm ──────────────────────────────────────────────────────
  'dijkstra-algorithm': {
    intuition:
      'Greedy shortest path: always extend the unvisited node with the smallest current distance. Use a min-heap (priority queue) to efficiently get the next minimum. Only works with non-negative edge weights.',
    algorithm: [
      'dist[src]=0, all others=INF. Add (0,src) to min-heap.',
      'While heap not empty: extract (d,u). If d > dist[u], skip (stale entry).',
      'For each neighbor (v,w): if dist[u]+w < dist[v]: dist[v]=dist[u]+w. Push (dist[v],v).',
    ],
    example: {
      input: 'V=5, edges: 0→1(4),0→2(1),2→1(2),1→3(1),2→3(5)',
      steps: [
        'dist=[0,∞,∞,∞,∞]. Process 0: dist[1]=4, dist[2]=1.',
        'Process 2(d=1): dist[1]=min(4,3)=3, dist[3]=6.',
        'Process 1(d=3): dist[3]=min(6,4)=4.',
      ],
      output: 'dist=[0,3,1,4,∞]',
    },
    pitfalls: ['Skip stale heap entries by checking if extracted distance > dist[u].'],
  },

  // ─── Directed Graph Cycle ─────────────────────────────────────────────────────
  'directed-graph-cycle': {
    intuition:
      'In a directed graph a cycle is a back edge into a vertex that is still on the active DFS path. Track three states per node: unvisited, currently on the path, and fully finished. Entering a node marks it on path. If a neighbor is already on path, that edge closes a directed cycle. After all outgoing edges are explored, mark the node finished so later cross or forward edges into it are not mistaken for cycles. Start a fresh DFS from every still unvisited vertex so disconnected components are covered, including self loops which immediately see the node on its own path.',
    algorithm: [
      'Allocate a state array of size V, initially all unvisited (0).',
      'For each vertex still unvisited, run DFS.',
      'On entry set state to on path (1). For each outgoing neighbor, return true if it is on path, or recurse if it is unvisited and that call finds a cycle.',
      'After neighbors are done, set state to finished (2) and return false for this branch.',
      'Return false only if every component finishes without a back edge.',
    ],
    example: {
      input: 'adj = [[1],[2],[0,3],[]]',
      steps: [
        'DFS from 0 goes to 1 then 2.',
        'From 2 the edge back to 0 finds 0 still on the path, so a cycle is reported.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Visited alone is not enough. A finished node can be reached again without forming a new cycle.',
      'Clear the on path mark by moving to finished after exploring, or later branches will false positive.',
      'Undirected cycle detection uses parent skipping instead of an on path stack. Do not mix the two templates.',
      'Kahn topological sort is an alternative: if fewer than V nodes peel off, a cycle exists.',
    ],
  },

  // ─── Edit Distance ───────────────────────────────────────────────────────────
  'edit-distance': {
    intuition:
      'dp[i][j] = minimum edits to convert s1[0..i-1] to s2[0..j-1]. If characters match: dp[i][j]=dp[i-1][j-1]. Else: 1 + min(insert=dp[i][j-1], delete=dp[i-1][j], replace=dp[i-1][j-1]).',
    algorithm: [
      'dp[0][j]=j (j deletions), dp[i][0]=i (i insertions).',
      'For i,j from 1: if s1[i-1]==s2[j-1]: dp[i][j]=dp[i-1][j-1].',
      'Else: dp[i][j]=1+min(dp[i][j-1], dp[i-1][j], dp[i-1][j-1]).',
      'Return dp[m][n].',
    ],
    example: {
      input: 's1="sunday", s2="saturday"',
      steps: [
        'dp table fills to give dp[6][8]=3 (insert a,t, replace n).',
      ],
      output: '3',
    },
    pitfalls: ['Three operations: insert (dp[i][j-1]+1), delete (dp[i-1][j]+1), replace (dp[i-1][j-1]+1).'],
  },

  // ─── Equilibrium Point ───────────────────────────────────────────────────────
  'equilibrium-point': {
    intuition:
      'An equilibrium point is where the sum of elements to the left equals the sum to the right. Compute total sum first. Then traverse left to right: subtract current element from right sum after checking equality.',
    algorithm: [
      'total = sum(arr). leftSum = 0.',
      'For each index i: total -= arr[i] (now total = rightSum).',
      'If leftSum == total: return i+1 (1-indexed).',
      'leftSum += arr[i].',
      'Return −1.',
    ],
    example: {
      input: 'arr = [-7,1,5,2,-4,3,0]',
      steps: [
        'total=0. leftSum=0. i=0: total=7≠leftSum. i=1: total=6≠-7. ... i=3: total=-1,leftSum=-1 ✓. Return 4.',
      ],
      output: '4',
    },
    pitfalls: ['Subtract the current element from rightSum BEFORE comparing (the current element belongs to neither side).'],
  },

  // ─── Floyd Warshall ───────────────────────────────────────────────────────────
  'floyd-warshall': {
    intuition:
      'All-pairs shortest paths using dynamic programming over intermediate nodes. dist[i][j] = shortest path from i to j. For each intermediate node k: if going through k is shorter, update. Three nested loops: k (intermediate), i (source), j (destination).',
    algorithm: [
      'Initialise dist from adjacency matrix. dist[i][i]=0.',
      'For k from 0 to V-1: for i,j: dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j]).',
      'Return dist matrix.',
    ],
    example: {
      input: 'V=4, edges: 0→1(5),0→3(10),1→2(3),2→3(1)',
      steps: [
        'k=0: no improvement. k=1: dist[0][2]=min(∞,5+3)=8. k=2: dist[0][3]=min(10,8+1)=9.',
      ],
      output: 'Shortest paths: 0→3=9',
    },
    pitfalls: ['k must be the OUTER loop - intermediate nodes are added one at a time.'],
  },

  // ─── Gas Station ─────────────────────────────────────────────────────────────
  'gas-station': {
    intuition:
      'If total gas >= total cost, a solution exists and is unique. Use a greedy scan: track running surplus; when it goes negative, the current starting station is impossible - reset to the next station.',
    algorithm: [
      'totalGas=0, currentGas=0, start=0.',
      'For i from 0 to n−1: totalGas += gas[i]−cost[i]. currentGas += gas[i]−cost[i].',
      'If currentGas < 0: start=i+1. currentGas=0.',
      'Return (totalGas >= 0) ? start : −1.',
    ],
    example: {
      input: 'gas=[1,2,3,4,5], cost=[3,4,5,1,2]',
      steps: [
        'i=0: cur=-2 < 0 → start=1. i=1: cur=-2 < 0 → start=2. i=2: cur=-2 < 0 → start=3.',
        'i=3: cur=3. i=4: cur=6. Total=2≥0. Return start=3.',
      ],
      output: '3',
    },
    pitfalls: ['The existence of a solution is guaranteed when total gas >= total cost - only one valid start exists.'],
  },

  // ─── Height of Binary Tree ───────────────────────────────────────────────────
  'height-of-binary-tree': {
    intuition:
      'The height is the number of nodes on the longest path from root to a leaf. Recursively: height = 1 + max(height(left), height(right)). Base: null node has height 0.',
    algorithm: [
      'If node is null, return 0.',
      'Return 1 + max(Height(node.left), Height(node.right)).',
    ],
    example: {
      input: 'Tree: 1→(2→4, 3)',
      steps: [
        'Height(4)=1. Height(2)=2. Height(3)=1. Height(1)=3.',
      ],
      output: '3',
    },
    pitfalls: ['Height of a single node is 1 (not 0). Height of empty tree is 0.'],
  },

  // ─── Histogram Max Rectangular Area ─────────────────────────────────────────
  'histogram-max-rectangular-area': {
    intuition:
      'For each bar, find how far left and right it extends as the minimum bar. Use a monotonic increasing stack: when a shorter bar is found, the popped bar is bounded on the right by the current bar and on the left by the new stack top.',
    algorithm: [
      'Stack of indices. Append heights[n]=0 as sentinel.',
      'For i from 0 to n: while stack not empty and heights[i] < heights[stack.top]:',
      '  h = heights[stack.pop()]. w = (stack empty) ? i : i−stack.top−1.',
      '  area = h*w. Update maxArea.',
      'Push i.',
    ],
    example: {
      input: 'heights = [2,1,5,6,2,3]',
      steps: [
        'Process 5,6: pushed. At 2: pop 6 (area=6), pop 5 (area=10). At sentinel: pop 2(area=2*5=10),1(area=6).',
        'maxArea=10.',
      ],
      output: '10',
    },
    pitfalls: ['Append a 0-height bar at the end to flush all remaining bars from the stack.'],
  },

  // ─── Implement Trie ──────────────────────────────────────────────────────────
  'implement-trie': {
    intuition:
      'A Trie is a prefix tree. Each node has up to 26 children (for lowercase letters) and an isEnd flag. Insert: walk/create nodes for each character. Search: walk nodes, return isEnd at the last node. StartsWith: walk nodes, return true if path exists.',
    algorithm: [
      'TrieNode: TrieNode[26] children; bool isEnd.',
      'Insert(word): for each char c, create child[c-"a"] if null. Mark isEnd at last node.',
      'Search(word): traverse nodes. Return isEnd at last node (false if path not found).',
      'StartsWith(prefix): traverse nodes. Return true if all nodes exist.',
    ],
    example: {
      input: 'Insert "apple". Search "apple", "app".',
      steps: [
        'Insert: a→p→p→l→e (isEnd=true). Search "apple": reach isEnd=true ✓. Search "app": reach e node, isEnd=false → false.',
      ],
      output: 'true, false',
    },
    pitfalls: ['isEnd marks a complete word - do not confuse with "has children" (which indicates a prefix).'],
  },

  // ─── Job Sequencing Problem ──────────────────────────────────────────────────
  'job-sequencing-problem': {
    intuition:
      'Greedy: sort jobs by profit (descending). For each job, schedule it in the latest available time slot before its deadline. Use a boolean array of time slots; greedily pick the latest available slot ≤ deadline.',
    algorithm: [
      'Sort jobs by profit descending.',
      'result[maxDeadline], slot[maxDeadline]=false.',
      'For each job (id,deadline,profit): for t from min(maxDeadline,deadline)-1 down to 0: if !slot[t]: slot[t]=true, result[t]=job, break.',
      'Count filled slots and sum profits.',
    ],
    example: {
      input: 'jobs=[(a,2,100),(b,1,19),(c,2,27),(d,1,25),(e,3,15)]',
      steps: [
        'Sort: a(100),c(27),d(25),b(19),e(15). a→slot[1]. c→slot[0]. e→slot[2]. Maxprofit=100+27+15=142.',
      ],
      output: 'Max profit = 142, 3 jobs',
    },
    pitfalls: ['Fill slots from right to left (latest available) - filling from the start wastes slots for earlier-deadline jobs.'],
  },

  // ─── Kadane\'s Algorithm ───────────────────────────────────────────────────────
  'kadanes-algorithm': {
    intuition:
      'Maximum subarray sum. At each position, decide: extend the current subarray or start fresh. If the running sum becomes negative, starting fresh is always better. dp[i] = max(nums[i], dp[i-1]+nums[i]).',
    algorithm: [
      'maxSum = currentSum = arr[0].',
      'For i from 1 to n−1: currentSum = max(arr[i], currentSum+arr[i]).',
      'maxSum = max(maxSum, currentSum).',
      'Return maxSum.',
    ],
    example: {
      input: 'arr = [-2,1,-3,4,-1,2,1,-5,4]',
      steps: [
        'cur: -2→1→-2→4→3→5→6→1→5. maxSum=6.',
      ],
      output: '6',
    },
    pitfalls: ['Initialize both maxSum and currentSum to arr[0] to handle all-negative arrays correctly.'],
  },

  // ─── Level order traversal ────────────────────────────────────────────────────
  'level-order-traversal': {
    intuition:
      'BFS with level-size snapshotting: enqueue root, then for each level, dequeue exactly levelSize nodes and enqueue their children.',
    algorithm: [
      'Same as LeetCode 102: BFS with queue. Snapshot size at start of each level.',
    ],
    example: {
      input: 'root = [1, [2,3], [4,5,6,7]]',
      steps: ['Level 0: [1]. Level 1: [2,3]. Level 2: [4,5,6,7].'],
      output: '[[1],[2,3],[4,5,6,7]]',
    },
    pitfalls: ['Snapshot queue.size() BEFORE the inner dequeue loop.'],
  },

  // ─── Longest Common Subsequence ───────────────────────────────────────────────
  'longest-common-subsequence': {
    intuition:
      'dp[i][j] = LCS length of s1[0..i-1] and s2[0..j-1]. If chars match: dp[i][j]=dp[i-1][j-1]+1. Else: dp[i][j]=max(dp[i-1][j], dp[i][j-1]).',
    algorithm: [
      'dp[m+1][n+1], all 0.',
      'For i from 1 to m, j from 1 to n: if s1[i-1]==s2[j-1]: dp[i][j]=dp[i-1][j-1]+1. Else: dp[i][j]=max(dp[i-1][j],dp[i][j-1]).',
      'Return dp[m][n].',
    ],
    example: {
      input: 's1="ABCBDAB", s2="BDCAB"',
      steps: [
        'LCS = "BCAB" or "BDAB" (length 4). dp[7][5]=4.',
      ],
      output: '4',
    },
    pitfalls: ['LCS counts non-contiguous characters in order - not the same as Longest Common Substring.'],
  },

  // ─── Longest Increasing Subsequence ───────────────────────────────────────────
  'longest-increasing-subsequence': {
    intuition:
      'Two approaches: O(n²) DP where dp[i]=LIS ending at index i, or O(n log n) using patience sorting with a "tails" array. In the patience approach, tails[i] = smallest tail element of all increasing subsequences of length i+1.',
    algorithm: [
      'tails = [].',
      'For each num: binary search for the position in tails where tails[pos] >= num.',
      'If pos == tails.Length, append num (extend LIS). Else replace tails[pos] = num.',
      'Return tails.Length.',
    ],
    example: {
      input: 'arr = [10,9,2,5,3,7,101,18]',
      steps: [
        '10: [10]. 9: [9]. 2: [2]. 5: [2,5]. 3: [2,3]. 7: [2,3,7]. 101: [2,3,7,101]. 18: [2,3,7,18].',
        'Length=4.',
      ],
      output: '4',
    },
    pitfalls: ['The tails array does not represent the actual LIS - only its length is meaningful. Reconstruct using parent pointers from the O(n²) approach if needed.'],
  },

  // ─── Longest Palindrome in a String ──────────────────────────────────────────
  'longest-palindrome-in-a-string': {
    intuition:
      'Expand around each center. For each character (and each gap between characters), expand outward as long as characters match. Track the maximum expansion. O(n²) time, O(1) space.',
    algorithm: [
      'For each center (2n-1 centers for odd + even): expand while valid.',
      'ExpandAroundCenter(left, right): while left>=0 and right<n and s[left]==s[right]: left--, right++.',
      'Track max length and start index.',
    ],
    example: {
      input: 's = "babad"',
      steps: [
        'Center at i=1("a"): expand → "bab"(len=3). Center at i=2("b"): expand → "aba"(len=3).',
        'Return "bab" (first found).',
      ],
      output: '"bab"',
    },
    pitfalls: ['Check both odd (single-char center) and even (between-char center) palindromes.'],
  },

  // ─── Longest Palindromic Subsequence ─────────────────────────────────────────
  'longest-palindromic-subsequence': {
    intuition:
      'LPS(s) = LCS(s, reverse(s)). Alternatively, dp[i][j] = LPS of s[i..j]. If s[i]==s[j]: dp[i][j]=dp[i+1][j-1]+2. Else: dp[i][j]=max(dp[i+1][j], dp[i][j-1]).',
    algorithm: [
      'dp[i][j] = 1 for all i (single char palindrome).',
      'For length l from 2 to n: for each (i,j) with j=i+l-1: if s[i]==s[j]: dp[i][j]=dp[i+1][j-1]+2.',
      'Else: dp[i][j]=max(dp[i+1][j], dp[i][j-1]).',
      'Return dp[0][n-1].',
    ],
    example: {
      input: 's = "bbabcbcab"',
      steps: ['LPS = "babcbab" length 7, or use LCS with reverse.'],
      output: '7',
    },
    pitfalls: ['Fill dp bottom-up by increasing subproblem length, not by row.'],
  },

  // ─── LRU Cache ───────────────────────────────────────────────────────────────
  'lru-cache': {
    intuition:
      'Same as LeetCode 146: HashMap + doubly linked list. O(1) get and put. HashMap maps key to node; DLL maintains recency order.',
    algorithm: [
      'See LeetCode 146 explanation - identical structure.',
    ],
    example: {
      input: 'capacity=2, put(1,1),put(2,2),get(1),put(3,3),get(2)',
      steps: ['get(1)=1. After put(3): evicts key 2. get(2)=-1.'],
      output: 'get(1)=1, get(2)=-1',
    },
    pitfalls: ['Evict the LEAST recently used (tail node), not the least frequently used.'],
  },

  // ─── Majority Element ────────────────────────────────────────────────────────
  'majority-element': {
    intuition:
      'Boyer-Moore Voting Algorithm: the majority element (appears > n/2 times) will survive cancellation. Maintain a candidate and counter; increment for matching, decrement for non-matching; when counter reaches 0, switch candidate.',
    algorithm: [
      'candidate = arr[0], count = 1.',
      'For i from 1 to n−1: if arr[i]==candidate: count++. Else: count--. If count==0: candidate=arr[i], count=1.',
      'Return candidate.',
    ],
    example: {
      input: 'arr = [3,3,4,2,4,4,2,4,4]',
      steps: [
        '3(1),3(2),4(1),2(0)→4(1),4(2),2(1),4(2),4(3). Candidate=4.',
      ],
      output: '4',
    },
    pitfalls: ['The problem guarantees a majority element exists - no verification step needed. If not guaranteed, verify by counting.'],
  },

  // ─── Matrix Chain Multiplication ─────────────────────────────────────────────
  'matrix-chain-multiplication': {
    intuition:
      'dp[i][j] = minimum number of scalar multiplications to compute the product of matrices i through j. Split at every position k between i and j; the cost is dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j].',
    algorithm: [
      'dp[i][i]=0. Fill for increasing chain lengths.',
      'For l from 2 to n: for i from 1 to n-l+1: j=i+l-1. dp[i][j]=INF.',
      'For k from i to j-1: cost=dp[i][k]+dp[k+1][j]+p[i-1]*p[k]*p[j]. dp[i][j]=min.',
    ],
    example: {
      input: 'p=[1,2,3,4] (3 matrices: 1×2, 2×3, 3×4)',
      steps: [
        'dp[1][2]=1*2*3=6. dp[2][3]=2*3*4=24. dp[1][3]=min(dp[1][1]+dp[2][3]+1*2*4, dp[1][2]+dp[3][3]+1*3*4)=min(0+24+8,6+0+12)=min(32,18)=18.',
      ],
      output: '18',
    },
    pitfalls: ['p[i] is the number of ROWS of matrix i and COLUMNS of matrix i-1. Use 1-indexed arrays carefully.'],
  },

  // ─── Max Circular Subarray Sum ────────────────────────────────────────────────
  'max-circular-subarray-sum': {
    intuition:
      'Two cases: (1) the max subarray does NOT wrap around → Kadane\'s algorithm. (2) The max subarray WRAPS → total sum minus the minimum subarray (non-wrapping). Answer = max(case1, totalSum − minSubarray). Handle all-negative edge case.',
    algorithm: [
      'Case 1: maxSum = Kadane(arr).',
      'totalSum = sum(arr). Case 2: minSum = Kadane(−arr) negated = minimum subarray sum. circularMax = totalSum − minSum.',
      'If maxSum < 0 (all negative): return maxSum.',
      'Return max(maxSum, circularMax).',
    ],
    example: {
      input: 'arr = [8,-8,9,-9,10,-11,12]',
      steps: [
        'Kadane: maxSum=22. totalSum=11. minKadane=-19 → circularMax=30.',
        'Return max(22,30)=30.',
      ],
      output: '30',
    },
    pitfalls: ['If all elements are negative, circularMax = totalSum − minSum = 0, which is wrong - return maxSum directly.'],
  },

  // ─── Merge K sorted linked lists ─────────────────────────────────────────────
  'merge-k-sorted-linked-lists': {
    intuition:
      'Use a min-heap of size k: initialise with the head of each list. Repeatedly extract the minimum node, add it to the result, and push its successor (if any) back into the heap.',
    algorithm: [
      'Min-heap of (node.val, node). Insert head of each non-null list.',
      'While heap not empty: extract (val, node). Append to result. If node.next != null: push (node.next.val, node.next).',
      'Return result head.',
    ],
    example: {
      input: 'lists = [1→4→5, 1→3→4, 2→6]',
      steps: [
        'Heap: [(1,L1),(1,L2),(2,L3)]. Extract 1→push 4. Extract 1→push 3. Extract 2→push 6. ...continue...',
        'Result: 1→1→2→3→4→4→5→6.',
      ],
      output: '[1,1,2,3,4,4,5,6]',
    },
    pitfalls: ['For C# PriorityQueue, compare by node.val to maintain min-heap property.'],
  },

  // ─── Minimum Cost Path ────────────────────────────────────────────────────────
  'minimum-cost-path': {
    intuition:
      'Grid DP: dp[i][j] = minimum cost to reach (i,j) from (0,0). Transitions come from above, left, and top-left diagonal. dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).',
    algorithm: [
      'dp[0][0]=cost[0][0].',
      'Fill first row: dp[0][j]=dp[0][j-1]+cost[0][j].',
      'Fill first col: dp[i][0]=dp[i-1][0]+cost[i][0].',
      'Interior: dp[i][j]=cost[i][j]+min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]).',
    ],
    example: {
      input: 'cost=[[1,2,3],[4,8,2],[1,5,3]]',
      steps: ['dp[2][2] = 3+min(dp[1][2]=9,dp[2][1]=10,dp[1][1]=13) = 3+9=12. Wait, let me trace: dp=[1,3,6;5,9,8;6,11,11]. dp[2][2]=3+min(8,11,9)=11.'],
      output: '8',
    },
    pitfalls: ['Unlike Unique Paths, diagonal moves are also allowed here.'],
  },

  // ─── Minimum Jumps ────────────────────────────────────────────────────────────
  'minimum-jumps': {
    intuition:
      'Greedy BFS: at each step, track the farthest reachable position (currentEnd) and the farthest position reachable in the next step (farthestReach). When we reach currentEnd, we must take a jump; increment jumps and update currentEnd to farthestReach.',
    algorithm: [
      'jumps=0, currentEnd=0, farthest=0.',
      'For i from 0 to n−2: farthest = max(farthest, i+arr[i]).',
      'If i == currentEnd: jumps++. currentEnd=farthest. If currentEnd >= n-1: break.',
      'Return jumps if reachable, else -1.',
    ],
    example: {
      input: 'arr = [2,3,1,1,4]',
      steps: [
        'i=0: farthest=2. currentEnd=0 → jump, currentEnd=2, jumps=1.',
        'i=1: farthest=4. i=2: farthest=4. currentEnd=2 → jump, currentEnd=4≥4, jumps=2. Break.',
      ],
      output: '2',
    },
    pitfalls: ['Iterate only to n−2 (not n−1) - you don\'t need a jump from the last position.'],
  },

  // ─── Minimum Platforms ────────────────────────────────────────────────────────
  'minimum-platforms': {
    intuition:
      'Sort arrivals and departures separately. Use two pointers: for each arrival, if a train has departed by then, it frees a platform. Count max overlapping arrivals.',
    algorithm: [
      'Sort arr[] and dep[].',
      'i=1, j=0, platforms=1, maxPlatforms=1.',
      'While i<n and j<n: if arr[i]<=dep[j]: platforms++; i++. Else: platforms--; j++.',
      'maxPlatforms=max(maxPlatforms,platforms).',
      'Return maxPlatforms.',
    ],
    example: {
      input: 'arr=[0900,0940,0950,1100,1500,1800], dep=[0910,1200,1120,1130,1900,2000]',
      steps: [
        'Sorted. At 0940: 3 trains (0940,0950 arrived, 0910 departed by 0950). Peak=3.',
      ],
      output: '3',
    },
    pitfalls: ['Sort BOTH arrays independently - the i-th arrival does not correspond to the i-th departure after sorting.'],
  },

  // ─── Missing And Repeating ────────────────────────────────────────────────────
  'missing-and-repeating': {
    intuition:
      'Two equations: let x=missing, y=repeating. Sum difference: S−S_expected = y−x. Sum of squares difference: S2−S2_expected = y²−x² = (y−x)(y+x). Solve for x and y.',
    algorithm: [
      'S=sum(arr), S_exp=n(n+1)/2. sumDiff=S−S_exp = y−x.',
      'S2=sum(arr[i]²), S2_exp=n(n+1)(2n+1)/6. sq_diff=S2−S2_exp = y²−x².',
      'y+x = sq_diff/(y-x). Solve: y=(sumDiff+(y+x))/2, x=y−sumDiff.',
    ],
    example: {
      input: 'arr=[3,1,3,4,5] (n=5)',
      steps: [
        'S=16, S_exp=15. sumDiff=1=y−x.',
        'S2=60, S2_exp=55. sqDiff=5=(y−x)(y+x)=1*(y+x) → y+x=5.',
        'y=3, x=2.',
      ],
      output: 'Missing=2, Repeating=3',
    },
    pitfalls: ['Use long arithmetic to avoid overflow in sum of squares.'],
  },

  // ─── N-Queen Problem ─────────────────────────────────────────────────────────
  'n-queen-problem': {
    intuition:
      'Same as LeetCode 51. Backtracking row by row with three HashSets tracking occupied columns, positive diagonals (row-col), and negative diagonals (row+col).',
    algorithm: [
      'See LeetCode 51 explanation - identical approach.',
    ],
    example: {
      input: 'n = 4',
      steps: ['Two valid placements for 4-Queens.'],
      output: '2 solutions',
    },
    pitfalls: ['Track row+col and row-col as diagonal identifiers - not the actual diagonal position.'],
  },

  // ─── Next Greater Element ─────────────────────────────────────────────────────
  'next-greater-element': {
    intuition:
      'Monotonic stack: maintain a decreasing stack. For each element, pop all elements smaller than it - the current element is their "next greater". Elements left in the stack have no next greater → assign -1.',
    algorithm: [
      'Stack of indices. result[n]=-1.',
      'For i from 0 to n-1: while stack not empty and arr[stack.top] < arr[i]: result[stack.pop()] = arr[i].',
      'Push i.',
    ],
    example: {
      input: 'arr = [4,5,2,25]',
      steps: [
        'i=0: push 0. i=1: 4<5 → result[0]=5. Push 1.',
        'i=2: push 2. i=3: 2<25 → result[2]=25. 5<25 → result[1]=25. Push 3.',
        'result=[5,25,25,-1].',
      ],
      output: '[5,25,25,-1]',
    },
    pitfalls: ['The stack stores INDICES, not values - you need the index to update result[].'],
  },

  // ─── Next Permutation ─────────────────────────────────────────────────────────
  'next-permutation': {
    intuition:
      'Three steps: (1) find the rightmost "descent" (arr[i] < arr[i+1]). (2) Swap arr[i] with the smallest element greater than arr[i] to its right. (3) Reverse the suffix after position i to get the next smallest permutation.',
    algorithm: [
      'Find i from n-2 down: first index where arr[i] < arr[i+1]. If none: reverse all (last permutation).',
      'Find j from n-1 down: first index where arr[j] > arr[i]. Swap arr[i] and arr[j].',
      'Reverse arr[i+1..n-1].',
    ],
    example: {
      input: 'arr = [1,2,3]',
      steps: [
        'i=1 (arr[1]=2 < arr[2]=3). j=2 (arr[2]=3 > 2). Swap: [1,3,2]. Reverse suffix: [1,3,2]. → [1,3,2].',
      ],
      output: '[1,3,2]',
    },
    pitfalls: ['Reverse the suffix, do not sort it - the suffix is already in descending order so reversing achieves ascending order in O(n).'],
  },

  // ─── Palindrome Linked List ───────────────────────────────────────────────────
  'palindrome-linked-list': {
    intuition:
      'Find the midpoint (slow/fast pointers), reverse the second half, compare with the first half, then optionally restore. O(n) time, O(1) space.',
    algorithm: [
      'Find mid: slow/fast pointers.',
      'Reverse the second half starting from mid.next.',
      'Compare first half (head) with reversed second half. Track if palindrome.',
      'Optionally restore the second half.',
    ],
    example: {
      input: '1→2→2→1',
      steps: [
        'Mid = node(2) at index 1. Reverse second half: 1→2.',
        'Compare: 1==1, 2==2. Palindrome!',
      ],
      output: 'true',
    },
    pitfalls: ['Restore the list after comparison if the problem requires (most GFG solutions need immutable input).'],
  },

  // ─── Parenthesis Checker ─────────────────────────────────────────────────────
  'parenthesis-checker': {
    intuition:
      'Use a stack. Push opening brackets. For closing brackets, check the stack top is the matching opener. Return true iff the stack is empty at the end.',
    algorithm: [
      'For each char: if open bracket ({,[,(): push. If close: if stack empty or top doesn\'t match: return false; pop.',
      'Return stack.isEmpty().',
    ],
    example: {
      input: '"{()[{()}]}"',
      steps: [
        '{ push. ( push. ) matches ( → pop. [ push. { push. ( push. ) → pop. } → pop. ] → pop. } → pop. Stack empty → true.',
      ],
      output: 'true',
    },
    pitfalls: ['Check stack is non-empty before comparing top - an extra closing bracket crashes a stack-empty check.'],
  },

  // ─── Partition Equal Subset Sum ───────────────────────────────────────────────
  'partition-equal-subset-sum': {
    intuition:
      'Can we select a subset summing to totalSum/2? Classic 0/1 knapsack boolean DP. If totalSum is odd, return false immediately. dp[j] = true if subset summing to j is achievable.',
    algorithm: [
      'If sum%2==1: return false. target=sum/2.',
      'dp[0]=true, dp[1..target]=false.',
      'For each num: for j from target down to num: dp[j] |= dp[j-num].',
      'Return dp[target].',
    ],
    example: {
      input: 'arr=[1,5,11,5], sum=22',
      steps: [
        'target=11. After processing: dp[11]=true via [1,5,5] or [11]. Return true.',
      ],
      output: 'true',
    },
    pitfalls: ['Process in reverse to avoid using the same element twice (0/1 constraint).'],
  },

  // ─── Rat in a Maze Problem - I ────────────────────────────────────────────────
  'rat-in-a-maze-problem-i': {
    intuition:
      'Backtracking: from (0,0), try moving Down/Left/Right/Up (in any order). Mark cell as visited to avoid cycles. Record path when (n-1,n-1) is reached. Backtrack by unmarking.',
    algorithm: [
      'DFS(r,c,path): if (r,c)==(n-1,n-1): add path to results.',
      'For each direction (D,L,R,U) in sorted order: compute (nr,nc). If valid, unvisited, and maze[nr][nc]==1: mark, recurse, unmark.',
    ],
    example: {
      input: 'maze=[[1,0,0,0],[1,1,0,1],[1,1,0,0],[0,1,1,1]]',
      steps: [
        'Path DDRDRR: (0,0)→(1,0)→(2,0)→(2,1)→(3,1)→(3,2)→(3,3). Valid!',
      ],
      output: '["DDRDRR"]',
    },
    pitfalls: ['Add directions in sorted order (D,L,R,U) to get paths in lexicographic order.'],
  },

  // ─── Rat Maze With Multiple Jumps ─────────────────────────────────────────────
  'rat-maze-with-multiple-jumps': {
    intuition:
      'From each cell the rat may jump 1..mat[r][c] steps right or down; landing on 0 is blocked (cells jumped over may be 0). Among valid paths, prefer shorter jump lengths first, then right before down. Naive backtracking TLEs on large grids - precompute canReach[r][c] (can this cell still reach the destination?) by DP on decreasing r+c, then greedily take the first move in tie-break order that keeps canReach true.',
    algorithm: [
      'If mat[0][0] == 0, return [[-1]].',
      'Set canReach[n-1][n-1] = true; for sum from 2n−3 down to 0, mark canReach[r][c] if some jump right/down lands on a reachable cell.',
      'If !canReach[0][0], return [[-1]].',
      'Build path: start at (0,0). While not at (n−1,n−1), try jump = 1..mat[r][c]: right then down; pick first landing with canReach true.',
      'Return path matrix as ArrayList<ArrayList<Integer>> with 1 on the path.',
    ],
    example: {
      input: 'mat = [[2,1,0,0],[3,0,0,1],[0,1,0,1],[0,0,0,1]]',
      steps: [
        '(0,0) jump 1 down → (1,0).',
        '(1,0) jump 3 right → (1,3) over zeros.',
        '(1,3) down → (2,3) → (3,3) destination.',
      ],
      output: '[[1,0,0,0],[1,0,0,1],[0,0,0,1],[0,0,0,1]]',
    },
    pitfalls: [
      'Only the landing cell must be non-zero - intermediate cells under a jump can be 0.',
      'Greedy works only with canReach pruning; plain backtracking is too slow for n = 50.',
      'Return [[-1]] as a single-row list when no path exists.',
    ],
  },

  // ─── Reverse a linked list ────────────────────────────────────────────────────
  'reverse-a-linked-list': {
    intuition:
      'Iterative reversal: use three pointers (prev, curr, next). Redirect each node\'s next pointer to its predecessor.',
    algorithm: [
      'prev=null, curr=head.',
      'While curr != null: next=curr.next. curr.next=prev. prev=curr. curr=next.',
      'Return prev (new head).',
    ],
    example: {
      input: '1→2→3→4→5',
      steps: [
        'null←1  2→3→4→5. null←1←2  3→4→5. ... null←1←2←3←4←5. prev=5.',
      ],
      output: '5→4→3→2→1',
    },
    pitfalls: ['Save curr.next BEFORE redirecting curr.next=prev, or you lose the rest of the list.'],
  },

  // ─── Rotten Oranges ───────────────────────────────────────────────────────────
  'rotten-oranges': {
    intuition:
      'Multi-source BFS: add all initially rotten oranges to the queue. Each BFS step represents one minute of rotting. After BFS, if any fresh orange remains, return -1.',
    algorithm: [
      'Count fresh oranges. Enqueue all rotten (value=2) cells with time=0.',
      'BFS: dequeue (r,c,t). For each 4-neighbor: if fresh: mark rotten, fresh--, enqueue with t+1.',
      'If fresh==0: return maxTime. Else: return -1.',
    ],
    example: {
      input: '[[2,1,1],[1,1,0],[0,1,1]]',
      steps: [
        'Start: rotten at (0,0). Minute 1: (0,1),(1,0) rot. Minute 2: (0,2),(1,1) rot. Minute 3: (2,1) rots. Minute 4: (2,2) rots.',
        'Total=4.',
      ],
      output: '4',
    },
    pitfalls: ['Start BFS with ALL rotten oranges simultaneously - not from just one source.'],
  },

  // ─── Serialize and deserialize a binary tree ──────────────────────────────────
  'serialize-and-deserialize-a-binary-tree': {
    intuition:
      'Serialize via pre-order DFS: record node values and "#" for null nodes. Deserialize by consuming tokens in the same pre-order: the first non-null token is the root, recurse for left then right subtree.',
    algorithm: [
      'Serialize: preorder DFS, append val or "#", comma-separated.',
      'Deserialize: split by comma, use an index pointer (or queue of tokens). Consume first token: if "#" return null. Else create node, recurse left, then right.',
    ],
    example: {
      input: 'Tree: 1→(2, 3→(4,5))',
      steps: [
        'Serialize: "1,2,#,#,3,4,#,#,5,#,#".',
        'Deserialize: read 1→root, read 2→left, read #→left.left=null, read #→left.right=null, ...',
      ],
      output: 'Reconstructed tree = original tree',
    },
    pitfalls: ['Use pre-order (not in-order) for serialization - in-order requires extra information to determine root.'],
  },

  // ─── Sort 0s, 1s and 2s ──────────────────────────────────────────────────────
  'sort-0s-1s-and-2s': {
    intuition:
      'Dutch National Flag algorithm (same as LeetCode 75). Three-way partition in a single pass using three pointers: lo, mid, hi.',
    algorithm: [
      'See LeetCode 75 explanation - identical.',
    ],
    example: {
      input: '[0,1,2,0,1,2]',
      steps: ['Result: [0,0,1,1,2,2] in one pass.'],
      output: '[0,0,1,1,2,2]',
    },
    pitfalls: ['Do not increment mid when swapping with hi - the swapped element is unexamined.'],
  },

  // ─── Subset Sum Problem ────────────────────────────────────────────────────────
  'subset-sum-problem': {
    intuition:
      'Boolean DP: dp[j] = true if a subset with sum j exists. Same as 0/1 knapsack boolean version. For each element, iterate backwards through dp array.',
    algorithm: [
      'dp[0]=true, rest=false.',
      'For each num: for j from sum down to num: dp[j] |= dp[j-num].',
      'Return dp[sum].',
    ],
    example: {
      input: 'arr=[3,34,4,12,5,2], sum=9',
      steps: ['Subsets summing to 9: {4,5}, {3,4,2}. Return true.'],
      output: 'true',
    },
    pitfalls: ['Process in reverse order (j from sum down) to avoid using an element multiple times.'],
  },

  // ─── Topological sort ────────────────────────────────────────────────────────
  'topological-sort': {
    intuition:
      'Kahn\'s BFS approach: repeatedly remove nodes with in-degree 0. DFS approach: after exploring all descendants, push node to stack; the reverse of the stack gives topological order.',
    algorithm: [
      'DFS: TopoSort(node): mark visited. For each neighbor: if not visited, DFS. Push node to stack AFTER recursion.',
      'Collect nodes by finishing time (descending).',
    ],
    example: {
      input: 'DAG: 5→0, 5→2, 4→0, 4→1, 2→3, 3→1',
      steps: ['One valid topological order: 5,4,2,3,1,0.'],
      output: '[5,4,2,3,1,0]',
    },
    pitfalls: ['Topological sort is only valid for DAGs (Directed Acyclic Graphs). Detect cycles first.'],
  },

  // ─── Top View of Binary Tree ──────────────────────────────────────────────────
  'top-view-of-binary-tree': {
    intuition:
      'Level-order traversal with horizontal distance (HD). For each HD, record only the FIRST node seen (top view). A node is visible from the top if no ancestor has the same HD.',
    algorithm: [
      'BFS with (node, HD). Map: HD → first seen value (only set if HD not already in map).',
      'Enqueue (left, hd−1) and (right, hd+1).',
      'Return map values sorted by HD.',
    ],
    example: {
      input: 'Tree: 1→(2→(4,5),3)',
      steps: ['HD: 4→-2, 2→-1, 5→0, 1→0, 3→1. Top (first seen): 4,2,1,3.'],
      output: '[4,2,1,3]',
    },
    pitfalls: ['For top view, the FIRST node (BFS order = top to bottom) at each HD wins. For bottom view, the last node wins.'],
  },

  // ─── Trapping Rain Water ──────────────────────────────────────────────────────
  'trapping-rain-water': {
    intuition:
      'Same as LeetCode 42. Two-pointer approach: water at each position is limited by the shorter of the max heights seen from left and right. Two pointers converge inward, always processing the shorter side.',
    algorithm: [
      'left=0, right=n-1, leftMax=0, rightMax=0, water=0.',
      'While left < right: if height[left] <= height[right]: leftMax=max(leftMax,height[left]). water+=leftMax-height[left]. left++.',
      'Else: rightMax=max(rightMax,height[right]). water+=rightMax-height[right]. right--.',
    ],
    example: {
      input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      steps: ['Two-pointer fills: total trapped = 6.'],
      output: '6',
    },
    pitfalls: ['Process the shorter side - the shorter boundary determines how much water is trapped.'],
  },

  // ─── Two Sum - Pair with Given Sum ───────────────────────────────────────────
  'two-sum-pair-with-given-sum': {
    intuition:
      'Two pointers on sorted array: if sum < target, advance left; if sum > target, retreat right; if equal, found the pair. For unsorted, use a HashSet: for each element, check if (target−element) is in the set.',
    algorithm: [
      'Sort arr. lo=0, hi=n-1.',
      'While lo < hi: sum=arr[lo]+arr[hi]. If sum==target: return true. If sum<target: lo++. Else: hi--.',
      'Return false.',
    ],
    example: {
      input: 'arr=[2,7,11,15], target=9',
      steps: ['lo=0(2), hi=3(15): 17>9→hi--. hi=2(11): 13>9→hi--. hi=1(7): 9==9 ✓.'],
      output: 'true',
    },
    pitfalls: ['Sorting changes indices - if you need to return original indices, use a HashMap approach instead.'],
  },

  // ─── Undirected Graph Cycle ───────────────────────────────────────────────────
  'undirected-graph-cycle': {
    intuition:
      'An undirected cycle is exactly an edge whose endpoints already lie in the same connected component. Union Find tracks those components while you scan the adjacency list. Each undirected edge appears twice in the list, so only process pairs where the neighbor index is greater than the current vertex. If find(u) already equals find(v), that edge closes a cycle and you can return true immediately. Otherwise union the two roots with rank. A self loop is a one vertex cycle and is rejected up front. The whole scan is linear in the size of the graph thanks to path compression and union by rank.',
    algorithm: [
      'Initialize parent[i] = i and rank[i] = 0 for every vertex.',
      'For each vertex u and each neighbor v in adj[u]: if v equals u return true; if v is less than u skip the duplicate direction.',
      'Compute roots pu and pv. If they match, return true.',
      'Otherwise link the lower rank root under the higher one, bumping rank on a tie.',
      'Return false after every edge has been processed without a conflict.',
    ],
    example: {
      input: 'adj for triangle 0-1, 1-2, 2-0',
      steps: [
        'Edge 0-1 unions components {0} and {1}.',
        'Edge 0-2 unions {0,1} with {2}.',
        'Edge 1-2 finds both endpoints already under the same root, so a cycle is reported.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Skip v less than u so each undirected edge is unioned once. Processing both directions falsely reports a cycle on every tree edge.',
      'Treat v equals u as a cycle. Self loops are easy to miss if you only compare roots.',
      'Use iterative find with path compression. Deep parent chains without compression are slow on large sparse graphs.',
      'Disconnected graphs are fine. Components that never merge do not create cycles by themselves.',
    ],
  },

  // ─── Word Break ───────────────────────────────────────────────────────────────
  'word-break': {
    intuition:
      'DP: dp[i] = true if s[0..i-1] can be segmented using dictionary words. For each i, check all j < i: if dp[j] is true and s[j..i-1] is in the dictionary, dp[i]=true.',
    algorithm: [
      'wordSet = HashSet(dictionary). dp[0]=true.',
      'For i from 1 to n: for j from 0 to i-1: if dp[j] and s[j..i-1] in wordSet: dp[i]=true. Break.',
      'Return dp[n].',
    ],
    example: {
      input: 's="leetcode", dict=["leet","code"]',
      steps: [
        'dp[0]=true. i=4: j=0, dp[0]=true, "leet" in dict → dp[4]=true.',
        'i=8: j=4, dp[4]=true, "code" in dict → dp[8]=true.',
      ],
      output: 'true',
    },
    pitfalls: ['Use a HashSet for O(1) dictionary lookups - do not iterate the dictionary for each check.'],
  },

  // ─── ZigZag Tree Traversal ────────────────────────────────────────────────────
  'zigzag-tree-traversal': {
    intuition:
      'Level-order BFS with alternating direction. Collect each level normally, then reverse every other level (or use a deque and alternate front/back insertions).',
    algorithm: [
      'BFS level order (same as problem 102).',
      'For odd levels (0-indexed): reverse the level list before adding to result.',
    ],
    example: {
      input: 'root = [3,9,20,null,null,15,7]',
      steps: [
        'Level 0 (left-to-right): [3]. Level 1 (right-to-left): [20,9]. Level 2 (left-to-right): [15,7].',
      ],
      output: '[[3],[20,9],[15,7]]',
    },
    pitfalls: ['Track level parity (odd/even) to know when to reverse.'],
  },

  // ─── Allocate Minimum Pages ──────────────────────────────────────────────────
  'allocate-minimum-pages': {
    intuition: 'Binary search on the answer (minimum of maximum pages). For a given mid, check if we can allocate books to m students such that each student gets at most mid pages.',
    algorithm: [
      'lo = max(books), hi = sum(books).',
      'Binary search: mid = (lo+hi)/2. Check feasibility: greedily assign books; if a student would exceed mid, start a new student.',
      'If feasible with ≤ m students: hi=mid. Else lo=mid+1.',
      'Return lo.',
    ],
    example: { input: 'books=[12,34,67,90], m=2', steps: ['lo=90, hi=203. mid=146: [12,34,67] to student1 (113≤146), [90] to student2 → 2 students ✓.', 'hi=146. mid=118: [12,34,67] (113≤118), [90] ✓. hi=118.', 'Continue until lo=hi=113.'], output: '113' },
    pitfalls: ['A student must get at least one book. Books must be contiguous (can\'t reorder).'],
  },

  // ─── BST to Greater Sum Tree ─────────────────────────────────────────────────
  'bst-to-greater-sum-tree': {
    intuition: 'In-order traversal visits BST in ascending order. Reverse in-order (right→node→left) visits in descending order. Maintain a running sum; update each node\'s value.',
    algorithm: [
      'Do reverse in-order traversal (right subtree first).',
      'Maintain running sum. At each node: sum += node.val; node.val = sum.',
    ],
    example: { input: 'BST=[4,1,6,0,2,5,7]', steps: ['Visit 7→sum=7. Visit 6→sum=13. Visit 5→sum=18. Visit 4→sum=22. Visit 2→sum=24. Visit 1→sum=25. Visit 0→sum=25.'], output: 'Tree with updated values' },
    pitfalls: ['This is a simple Morris traversal or recursive reverse in-order - no extra space needed with Morris.'],
  },

  // ─── Burning Tree ────────────────────────────────────────────────────────────
  'burning-tree': {
    intuition: 'Fire spreads from target node to all adjacent nodes (parent, children). Model as BFS from the target node treating the tree as a graph. First, find target and track parent pointers.',
    algorithm: [
      'DFS to find target node and build parent map.',
      'BFS from target node: spread to left child, right child, and parent each step.',
      'Count BFS levels (time steps) until all nodes are burned.',
    ],
    example: { input: 'root=[1,2,3,4,5], target=2', steps: ['t=0: burn node 2.', 't=1: burn 1(parent),4,5(children).', 't=2: burn 3(sibling via parent 1).', 'Total=2.'], output: '2' },
    pitfalls: ['Must track parent pointers since BFS needs to go upward too. Mark visited nodes to avoid cycles.'],
  },

  // ─── Chocolate Distribution Problem ─────────────────────────────────────────
  'chocolate-distribution-problem': {
    intuition: 'Sort packets. The minimum difference between max and min packets given to m students is found in the sliding window of size m after sorting.',
    algorithm: [
      'Sort the packet array.',
      'Sliding window of size m: for each window, compute A[i+m-1] - A[i].',
      'Return minimum such difference.',
    ],
    example: { input: 'A=[7,3,2,4,9,12,56], m=3', steps: ['Sorted: [2,3,4,7,9,12,56].', 'Windows of size 3: [2,3,4]→2, [3,4,7]→4, [4,7,9]→5, [7,9,12]→5, [9,12,56]→47.', 'Min=2.'], output: '2' },
    pitfalls: ['Sort first - only then is the minimum range guaranteed to be a contiguous subarray.'],
  },

  // ─── Clone a linked list with next and random pointer ────────────────────────
  'clone-a-linked-list-with-next-and-random-pointer': {
    intuition: 'Three passes: (1) interleave cloned nodes between original nodes, (2) set random pointers for cloned nodes, (3) separate the two lists.',
    algorithm: [
      'Pass 1: for each node N, insert clone N\' after N: N→N\'→N.next.',
      'Pass 2: for each original node N: N.next.random = N.random?.next.',
      'Pass 3: separate lists by fixing next pointers.',
    ],
    pitfalls: ['Pass 2 relies on the interleaved structure: original.random.next is the clone of original.random. Restore original list in pass 3.'],
  },

  // ─── Course Schedule I ───────────────────────────────────────────────────────
  'course-schedule-i': {
    intuition: 'Can all courses be completed? This is cycle detection in a directed graph. If the prerequisite graph is a DAG (no cycles), all courses can be done.',
    algorithm: [
      'Build directed adjacency list: prerequisite→course.',
      'Topological sort (Kahn\'s BFS): compute in-degrees. Queue nodes with in-degree 0. Process: reduce neighbors\' in-degree, add to queue when 0.',
      'If processed count == numCourses, return true.',
    ],
    example: { input: 'n=2, prerequisites=[[1,0]]', steps: ['Graph: 0→1. in-degree: [0,1]. Queue:[0]. Process 0→in[1]=0→add 1. Count=2=n.'], output: 'true' },
    pitfalls: ['Also solvable with DFS cycle detection (white/grey/black coloring).'],
  },

  // ─── Course Schedule II ──────────────────────────────────────────────────────
  'course-schedule-ii': {
    intuition: 'Return a valid course order (topological sort). If cycle exists, return empty array.',
    algorithm: [
      'Kahn\'s algorithm: build adjacency list, compute in-degrees.',
      'Queue all nodes with in-degree 0. Process queue: add to order, decrement neighbors\' in-degrees, add neighbors with in-degree 0.',
      'If order.size == n, return order. Else return [].',
    ],
    pitfalls: ['Return any valid topological order, not a specific one. Empty array signals impossible (cycle).'],
  },

  // ─── Count Distinct elements in every window ─────────────────────────────────
  'count-distinct-elements-in-every-window': {
    intuition: 'Sliding window of size k. Use a frequency map. Track count of distinct elements (map size with non-zero counts).',
    algorithm: [
      'Populate frequency map with first k elements. Record distinct count.',
      'Slide window: add new element (increment freq, if new → distinct++). Remove old (decrement, if 0 → distinct--).',
      'Record distinct count for each position.',
    ],
    pitfalls: ['Remove element from map entirely (or just decrement and check 0) when its count drops to 0.'],
  },

  // ─── Count Reverse Pairs ─────────────────────────────────────────────────────
  'count-reverse-pairs': {
    intuition: 'Count pairs (i,j) where i<j and A[i]>2*A[j]. Use merge sort: during merging, count pairs across left and right halves efficiently.',
    algorithm: [
      'Modified merge sort.',
      'Before merging, count pairs: for each element in left half, count elements in right half where left[i] > 2*right[j].',
      'Use two pointers on sorted halves for O(n) counting per level.',
      'Merge normally.',
    ],
    pitfalls: ['Count BEFORE merging (after recursive sort), so both halves are sorted. The count step is separate from the merge step.'],
  },

  // ─── Diameter of a Binary Tree ───────────────────────────────────────────────
  'diameter-of-a-binary-tree': {
    intuition: 'Diameter passes through some node (LCA). For each node, diameter through it = leftHeight + rightHeight. Track global maximum.',
    algorithm: [
      'DFS returning height of subtree.',
      'At each node: diameter candidate = leftHeight + rightHeight.',
      'Update global max. Return 1 + max(leftHeight, rightHeight) as height.',
    ],
    example: { input: 'root=[1,2,3,4,5]', steps: ['Node 4: h=1. Node 5: h=1. Node 2: dia=2, h=2. Node 3: h=1. Node 1: dia=1+2=3, h=3.'], output: '3' },
    pitfalls: ['Diameter doesn\'t have to pass through root. Update global max at every node.'],
  },

  // ─── Dice throw ──────────────────────────────────────────────────────────────
  'dice-throw': {
    intuition: 'Count ways to get sum S with N dice, each having M faces. DP: dp[i][j] = ways to get sum j with i dice.',
    algorithm: [
      'dp[0][0] = 1.',
      'For each die d from 1 to N: for each sum j: dp[d][j] = sum of dp[d-1][j-f] for f in 1..min(m,j).',
      'Return dp[N][S].',
    ],
    example: { input: 'N=2, M=6, S=4', steps: ['dp[1] = [0,1,1,1,1,1,1]. dp[2][4] = dp[1][3]+dp[1][2]+dp[1][1] = 3.'], output: '3' },
    pitfalls: ['1D DP with offset or 2D is clearer. Inner loop runs 1..min(m,j) to avoid going negative.'],
  },

  // ─── Evaluation of Postfix Expression ────────────────────────────────────────
  'evaluation-of-postfix-expression': {
    intuition: 'Stack-based evaluation: push operands, on operator pop two operands, apply, push result.',
    algorithm: [
      'Scan tokens left to right.',
      'If token is number: push to stack.',
      'If token is operator (+,-,*,/): pop b then a, compute a op b, push result.',
      'Final stack top is the result.',
    ],
    example: { input: '"2 3 1 * + 9 -"', steps: ['Push 2,3,1. *: pop 3,1→3. +: pop 2,3→5. Push 9. -: pop 5,9→-4.'], output: '-4' },
    pitfalls: ['Pop order matters: pop b first, then a, compute a op b (not b op a).'],
  },

  'euler-circuit-and-path': {
    intuition:
      'An Eulerian trail walks every edge exactly once. In an undirected graph that walk exists only when every vertex that touches an edge belongs to one connected piece, because a second edge component cannot be reached without repeating an edge. Degree parity then names the kind of trail. When every degree is even, the walk can start and finish at the same vertex, so the graph has an Euler circuit and the answer is 2. When exactly two vertices have odd degree, the walk must start at one of them and finish at the other, so the graph has an Euler path and the answer is 1. Any larger odd count, or a leftover component that still contains edges, gives 0. A graph with no edges is already Eulerian. Counting degrees first also lets the check stop as soon as a third odd vertex appears, and an explicit stack keeps a very long path from overflowing recursion.',
    algorithm: [
      'Scan every adjacency list. Skip isolated vertices, remember the first vertex with positive degree, and count odd degrees.',
      'Return 0 immediately once more than two odd degrees appear.',
      'If no vertex has an edge, return 2.',
      'Walk from the remembered start with an explicit stack, marking each vertex when it is pushed.',
      'If any unvisited vertex still has an edge, return 0. Otherwise return 2 when the odd count is 0 and 1 when it is 2.',
    ],
    example: {
      input: 'adj = [[1,2],[0,2],[0,1]]',
      steps: [
        'Every degree is 2, and a walk from vertex 0 reaches both other vertices.',
        'Zero odd degrees on one connected edge component means an Euler circuit.',
      ],
      output: '2',
    },
    pitfalls: [
      'Isolated vertices do not break the answer. Connectivity is required only among vertices that still have edges.',
      'Two disconnected edges form two odd pairs that cannot share one trail, so the answer is 0 even though each piece looks simple.',
      'Mark a vertex visited when it is pushed, or the same neighbor can enter the stack many times.',
      'Return codes are 2 for a circuit, 1 for a path only, and 0 when neither trail exists.',
    ],
  },

  // ─── Find median in a stream ──────────────────────────────────────────────────
  'find-median-in-a-stream': {
    intuition: 'Maintain two heaps: max-heap for lower half, min-heap for upper half. Median is the top of the larger heap (or average of both tops).',
    algorithm: [
      'Insert to max-heap. Then balance: if max-heap top > min-heap top, move max-heap top to min-heap.',
      'Rebalance sizes: if size difference > 1, move top of larger to smaller.',
      'Median: if equal size, average tops. If unequal, top of larger.',
    ],
    example: { input: 'Stream: 5,15,1,3', steps: ['Add 5: max=[5]. Add 15: min=[15], max=[5]. Add 1: max=[5,1], min=[15]. Add 3: max=[3,1], min=[5,15]. Median=(3+5)/2=4.'], output: '4.0' },
    pitfalls: ['Java uses PriorityQueue (min by default); negate values for max-heap. Python: heapq is min-heap.'],
  },

  // ─── Find the number of islands ──────────────────────────────────────────────
  'find-the-number-of-islands': {
    intuition: 'DFS/BFS flood fill: for each unvisited \'1\', increment count and DFS to mark all connected \'1\'s as visited.',
    algorithm: [
      'Iterate over all cells. For each \'1\' not yet visited:',
      'Increment island count.',
      'DFS/BFS: mark current as visited, recurse on all 4 (or 8) neighbors that are \'1\'.',
    ],
    example: { input: '[[1,1,0],[0,1,0],[0,0,1]]', steps: ['Start (0,0)→DFS marks (0,0),(0,1),(1,1). Count=1. (2,2) unvisited→Count=2.'], output: '2' },
    pitfalls: ['Mark cells as visited immediately to avoid re-counting. Determine if connectivity is 4-directional or 8-directional.'],
  },

  // ─── Flattening a Linked List ─────────────────────────────────────────────────
  'flattening-a-linked-list': {
    intuition: 'Each node has a next pointer (horizontal) and a child pointer (vertical sorted list). Merge all vertical lists using merge sort logic.',
    algorithm: [
      'Recursively flatten from right to left.',
      'Merge current node\'s child list with the already-flattened rest.',
      'Return merged sorted list.',
    ],
    pitfalls: ['After merging, the result uses child pointers, not next pointers. Set next to null in the merged result.'],
  },

  // ─── Flood fill Algorithm ────────────────────────────────────────────────────
  'flood-fill-algorithm': {
    intuition: 'From a starting pixel, paint it and all connected pixels of the same color with a new color. DFS/BFS from start.',
    algorithm: [
      'If starting pixel\'s color already equals new color, return (avoid infinite loop).',
      'DFS from (sr,sc): set image[r][c]=newColor. Recurse on 4 neighbors with old color.',
    ],
    example: { input: 'image=[[1,1,1],[1,1,0],[1,0,1]], sr=1, sc=1, newColor=2', steps: ['Fill connected 1s: (0,0),(0,1),(0,2),(1,0),(1,1),(2,0) become 2.'], output: '[[2,2,2],[2,2,0],[2,0,1]]' },
    pitfalls: ['Check if start pixel\'s color == new color and skip to avoid infinite recursion.'],
  },

  // ─── Gold Mine Problem ────────────────────────────────────────────────────────
  'gold-mine-problem': {
    intuition: 'DP: you can enter from any row in column 0 and move right, right-up, or right-down. Find path maximizing gold collected.',
    algorithm: [
      'dp[i][j] = max gold reachable at cell (i,j) coming from left column.',
      'For each column j from 1: for each row i: dp[i][j] = grid[i][j] + max(dp[i-1][j-1], dp[i][j-1], dp[i+1][j-1]).',
      'Return max over all dp[i][n-1].',
    ],
    pitfalls: ['Boundary checks for first/last rows. Can start from any cell in column 0. Must move left to right only.'],
  },

  // ─── Gray Code ────────────────────────────────────────────────────────────────
  'gray-code': {
    intuition: 'n-bit Gray code: i-th value = i XOR (i>>1). Or build iteratively: mirror and prefix with 0/1.',
    algorithm: [
      'Iterative: start with [0]. For each step i from 1 to n: for j from current.size-1 to 0, append current[j] | (1<<(i-1)).',
      'Or formula: for i in 0..2^n-1, gray[i] = i ^ (i>>1).',
    ],
    example: { input: 'n=2', steps: ['Step 0: [0]. Step 1: [0,1]. Step 2: [00,01,11,10] = [0,1,3,2].'], output: '[0,1,3,2]' },
    pitfalls: ['Successive values differ by exactly 1 bit. The XOR formula i^(i>>1) directly gives the i-th Gray code.'],
  },

  // ─── Implement Atoi ──────────────────────────────────────────────────────────
  'implement-atoi': {
    intuition: 'Parse integer from string: skip whitespace, handle sign, parse digits, clamp to INT range.',
    algorithm: [
      'Skip leading whitespace.',
      'Check sign (+ or -).',
      'Parse digits: result = result*10 + digit. Stop at non-digit.',
      'Clamp: if > INT_MAX return INT_MAX; if < INT_MIN return INT_MIN.',
    ],
    pitfalls: ['Overflow during parsing: check before multiplying. Empty string or all-whitespace returns 0.'],
  },

  // ─── Implement Pow ───────────────────────────────────────────────────────────
  'implement-pow': {
    intuition: 'Fast exponentiation (binary exponentiation): x^n = (x^(n/2))^2, halving n each time.',
    algorithm: [
      'If n==0: return 1. If n<0: x=1/x, n=-n.',
      'If n is even: return pow(x*x, n/2).',
      'If n is odd: return x * pow(x*x, n/2).',
    ],
    example: { input: 'x=2.0, n=10', steps: ['pow(2,10)=pow(4,5)=4*pow(16,2)=4*pow(256,1)=4*256=1024.'], output: '1024.0' },
    pitfalls: ['Handle n=INT_MIN carefully (overflow on negation). Use long for n.'],
  },

  // ─── Inorder Traversal ────────────────────────────────────────────────────────
  'inorder-traversal': {
    intuition: 'Visit left subtree, then root, then right subtree. For iterative: use stack to simulate call stack.',
    algorithm: [
      'Recursive: inorder(left), visit root, inorder(right).',
      'Iterative: push all left nodes to stack. Pop, add to result, then push all left nodes of right subtree.',
    ],
    pitfalls: ['Morris traversal achieves O(1) space by temporarily modifying tree links.'],
  },

  // ─── Intersection Point in Y Shaped Linked Lists ─────────────────────────────
  'intersection-point-in-y-shaped-linked-lists': {
    intuition: 'Two pointers: switch to the other head when reaching null. They\'ll meet at the intersection after traversing both lists\' full lengths.',
    algorithm: [
      'a = headA, b = headB.',
      'While a != b: a = (a == null) ? headB : a.next; b = (b == null) ? headA : b.next.',
      'Return a (intersection or null).',
    ],
    pitfalls: ['If no intersection, both become null simultaneously after traversing both full lists, so while loop terminates.'],
  },

  // ─── Josephus problem ─────────────────────────────────────────────────────────
  'josephus-problem': {
    intuition: 'Mathematical recurrence: J(1)=0; J(n)=(J(n-1)+k)%n. The 0-indexed survivor position builds from n=1.',
    algorithm: [
      'pos = 0.',
      'For i from 2 to n: pos = (pos + k) % i.',
      'Return pos + 1 (convert to 1-indexed).',
    ],
    example: { input: 'n=5, k=2', steps: ['J(1)=0. J(2)=(0+2)%2=0. J(3)=(0+2)%3=2. J(4)=(2+2)%4=0. J(5)=(0+2)%5=2. 1-indexed=3.'], output: '3' },
    pitfalls: ['0-indexed formula; add 1 at end for 1-indexed answer.'],
  },

  // ─── K-th element of two Arrays ──────────────────────────────────────────────
  'k-th-element-of-two-arrays': {
    intuition: 'Binary search on one array. Take some elements from first array and k-take from second. Ensure the partition is valid.',
    algorithm: [
      'Binary search: lo=max(0,k-n2), hi=min(k,n1).',
      'mid1 elements from arr1, mid2=k-mid1 from arr2.',
      'Check: arr1[mid1-1]<=arr2[mid2] and arr2[mid2-1]<=arr1[mid1].',
      'The kth element is max(arr1[mid1-1], arr2[mid2-1]).',
    ],
    pitfalls: ['Handle boundary cases where mid1=0 or mid1=n1 (use -infinity/+infinity sentinels).'],
  },

  // ─── k-th Smallest in BST ────────────────────────────────────────────────────
  'k-th-smallest-in-bst': {
    intuition: 'In-order traversal of BST visits nodes in sorted ascending order. The k-th node visited is the k-th smallest.',
    algorithm: [
      'In-order DFS: traverse left, visit node (decrement k), traverse right.',
      'When k reaches 0, store current node value.',
    ],
    example: { input: 'BST=[5,3,6,2,4], k=3', steps: ['In-order: 2,3,4,5,6. 3rd = 4.'], output: '4' },
    pitfalls: ['Can early-exit once k reaches 0. For iterative, use a stack and counter.'],
  },

  // ─── LCS of three strings ─────────────────────────────────────────────────────
  'lcs-of-three-strings': {
    intuition: 'Extension of LCS: 3D DP. dp[i][j][k] = LCS of first i chars of s1, j chars of s2, k chars of s3.',
    algorithm: [
      'If s1[i-1]==s2[j-1]==s3[k-1]: dp[i][j][k] = dp[i-1][j-1][k-1] + 1.',
      'Else: dp[i][j][k] = max(dp[i-1][j][k], dp[i][j-1][k], dp[i][j][k-1]).',
      'Return dp[n1][n2][n3].',
    ],
    pitfalls: ['3D DP has O(n³) time and space. Can be space-optimized but logic is clearer in 3D.'],
  },

  // ─── Largest BST ─────────────────────────────────────────────────────────────
  'largest-bst': {
    intuition: 'For each subtree, check if it\'s a valid BST and track its size. Return max BST size found. Each subtree return: (isBST, size, min, max).',
    algorithm: [
      'DFS returning (isBST, size, minVal, maxVal) for each subtree.',
      'A node\'s subtree is BST if both children are BSTs, node.val > left.max, node.val < right.min.',
      'BST size = left.size + right.size + 1. Track global maximum.',
    ],
    pitfalls: ['If subtree is not BST, return size=0 so its ancestors can\'t count it. Propagate min/max correctly.'],
  },

  // ─── Left View of Binary Tree ─────────────────────────────────────────────────
  'left-view-of-binary-tree': {
    intuition: 'BFS level order: first node of each level is visible from left. Or DFS with level tracking: first visit at each level is left view.',
    algorithm: [
      'BFS: for each level, add the first node\'s value to result.',
      'Or DFS: pass level. If level == result.size(), add current node value (first visit at this level).',
    ],
    pitfalls: ['DFS should visit left child first to ensure leftmost node is recorded first.'],
  },

  // ─── Level Order in spiral form ──────────────────────────────────────────────
  'level-order-in-spiral-form': {
    intuition: 'Alternate direction each level. Use two stacks: one for left-to-right levels, one for right-to-left. Or BFS with a direction flag.',
    algorithm: [
      'Use two stacks s1 (current) and s2 (next).',
      'Left-to-right level: push right then left child to s2.',
      'Right-to-left level: push left then right child to s2.',
      'Swap stacks after each level.',
    ],
    pitfalls: ['When printing left-to-right, push children right-then-left to next stack (stack reverses order).'],
  },

  // ─── Linked List Group Reverse ────────────────────────────────────────────────
  'linked-list-group-reverse': {
    intuition: 'Reverse every k nodes. For each group of k, reverse the sublist then connect to next group.',
    algorithm: [
      'Check if at least k nodes remain; if not, leave as-is.',
      'Reverse k nodes using prev/curr/next.',
      'head.next = reverseKGroup(next_group, k).',
      'Return new head of this group.',
    ],
    pitfalls: ['After reversal, old head of group becomes the tail. Connect it to recursively processed next group.'],
  },

  // ─── Longest Common Increasing Subsequence ────────────────────────────────────
  'longest-common-increasing-subsequence': {
    intuition: 'Combine LCS and LIS. dp[j] = length of LCIS ending with B[j]. For each A[i], update dp[j] for B[j]==A[i] using best candidate from previous elements.',
    algorithm: [
      'For each i (A): best = 0. For each j (B):',
      'If A[i] == B[j]: dp[j] = best + 1.',
      'If A[i] > B[j]: best = max(best, dp[j]).',
      'Return max(dp).',
    ],
    pitfalls: ['Track "best" separately to avoid using updated dp values in same outer iteration.'],
  },

  // ─── Longest Common Substring ────────────────────────────────────────────────
  'longest-common-substring': {
    intuition:
      'A common substring must appear as one continuous block in both strings. A suffix automaton built from one string represents every substring of that string, and it does so with a linear number of states. Building it on the shorter string keeps the structure smaller. Reading the other string through the automaton tracks the longest suffix of the part read so far that also occurs in the first string. If the next character can extend the current state, the matched length grows by one. If it cannot, suffix links move to shorter suffixes until an extension is possible, or the match drops to zero when the character does not occur at all. The longest matched length observed anywhere in this scan is the length of the longest common substring.',
    algorithm: [
      'Put the shorter string first and create the initial automaton state.',
      'Add each character of that string, creating a new state and cloning a state when two groups of substrings must be separated.',
      'Start the scan of the other string at the initial state with matched length 0.',
      'If the next character has a transition, follow it and increase the matched length.',
      'If there is no transition, follow suffix links and shorten the matched length to the length of the reached state, until a transition exists or the start is reached.',
      'Record the largest matched length and return it after the scan.',
    ],
    example: {
      input: 's1 = "GeeksforGeeks", s2 = "GeeksQuiz"',
      steps: [
        'The automaton is built from the shorter string GeeksQuiz.',
        'Scanning GeeksforGeeks matches G, e, e, k, and s, giving matched length 5.',
        'Later characters cannot extend that match beyond 5, so the answer remains 5.',
      ],
      output: '5',
    },
    pitfalls: [
      'A common substring is contiguous. Matching characters with gaps between them is a subsequence and does not count.',
      'Uppercase and lowercase letters are different characters, so AAAA and aaaa share no common substring.',
      'After following a suffix link, set the matched length to the maximum length stored for that state.',
      'If the character is missing even at the initial state, reset the matched length to zero.',
    ],
  },

  // ─── Longest Consecutive Subsequence ─────────────────────────────────────────
  'longest-consecutive-subsequence': {
    intuition: 'Add all elements to a HashSet. For each number n where n-1 is NOT in the set (it\'s a sequence start), count how long the streak goes.',
    algorithm: [
      'Add all nums to HashSet.',
      'For each n where set doesn\'t contain n-1: count streak = 1, while set contains n+streak: streak++.',
      'Update max streak.',
    ],
    example: { input: '[100,4,200,1,3,2]', steps: ['Start=1: 1,2,3,4 → streak=4. Start=100: streak=1. Start=200: streak=1.'], output: '4' },
    pitfalls: ['Only start counting from sequence start (n-1 not in set) - avoids O(n²) repetition.'],
  },

  // ─── Longest valid Parentheses ───────────────────────────────────────────────
  'longest-valid-parentheses': {
    intuition: 'Use a stack to find the length of the longest valid parentheses substring. Push indices; on \')\', pop matching \'(\'; if stack empty, push current as new base.',
    algorithm: [
      'Push -1 as base index onto stack.',
      'For \'(\': push index.',
      'For \')\': pop. If stack empty: push current index as new base. Else: length = i - stack.top(). Update max.',
    ],
    example: { input: '"()(()"', steps: ['i=0 \'(\' push. i=1 \')\' pop, stack=[−1], len=1−(−1)=2. i=2,3 push. i=4 \')\' pop, stack=[1], len=4−1=3.'], output: '4... (recalc: "(()" → len=2 from last two)' },
    pitfalls: ['Initialize stack with -1 as sentinel. Also solvable with DP (dp[i] = length ending at i) or two passes.'],
  },

  // ─── Lowest Common Ancestor in a BST ─────────────────────────────────────────
  'lowest-common-ancestor-in-a-bst': {
    intuition: 'BST property: LCA is the first node where paths to n1 and n2 diverge. If both values are less than current node, LCA is in left subtree; if both greater, in right; else current is LCA.',
    algorithm: [
      'While root != null:',
      'If n1 < root.val and n2 < root.val: root = root.left.',
      'If n1 > root.val and n2 > root.val: root = root.right.',
      'Else return root.',
    ],
    pitfalls: ['Only valid for BST. For general binary tree, use the standard LCA algorithm.'],
  },

  // ─── Majority Element II ─────────────────────────────────────────────────────
  'majority-element-ii': {
    intuition: 'Find all elements appearing more than ⌊n/3⌋ times. At most 2 such elements exist. Use Boyer-Moore voting with 2 candidates.',
    algorithm: [
      'Maintain two candidates and their counts.',
      'For each element: if it matches candidate1 or 2, increment their count. If a count is 0, replace. Else decrement both.',
      'Verify the two candidates by counting occurrences.',
    ],
    pitfalls: ['After voting, must verify - candidates might not actually exceed n/3 (voting finds the POTENTIAL candidates, not guaranteed majority).'],
  },

  // ─── Max rectangle ───────────────────────────────────────────────────────────
  'max-rectangle': {
    intuition: 'Build histograms row by row and apply "largest rectangle in histogram" for each row.',
    algorithm: [
      'Maintain heights[] array. For each row: update heights (increment if cell=1, reset to 0 if cell=0).',
      'For each row\'s heights, compute largest rectangle using stack-based approach.',
    ],
    example: { input: '[[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]', steps: ['Row 0 heights=[1,0,1,0,0]→area=1. Row 1=[2,0,2,1,1]→area=3. Row 2=[3,1,3,2,2]→area=6.'], output: '6' },
    pitfalls: ['Use the histogram approach for each row. The largest rectangle in histogram uses a monotone stack.'],
  },

  // ─── Maximum Product Subarray ─────────────────────────────────────────────────
  'maximum-product-subarray': {
    intuition: 'Track both maximum and minimum product ending at each position (negative × negative = positive). Max at each step = max of: current element alone, max*current, min*current.',
    algorithm: [
      'maxProd = minProd = result = nums[0].',
      'For each num from index 1: tmp = maxProd. maxProd = max(num, maxProd*num, minProd*num). minProd = min(num, tmp*num, minProd*num).',
      'result = max(result, maxProd).',
    ],
    example: { input: '[2,3,-2,4]', steps: ['max=2,min=2. max=6,min=6. max=-2,min=-12. max=4,min=-48. Result=6.'], output: '6' },
    pitfalls: ['Must track minimum product because negative × negative = positive. Save tmp before updating maxProd.'],
  },

  // ─── Maximum path sum from any node ──────────────────────────────────────────
  'maximum-path-sum-from-any-node': {
    intuition: 'Path can go through any node, using both subtrees. DFS: at each node, best path = max(0, leftGain) + max(0, rightGain) + node.val. Track global max.',
    algorithm: [
      'DFS returns the maximum gain (single path down) from this node.',
      'At node: leftGain = max(0, dfs(left)). rightGain = max(0, dfs(right)).',
      'Candidate = leftGain + rightGain + val. Update global max.',
      'Return val + max(leftGain, rightGain) (can only choose one side for parent path).',
    ],
    pitfalls: ['Return val + max(left,right) to parent (can\'t split the path). Update global max with both sides locally.'],
  },

  // ─── Maximum sum of Non-adjacent nodes ───────────────────────────────────────
  'maximum-sum-of-non-adjacent-nodes': {
    intuition: 'Tree DP: for each node, two states - include node (can\'t include children) or exclude (take max of including/excluding each child).',
    algorithm: [
      'DFS returns (include, exclude) for each subtree.',
      'include = node.val + sum(exclude of each child).',
      'exclude = sum(max(include, exclude) for each child).',
      'For root: return max(include, exclude).',
    ],
    pitfalls: ['This is house-robber on a tree. Return a pair (take, skip) from each subtree.'],
  },

  // ─── Median in a row-wise sorted Matrix ──────────────────────────────────────
  'median-in-a-row-wise-sorted-matrix': {
    intuition: 'Binary search on value range [lo, hi]. For a given mid, count elements ≤ mid using binary search on each row. Median found when count == (m*n+1)/2.',
    algorithm: [
      'lo = matrix[0][0], hi = max last elements.',
      'Binary search: mid = (lo+hi)/2. Count = sum of upper_bound(mid) across all rows.',
      'If count < (m*n+1)/2: lo=mid+1. Else hi=mid.',
      'Return lo.',
    ],
    pitfalls: ['Integer median for odd total. Binary search on values, not indices. Count elements ≤ mid (not <).'],
  },

  // ─── Median of two sorted arrays ────────────────────────────────────────────
  'median-of-two-sorted-arrays': {
    intuition: 'Binary search on the smaller array. Partition both arrays such that left half has (m+n)/2 elements and max(left) ≤ min(right).',
    algorithm: [
      'Ensure len(A) ≤ len(B). Binary search on A: lo=0, hi=len(A).',
      'partA=mid, partB=(m+n+1)/2 - partA.',
      'Check: maxLeftA ≤ minRightB and maxLeftB ≤ minRightA.',
      'If valid: median = max(maxLeft) for odd total, or (max(maxLeft)+min(minRight))/2 for even.',
    ],
    pitfalls: ['Use ±infinity for boundary partitions (partA=0 or partA=len). Ensure binary search on shorter array.'],
  },

  // ─── Merge Sort for Linked List ──────────────────────────────────────────────
  'merge-sort-for-linked-list': {
    intuition: 'Split linked list in half (using slow/fast pointer), recursively sort each half, merge the two sorted halves.',
    algorithm: [
      'Find middle using slow/fast pointers.',
      'Split: mid.next = null.',
      'Recursively sort left and right halves.',
      'Merge two sorted lists.',
    ],
    pitfalls: ['For splitting, stop slow pointer one before middle (so splitting is correct). No random access, so must find middle each time.'],
  },

  // ─── Merge two sorted linked lists ──────────────────────────────────────────
  'merge-two-sorted-linked-lists': {
    intuition: 'Use a dummy head. Compare heads of both lists, append smaller, advance that list\'s pointer.',
    algorithm: [
      'Create dummy node. curr = dummy.',
      'While both lists non-null: compare heads, append smaller to curr.next, advance pointer.',
      'Append remaining non-null list.',
      'Return dummy.next.',
    ],
    pitfalls: ['Don\'t forget to attach the remaining list after one list is exhausted.'],
  },

  // ─── Middle of a Linked List ─────────────────────────────────────────────────
  'middle-of-a-linked-list': {
    intuition: 'Floyd\'s slow/fast pointer: slow advances one step, fast advances two. When fast reaches end, slow is at middle.',
    algorithm: [
      'slow = fast = head.',
      'While fast != null and fast.next != null: slow = slow.next; fast = fast.next.next.',
      'Return slow.',
    ],
    pitfalls: ['For even length lists, this returns the second middle. Adjust termination condition if first middle is needed.'],
  },

  'maximum-sum-rectangle': {
    intuition: 'Extend Kadane algorithm to 2D. Fix left and right column boundaries, compress rows into 1D array using prefix sums, then apply Kadane on the 1D array.',
    algorithm: [
      'Fix left col l from 0 to n-1.',
      'For each l, scan right col r from l to n-1: accumulate column sums into 1D temp array.',
      'Apply Kadane on temp to find max subarray sum.',
    ],
    example: { input: '4x5 matrix', steps: ['Fix l=1,r=3. Column sums form 1D array. Kadane finds max subarray.'], output: 'Max sum rectangle' },
    pitfalls: ['Time O(n^2 * m). Track row boundaries by storing start/end in Kadane.'],
  },

  'minimum-spanning-tree': {
    intuition:
      'A minimum spanning tree connects every vertex with the smallest total edge weight and no cycles. Prim grows that tree from a seed vertex by always adding the lightest edge that reaches a new vertex. A min heap stores candidate edges out of the current tree. To keep the heap small, remember the best known weight into each unvisited vertex and only push an edge when it improves that value. Stale heavier entries are skipped when they are popped later. Once V vertices have been taken, the tree is complete and the summed weights are the answer.',
    algorithm: [
      'Set best[0] = 0 and fill the rest with infinity, then push (0, 0) onto a min heap.',
      'While the heap is not empty and fewer than V vertices are taken, pop the lightest (weight, u).',
      'Skip u if it is already visited. Otherwise mark it visited, add weight to the total, and increase the taken count.',
      'For each neighbor v of u, if v is unvisited and the edge weight is less than best[v], update best[v] and push (weight, v).',
      'Return the accumulated weight once the loop ends.',
    ],
    example: {
      input: 'undirected edges 0-1:2, 0-3:6, 1-2:3, 1-3:8, 1-4:5, 2-4:7, 3-4:9',
      steps: [
        'Start at 0, take edge 0-1 of weight 2, then 1-2 of weight 3, then 1-4 of weight 5, then 0-3 of weight 6.',
        'Four edges join five vertices with total weight 16, which is the MST.',
      ],
      output: '16',
    },
    pitfalls: [
      'Skip visited vertices when popping the heap. Lazy Prim leaves outdated heavier edges in the queue.',
      'Stop once V vertices are taken. Continuing only wastes time scanning leftover heap entries.',
      'Kruskal with union find is an alternative with the same asymptotic cost after sorting edges.',
      'The graph is undirected in the adjacency list, so each edge appears twice; Prim still counts each tree edge once.',
    ],
  },

  'number-of-distinct-islands': {
    intuition: 'BFS/DFS each island, normalize its shape by recording relative path from starting cell. Use a set of shapes to count distinct islands.',
    algorithm: [
      'DFS from each unvisited 1. Record path directions (UDLR) including backtracking steps.',
      'Normalize: subtract starting cell coordinates from all cell coordinates.',
      'Add normalized shape to a set.',
    ],
    pitfalls: ['Record backtrack steps in path to distinguish shapes that have same cells but different traversal. Or use relative coordinates.'],
  },

  'power-set': {
    intuition: 'Generate all 2^n subsets. Iterate from 0 to 2^n-1; each bit pattern represents inclusion/exclusion of elements.',
    algorithm: [
      'For mask from 0 to 2^n-1: build subset from bits set in mask.',
      'Or recursive: for each element, include or exclude in subset.',
    ],
    pitfalls: ['Result size is 2^n. Iterative bitmask approach is clean for small n.'],
  },

  'preorder-traversal': {
    intuition: 'Visit root, then left subtree, then right subtree. Iterative: use stack, push right child before left.',
    algorithm: [
      'Recursive: visit node, recurse left, recurse right.',
      'Iterative: stack. Push root. While stack non-empty: pop, visit, push right, push left.',
    ],
    pitfalls: ['Push right before left in stack so left is processed first.'],
  },

  'remove-loop-in-linked-list': {
    intuition: 'Detect loop with Floyd cycle detection. Find loop start, then carefully remove the link without losing the rest of the list.',
    algorithm: [
      'Floyd: slow and fast pointers. If they meet, loop exists.',
      'Find loop start: reset one pointer to head, advance both one step at a time until they meet.',
      'Remove: traverse loop from start to find the node just before start. Set its next to null.',
    ],
    pitfalls: ['When resetting to find loop start, both pointers move at same speed. The node just before start is found by traversing the loop.'],
  },

  'reverse-a-doubly-linked-list': {
    intuition: 'Swap prev and next pointers for every node. The old tail becomes the new head.',
    algorithm: [
      'Traverse: for each node, swap node.prev and node.next.',
      'Return the last node visited as new head.',
    ],
    pitfalls: ['Swap pointers, do not reassign values. The last processed node (old tail) is the new head.'],
  },

  'spiral-traversal-of-matrix': {
    intuition: 'Layer-by-layer traversal. Use four boundaries (top, bottom, left, right) and shrink them as layers are processed.',
    algorithm: [
      'top=0, bottom=m-1, left=0, right=n-1.',
      'While top<=bottom && left<=right: traverse top row, right col, bottom row, left col. Shrink boundaries.',
    ],
    pitfalls: ['Check boundaries before traversing bottom row and left column to avoid duplicates on single row/column cases.'],
  },

  'stock-buy-and-sell': {
    intuition: 'Multiple transactions allowed. Buy and sell greedily: capture every upward price movement.',
    algorithm: [
      'Scan prices: if prices[i] > prices[i-1], add the difference to profit.',
    ],
    pitfalls: ['This greedy equals sum of all positive consecutive differences. No cooldown or transaction limit.'],
  },

  'tree-boundary-traversal': {
    intuition: 'Three parts: left boundary (excluding leaves), all leaves (left to right), right boundary (excluding leaves, bottom to top).',
    algorithm: [
      'Left boundary: traverse left spine, add non-leaf nodes.',
      'Leaves: DFS in-order, add leaf nodes.',
      'Right boundary: traverse right spine, add non-leaf nodes in reverse.',
    ],
    pitfalls: ['Avoid double-counting root (if leaf) or leaf nodes in boundary traversal. Reverse right boundary before adding.'],
  },

  'vertical-order-traversal': {
    intuition: 'BFS/DFS with (column, row) coordinates. Group nodes by column. Within same column, sort by row then value.',
    algorithm: [
      'DFS or BFS, track (node, row, col).',
      'Map from col -> sorted list of (row, val).',
      'Output columns in sorted col order.',
    ],
    pitfalls: ['Multiple nodes at same (row,col) must be sorted by value. Sort within column by row then value.'],
  },

  'word-search': {
    intuition: 'DFS/backtracking from each cell. Mark cells visited to avoid reuse. Unmark on backtrack.',
    algorithm: [
      'For each cell (i,j): DFS with index into word.',
      'At each step: check bounds, match, not visited. Mark visited. Recurse in 4 directions. Unmark.',
    ],
    pitfalls: ['Mark cell as visited during recursion, unmark after. Check character match before recursing.'],
  },

  'zero-sum-subarrays': {
    intuition: 'Use prefix sums. If prefix[i] == prefix[j], subarray i+1..j has sum 0. Count pairs with same prefix sum.',
    algorithm: [
      'Compute prefix sums.',
      'Map from sum -> count of occurrences. Count += freq[prefix[i]] before incrementing.',
      'Include 0 in map initially (empty prefix).',
    ],
    pitfalls: ['Include prefix sum 0 in initial map to count subarrays starting from index 0.'],
  },

  'form-the-largest-number': {
    intuition: 'Custom sort: compare pairs of numbers by which concatenation is larger (ab vs ba as strings).',
    algorithm: [
      'Convert numbers to strings.',
      'Sort with comparator: a+b vs b+a (string concatenation comparison).',
      'Concatenate. Edge case: if result starts with 0, return "0".',
    ],
    pitfalls: ['Edge case: all zeros -> return "0". Comparator must compare concatenation strings, not individual values.'],
  },

  'generate-binary-numbers': {
    intuition: 'BFS: start with "1". For each number, append "0" and "1" to get next numbers. Queue-based generation.',
    algorithm: [
      'Queue with "1".',
      'For i from 1 to n: dequeue s, add to result, enqueue s+"0" and s+"1".',
    ],
    pitfalls: ['This generates binary representations in order 1,10,11,100,101,...'],
  },

  'smallest-distinct-window': {
    intuition: 'Find smallest window containing all distinct characters of the string. Sliding window.',
    algorithm: [
      'Count distinct chars total. Sliding window maintaining frequency map.',
      'Expand right until all distinct chars covered. Shrink left while maintaining coverage. Track minimum window.',
    ],
    pitfalls: ['Window must contain all distinct characters of the original string, not just some.'],
  },

  'interleaved-strings': {
    intuition: 'DP: dp[i][j] = true if s1[0..i-1] and s2[0..j-1] can interleave to form s3[0..i+j-1].',
    algorithm: [
      'dp[0][0]=true.',
      'dp[i][j] = (dp[i-1][j] && s1[i-1]==s3[i+j-1]) || (dp[i][j-1] && s2[j-1]==s3[i+j-1]).',
    ],
    pitfalls: ['Length check: |s1|+|s2| must equal |s3|. 2D DP, not greedy.'],
  },

  'insert-interval': {
    intuition: 'Insert new interval and merge overlapping. Process existing intervals: add non-overlapping, merge overlapping with new interval.',
    algorithm: [
      'Add all intervals that end before newInterval starts.',
      'Merge all overlapping: newInterval = [min(starts), max(ends)].',
      'Add remaining intervals.',
    ],
    pitfalls: ['Overlapping condition: interval.start <= newInterval.end. Merge updates newInterval boundaries.'],
  },

  'fixing-two-nodes-of-a-bst': {
    intuition: 'Find two swapped nodes in BST in-order traversal. In sorted in-order, swapped nodes appear as violations. First violation: first > second. Second violation: third > fourth (or same pair).',
    algorithm: [
      'In-order traversal, track previous node.',
      'First violation (prev > curr): first = prev, second = curr.',
      'Second violation (prev > curr): second = curr (update second only).',
      'Swap values of first and second.',
    ],
    pitfalls: ['If only one violation, nodes are adjacent in in-order. If two violations, first was from first violation, second from second.'],
  },

  'k-sum-paths': {
    intuition: 'Count paths from any node to any descendant with sum k. Use prefix sum map (similar to subarray sum = k).',
    algorithm: [
      'DFS with current prefix sum and a map of prefix sum counts.',
      'At each node: check if (currentSum - k) is in map. Add currentSum to map. Recurse. Remove from map.',
    ],
    pitfalls: ['Paths go downward only (parent to child). Remove from map on backtrack to avoid counting across branches.'],
  },

  'k-times-appearing-adjacent-two-1s': {
    intuition:
      'Count binary strings of length n where the substring "11" occurs exactly k times. Track length, the last bit, and how many "11" pairs have been formed. Appending 0 never creates a pair; appending 1 after 0 does not; appending 1 after 1 increments the pair count by one.',
    algorithm: [
      'dp[i][last][j] = strings of length i, ending in last (0 or 1), with j adjacent-11 counts.',
      'Base length 1: dp[1][0][0] = dp[1][1][0] = 1.',
      'Extend each state to length i + 1 with the three transitions above (cap j at k).',
      'Answer = dp[n][0][k] + dp[n][1][k] modulo 10⁹ + 7.',
    ],
    example: {
      input: 'n = 3, k = 1',
      steps: [
        'Strings like 011, 110, 111 have exactly one "11" overlap.',
        '011 has one pair at positions 1-2; count valid strings via DP.',
      ],
      output: 'number of valid binary strings mod 10⁹ + 7',
    },
    pitfalls: [
      'Only consecutive 1s count - "101" has zero pairs.',
      'When j = k, do not transition by appending 1 after 1.',
      'Sum both ending bits 0 and 1 at the final length.',
    ],
  },

  'largest-square-formed-in-a-matrix': {
    intuition: 'DP: dp[i][j] = side length of largest square with bottom-right corner at (i,j). Recurrence: min(left, top, top-left)+1 if cell is 1.',
    algorithm: [
      'dp[i][j] = 0 if mat[i][j]==0.',
      'dp[i][j] = min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1 if mat[i][j]==1.',
      'Answer = max(dp[i][j]).',
    ],
    pitfalls: ['Same as Maximal Square (LC 221). Answer is max side length, not area.'],
  },

  'merge-without-extra-space': {
    intuition: 'Merge two sorted arrays without extra space. Use gap method: compare elements gap apart, swap if out of order. Reduce gap each iteration.',
    algorithm: [
      'gap = ceil((m+n)/2).',
      'While gap > 0: compare pairs (i, i+gap) across both arrays, swap if out of order. gap = ceil(gap/2). Stop when gap=0.',
    ],
    pitfalls: ['Gap halves each iteration (Shell sort inspired). Handle indices carefully when gap crosses array boundary.'],
  },

  'maximum-sum-combination': {
    intuition: 'Find top k maximum sums where each sum uses one element from each of two arrays. Use a max-heap with already-seen pair tracking.',
    algorithm: [
      'Sort both arrays descending.',
      'Max-heap starting with (A[0]+B[0], 0, 0).',
      'Pop max, add to result, push (i+1,j) and (i,j+1) if not seen.',
    ],
    pitfalls: ['Use a visited set to avoid duplicate pairs. K iterations yields top K sums.'],
  },

  'search-in-a-rotated-sorted-array': {
    intuition: 'Binary search on rotated array. At each step, one half is always sorted. Determine which half and whether target is in it.',
    algorithm: [
      'lo=0, hi=n-1.',
      'If A[mid]==target: return mid.',
      'If left half sorted (A[lo]<=A[mid]): if target in [A[lo],A[mid]], hi=mid-1 else lo=mid+1.',
      'Else right half sorted: if target in [A[mid],A[hi]], lo=mid+1 else hi=mid-1.',
    ],
    pitfalls: ['Handle equal elements edge case (duplicates variant needs different approach). Always determine which half is sorted first.'],
  },

  'duplicate-subtrees': {
    intuition: 'Serialize each subtree to a string. Use a frequency map; when a serialization is seen twice, add the root to result.',
    algorithm: [
      'Post-order DFS: serialize = left_serial + "," + right_serial + "," + root.val.',
      'Map of serialization -> count. If count becomes 2: add root to result.',
    ],
    pitfalls: ['Add to result only when count == 2 (not 3,4,...) to avoid duplicates in output.'],
  },

  'is-binary-tree-heap': {
    intuition: 'Check two properties: complete binary tree (all levels full except last, last filled left to right) and max-heap property (parent >= children).',
    algorithm: [
      'BFS level order. Once a non-full node is seen, all subsequent nodes must be leaves (completeness check).',
      'For each node: check node.val >= children values (max-heap property).',
    ],
    pitfalls: ['Both conditions must hold simultaneously. Completeness check: after first missing child, no more children should appear.'],
  },

  'postorder-traversal': {
    intuition: 'Visit left, right, then root. Iterative: two-stack method or reverse pre-order trick.',
    algorithm: [
      'Iterative two-stack: stack1 starts with root. Pop to stack2, push left then right child to stack1. Drain stack2.',
      'Or: modified pre-order (root, right, left), reverse result.',
    ],
    pitfalls: ['Two-stack method is intuitive. Reverse-preorder trick is clever but less obvious.'],
  },

  'number-of-ways-to-arrive-at-destination': {
    intuition: 'Dijkstra with count tracking. Along with shortest distance, track number of ways to reach each node with that distance.',
    algorithm: [
      'Dijkstra: dist[], ways[] arrays. ways[0]=1, dist[0]=0.',
      'When relaxing edge: if new dist < dist[v]: update dist[v], ways[v]=ways[u].',
      'If new dist == dist[v]: ways[v] += ways[u].',
      'Return ways[n-1] % MOD.',
    ],
    pitfalls: ['Count updates only when relaxation succeeds or equals current best. MOD required since count can be large.'],
  },

  'find-kth-rotation': {
    intuition: 'In a sorted rotated array, the minimum element is at index k (rotation count). Binary search for minimum element position.',
    algorithm: [
      'Binary search for the pivot (minimum element).',
      'If A[mid] > A[hi]: pivot is in right half. lo=mid+1.',
      'Else pivot in left half. hi=mid.',
      'Return lo (index of minimum = rotation count).',
    ],
    pitfalls: ['For sorted rotated array [3,4,5,1,2], rotation count = index of minimum = 3.'],
  },

  'check-if-array-is-sorted-and-rotated': {
    intuition: 'A sorted rotated array has at most one "drop" (where arr[i] > arr[i+1]). Count drops; if <= 1 (including wrap-around), return true.',
    algorithm: [
      'Count positions where arr[i] > arr[(i+1)%n].',
      'If count <= 1: return true.',
    ],
    pitfalls: ['Check wrap-around: arr[n-1] > arr[0] is also a potential drop. Only one drop allowed.'],
  },

  'k-sized-subarray-maximum': {
    intuition: 'Sliding window maximum. Monotone deque maintains candidates for maximum in decreasing order.',
    algorithm: [
      'Deque of indices (decreasing values). For each element: remove indices out of window from front. Remove elements smaller than current from back. Add current index.',
      'Front of deque is max of current window.',
    ],
    pitfalls: ['Remove from front if index out of window range. Deque stores indices, not values.'],
  },

  'distance-of-nearest-cell-having-1': {
    intuition: 'Multi-source BFS from all cells with value 1 simultaneously. BFS naturally gives shortest distances.',
    algorithm: [
      'Add all cells with value 1 to queue with distance 0.',
      'BFS: expand to 4 neighbors, distance = parent distance + 1.',
    ],
    pitfalls: ['Multi-source BFS from all 1-cells simultaneously gives minimum distance to nearest 1 for each cell.'],
  },

  'smallest-positive-missing': {
    intuition: 'Rearrange: place each number i at index i-1 if 1<=i<=n. Then scan for first index where arr[i]!=i+1.',
    algorithm: [
      'Cyclic sort: while arr[i] != i+1 and arr[i] in [1,n] and arr[i] != arr[arr[i]-1]: swap arr[i] with arr[arr[i]-1].',
      'Scan: first i where arr[i] != i+1, return i+1. If all placed: return n+1.',
    ],
    pitfalls: ['Ignore duplicates during cyclic sort (check arr[i]!=arr[arr[i]-1] before swap). Answer in range [1,n+1].'],
  },

  'longest-subarray-with-sum-k': {
    intuition: 'Find longest subarray with sum exactly k. Use prefix sum hash map: if prefix[i]-k seen before, subarray from that index+1 to i has sum k.',
    algorithm: [
      'Map: prefix_sum -> first index. Initialize {0: -1}.',
      'For each i: if (prefix[i]-k) in map: candidate length = i - map[prefix[i]-k]. Update max.',
      'If prefix[i] not in map: map[prefix[i]] = i.',
    ],
    pitfalls: ['Store first occurrence of each prefix sum (don\'t overwrite). Works for both positive and negative integers.'],
  },

  'next-greater-element-in-circular-array': {
    intuition: 'Extend the array conceptually by doubling it. Use monotone stack. For circular array, simulate double traversal.',
    algorithm: [
      'Traverse array twice (0 to 2n-1) using index % n.',
      'Monotone stack. For i in second pass: pop stack elements smaller than current, assign result.',
      'First pass builds stack; second pass resolves remaining.',
    ],
    pitfalls: ['Only assign result on first n elements. Traverse 2n times to handle circular wrap.'],
  },

  'stock-buy-and-sell-max-one-transaction-allowed': {
    intuition: 'Track minimum price seen so far. At each day, profit = price - min_so_far. Track maximum profit.',
    algorithm: [
      'min_price = prices[0], max_profit = 0.',
      'For each price: max_profit = max(max_profit, price - min_price). min_price = min(min_price, price).',
    ],
    pitfalls: ['Must buy before selling. Update min_price at the end (or in same step since profit uses current price).'],
  },

  'stock-buy-and-sell-max-2-transactions-allowed': {
    intuition: 'DP with states. Track best profit with at most 2 transactions. Two passes: forward for best single transaction up to day i, backward for best single transaction from day i.',
    algorithm: [
      'Forward pass: best1[i] = max profit from single transaction in prices[0..i].',
      'Backward pass: best2[i] = max profit from single transaction in prices[i..n-1].',
      'Answer = max(best1[i] + best2[i+1]) for all i.',
    ],
    pitfalls: ['Two transactions can share a day boundary. DP states: buy1, sell1, buy2, sell2.'],
  },

  'stock-buy-and-sell-with-cooldown': {
    intuition: 'DP: after selling, must wait one day. States: held (own stock), sold (just sold today), rest (cooldown passed).',
    algorithm: [
      'held = -infinity, sold = 0, rest = 0.',
      'For each price: new_held = max(held, rest - price). new_sold = held + price. new_rest = max(rest, sold).',
      'Return max(sold, rest) at end.',
    ],
    pitfalls: ['After selling (sold state), next day must be rest (cannot buy). After rest, can buy or rest.'],
  },

  'stock-span-problem': {
    intuition: 'Span = number of consecutive days <= current price ending at today. Use monotone stack of (price, span) pairs.',
    algorithm: [
      'Stack of (price, span). For each price p: span = 1. While stack not empty and stack.top.price <= p: span += stack.top.span. Pop.',
      'Push (p, span). Record span.',
    ],
    pitfalls: ['Store span in stack entry to avoid recomputing. Each element is processed at most twice.'],
  },

  'optimal-strategy-for-a-game': {
    intuition: 'DP: both players play optimally. dp[i][j] = max coins first player can collect from coins[i..j].',
    algorithm: [
      'dp[i][j]: if player takes coins[i], opponent plays optimally on [i+1,j]: dp[i+1][j] gives opponent max, player gets sum[i..j]-dp[i+1][j].',
      'If player takes coins[j]: similarly dp[i][j-1].',
      'dp[i][j] = max(coins[i] + sum[i+1][j] - dp[i+1][j], coins[j] + sum[i][j-1] - dp[i][j-1]).',
    ],
    pitfalls: ['dp[i][j] = what first player gets. Use range sum to compute what remains. Both pick optimally.'],
  },

  'wildcard-pattern-matching': {
    intuition: 'DP: dp[i][j] = true if pattern[0..i-1] matches string[0..j-1]. Handle * (matches any sequence) and ? (matches single char).',
    algorithm: [
      'dp[0][0] = true. dp[i][0] = dp[i-1][0] && pattern[i-1]==\'*\'.',
      'If pattern[i-1] is \'?\' or equal: dp[i][j] = dp[i-1][j-1].',
      'If pattern[i-1] is \'*\': dp[i][j] = dp[i-1][j] (match 0 chars) || dp[i][j-1] (match more chars).',
    ],
    pitfalls: ['\'*\' can match empty string. dp[i-1][j] = * matches empty. dp[i][j-1] = * absorbs one more char.'],
  },

  'shortest-path-in-weighted-undirected-graph': {
    intuition: 'Dijkstra on weighted undirected graph. Standard shortest path from source to all vertices.',
    algorithm: [
      'Min-heap with (dist, node). dist[] = infinity. dist[src] = 0.',
      'Process: pop min, relax all neighbors. Update dist if shorter path found.',
    ],
    pitfalls: ['Mark visited or check if dist[u] > current dist when popping to avoid redundant processing.'],
  },

  'safe-states': {
    intuition: 'A node is safe if all paths from it eventually lead to a terminal node (no cycle reachable). Use reverse graph + topological sort or DFS coloring.',
    algorithm: [
      'DFS with colors: white(0), gray(in-progress), black(safe).',
      'If node is gray when revisited: cycle ? not safe. If black: safe.',
      'Color each node after DFS as black (safe) if no cycle found.',
    ],
    pitfalls: ['A node is safe if it\'s not on a cycle and doesn\'t lead to a cycle. Coloring: gray=visiting, black=confirmed safe.'],
  },

  'longest-substring-with-distinct-characters': {
    intuition: 'Sliding window with at most k distinct characters (or all distinct). HashSet tracks current window characters.',
    algorithm: [
      'Window [l,r] with set of characters.',
      'Expand r. If duplicate: shrink l until unique.',
      'Track max window size.',
    ],
    pitfalls: ['Set vs frequency map: set suffices if all distinct; map needed for generic k distinct.'],
  },

  'koko-eating-bananas': {
    intuition: 'Binary search on eating speed k. At speed k, hours needed = sum(ceil(pile/k)). Find minimum k where hours <= H.',
    algorithm: [
      'lo=1, hi=max(piles).',
      'Feasibility(k): sum(ceil(pile/k)) <= H.',
      'Return minimum feasible k.',
    ],
    pitfalls: ['ceil(pile/k) = (pile+k-1)/k in integer arithmetic. Binary search on speed, not on hours.'],
  },

  'path-with-minimum-effort': {
    intuition: 'Binary search on maximum effort. Or Dijkstra where edge weight = abs(height difference) and we minimize the maximum edge on the path.',
    algorithm: [
      'Dijkstra with effort[i][j] = min effort to reach (i,j). effort = max(current_effort, abs(height diff)).',
      'Min-heap by effort. Return effort[m-1][n-1].',
    ],
    pitfalls: ['Minimize the maximum difference, not sum of differences. Use modified Dijkstra with max as combination operator.'],
  },

  'split-array-largest-sum': {
    intuition: 'Binary search on the largest sum. Check if we can split array into at most k subarrays where each sum <= mid.',
    algorithm: [
      'lo=max(nums), hi=sum(nums).',
      'Feasibility(mid): greedily fill subarrays, count splits. If splits <= k, feasible.',
      'Return minimum feasible mid.',
    ],
    pitfalls: ['Greedy: keep adding to current subarray until exceeds mid, then start new subarray. Count total subarrays needed.'],
  },

  'minimum-cost-of-ropes': {
    intuition: 'Greedy: always merge two smallest ropes. Use a min-heap. Total cost = sum of all intermediate merge costs.',
    algorithm: [
      'Add all lengths to min-heap.',
      'While heap size > 1: pop two smallest, merge cost = sum, push back. Add cost to total.',
    ],
    pitfalls: ['Same as Huffman encoding / minimum cost to combine. Greedy with min-heap gives optimal solution.'],
  },

  'target-sum': {
    intuition: 'Assign + or - to each number to reach target. DP on subset sums. Let P = set with +, total - P = negative set. Then 2P - total = target ? P = (target+total)/2.',
    algorithm: [
      'If (target+total) is odd or |target| > total: return 0.',
      'Count subsets with sum = (target+total)/2.',
    ],
    pitfalls: ['Transform to subset count problem. (target+total) must be even. Handle negative target by taking absolute value check.'],
  },

  'the-celebrity-problem': {
    intuition: 'A celebrity knows nobody but everyone knows them. Find such a person in O(n). Eliminate non-celebrities using two-pointer.',
    algorithm: [
      'Start with candidate=0. For each i from 1 to n-1: if knows(candidate, i), candidate=i.',
      'Verify: candidate knows no one (except self) and everyone knows candidate.',
    ],
    pitfalls: ['One pass to find candidate, one pass to verify. Candidate can only be the person who was never "known by no one".'],
  },

  'travelling-salesman-problem': {
    intuition: 'TSP: find minimum cost Hamiltonian cycle. DP with bitmask states: dp[mask][i] = min cost to visit exactly the nodes in mask, ending at node i.',
    algorithm: [
      'dp[1][0] = 0 (starting at node 0, visited only node 0).',
      'For each mask, for each node i in mask: for each j not in mask: dp[mask|(1<<j)][j] = min(dp[mask][j], dp[mask][i] + dist[i][j]).',
      'Answer = min(dp[(1<<n)-1][i] + dist[i][0]) for all i.',
    ],
    pitfalls: ['Time O(2^n * n^2). Feasible only for n <= 20. Final step: return to start node.'],
  },

  'unique-paths-in-a-grid': {
    intuition: 'Count paths from top-left to bottom-right in a grid with obstacles. DP: dp[i][j] = paths to reach (i,j).',
    algorithm: [
      'dp[0][0]=1 if not obstacle. dp[i][j] = dp[i-1][j] + dp[i][j-1] if not obstacle, else 0.',
    ],
    pitfalls: ['If start or end is obstacle: return 0. Check cell is open before adding paths.'],
  },

  'ways-to-reach-the-nth-stair': {
    intuition: 'Climb 1 or 2 stairs at a time. dp[n] = dp[n-1] + dp[n-2]. Fibonacci sequence with dp[1]=1, dp[2]=2.',
    algorithm: [
      'dp[0]=1, dp[1]=1. dp[i] = dp[i-1] + dp[i-2].',
    ],
    pitfalls: ['Base cases: 0 stairs = 1 way (empty), 1 stair = 1 way, 2 stairs = 2 ways. Can also generalize to k steps.'],
  },

  'print-anagrams-together': {
    intuition: 'Group strings that are anagrams of each other. Use sorted string as key.',
    algorithm: [
      'For each string: sort its characters to get key.',
      'Group by key using a map. Return groups.',
    ],
    pitfalls: ['Maintain insertion order for group stability. Sort each string O(L*logL) where L is max length.'],
  },

  'huffman-encoding': {
    intuition: 'Build optimal prefix-free code using a min-heap. Combine two least frequent symbols repeatedly.',
    algorithm: [
      'Min-heap of (frequency, node). While size > 1: pop two, create parent with sum frequency, push back.',
      'Assign codes by traversing tree: left=0, right=1.',
    ],
    pitfalls: ['Huffman tree can be non-unique if frequencies are equal. Output the codes for each character.'],
  },

  'construct-tree-from-inorder-preorder': {
    intuition: 'Preorder[0] is root. Find it in inorder to split left and right subtrees. Recurse.',
    algorithm: [
      'Root = preorder[0]. Index in inorder = k. Left subtree size = k.',
      'Recurse: left = (preorder[1..k], inorder[0..k-1]). Right = (preorder[k+1..], inorder[k+1..]).',
    ],
    pitfalls: ['Use a hash map for O(1) inorder lookups. Pass index ranges instead of slices.'],
  },

  'row-with-max-1s': {
    intuition: 'Find row with maximum 1s in a binary matrix where each row is sorted. Start from top-right corner, move left (1s) or down (0s).',
    algorithm: [
      'Start at (0, n-1). If cell is 1: move left (col--), update max row. If 0: move down (row++).',
    ],
    pitfalls: ['O(m+n) algorithm. Since rows are sorted, once you find a 1, all elements to the left are also 1.'],
  },

  'peak-element': {
    intuition: 'Binary search. A peak exists where arr[mid] > arr[mid-1] and arr[mid+1]. If arr[mid] < arr[mid+1]: peak is on right. Else: peak is on left or at mid.',
    algorithm: [
      'lo=0, hi=n-1.',
      'If arr[mid] < arr[mid+1]: lo=mid+1 (ascending, peak on right).',
      'Else: hi=mid (peak at mid or left).',
      'Return lo.',
    ],
    pitfalls: ['Assume arr[-1]=arr[n]=-infinity. A peak always exists. Binary search converges to a peak.'],
  },

  'count-subarrays-with-given-xor': {
    intuition: 'Prefix XOR. If prefix[r] XOR prefix[l-1] = k, then XOR of subarray [l,r] = k. Count pairs.',
    algorithm: [
      'Map from prefix_xor -> count. Initialize {0: 1}.',
      'For each element: prefix_xor ^= element. Count += map[prefix_xor ^ k]. Map[prefix_xor]++.',
    ],
    pitfalls: ['Initialize map with {0:1} for empty prefix. For each position, check if (current_xor ^ k) was seen before.'],
  },

  'longest-alternating-subsequence': {
    intuition: 'Greedy: count transitions between increases and decreases. Track last direction.',
    algorithm: [
      'If n==0: return 0. result=1, dir=0 (none yet).',
      'For each consecutive pair: if up and dir!=up: result++, dir=up. If down and dir!=down: result++, dir=down.',
    ],
    pitfalls: ['Just count direction changes. Equal elements don\'t contribute. DP also works: up[i] and down[i] arrays.'],
  },

  'permutations-of-a-string': {
    intuition: 'Backtracking: fix each character at the current position, recurse for remaining. Use swap-based or selection approach.',
    algorithm: [
      'For each index i from current to end: swap str[i] with str[current]. Recurse on current+1. Swap back.',
      'When current == end: add to result.',
    ],
    pitfalls: ['For distinct permutations: use a set to avoid duplicates, or sort and skip duplicates.'],
  },

  'weighted-job-scheduling': {
    intuition: 'DP on jobs sorted by end time. dp[i] = max profit using jobs from 1..i. Either take job i (binary search for last compatible job) or skip.',
    algorithm: [
      'Sort jobs by end time.',
      'dp[i] = max(dp[i-1], profit[i] + dp[last_compatible_job]).',
      'Binary search for last job ending <= start[i].',
    ],
    pitfalls: ['Job i is compatible with job j if end[j] <= start[i]. Binary search on sorted end times.'],
  },

  'find-all-triplets-with-zero-sum': {
    intuition: 'Sort array. For each element, use two pointers to find pairs summing to negation of that element.',
    algorithm: [
      'Sort. For each i from 0 to n-3: lo=i+1, hi=n-1.',
      'While lo<hi: if sum==0 record, lo++, hi--. Skip duplicates. If sum<0: lo++. If sum>0: hi--.',
    ],
    pitfalls: ['Skip duplicates to avoid repeated triplets. Same as 3Sum (LC 15).'],
  },

  'the-painters-partition-problemii': {
    intuition: 'Same as Capacity to Ship / Split Array Largest Sum. Binary search on maximum length any one painter paints.',
    algorithm: [
      'lo=max(boards), hi=sum(boards).',
      'Feasibility(mid): greedily assign boards, count painters needed <= k.',
      'Return minimum feasible mid.',
    ],
    pitfalls: ['Greedy: fill each painter as much as possible without exceeding mid. Count total painters needed.'],
  },

  'shortest-common-supersequence': {
    intuition: 'Build SCS from LCS DP table. LCS characters appear once; non-LCS characters from both strings each appear once.',
    algorithm: [
      'Build LCS DP table. Trace from (m,n) to (0,0).',
      'If s1[i]==s2[j]: take char, go diagonal. If from top: take s2[j]. If from left: take s1[i].',
      'Append remaining chars. Reverse.',
    ],
    pitfalls: ['Trace DP table carefully. Characters not in LCS must still appear in SCS.'],
  },

  'minimum-days-to-make-m-bouquets': {
    intuition: 'Binary search on number of days. At d days, count bouquets possible = sum of floor(consecutive_bloomed / k). Find minimum d.',
    algorithm: [
      'lo=min(bloomDay), hi=max(bloomDay).',
      'Feasibility(d): count bouquets. If >= m: feasible.',
    ],
    pitfalls: ['If n < m*k: impossible, return -1. Reset streak when flower not yet bloomed.'],
  },

  'nonoverlapping-intervals': {
    intuition: 'Minimum removals = n - max non-overlapping intervals. Greedy: sort by end time. Keep intervals with earliest end that don\'t overlap.',
    algorithm: [
      'Sort by end time. Track last end.',
      'If start >= last_end: keep it, update last_end.',
      'Else: remove it (count removal).',
    ],
    pitfalls: ['Sort by END time for greedy. This maximizes kept intervals, minimizing removals.'],
  },

  'number-of-distinct-subsequences': {
    intuition: 'DP: dp[i][j] = distinct subsequences of t[0..j-1] in s[0..i-1].',
    algorithm: [
      'dp[i][0] = 1 (empty subsequence). dp[0][j] = 0 for j>0.',
      'If s[i-1]==t[j-1]: dp[i][j] = dp[i-1][j-1] + dp[i-1][j].',
      'Else: dp[i][j] = dp[i-1][j].',
    ],
    pitfalls: ['Can match with current char or skip it. Optimize to O(n) space with 1D array.'],
  },

  'subarrays-with-sum-k': {
    intuition: 'Count subarrays with sum equal to k. Prefix sum + hashmap: count of prefix sums seen so far.',
    algorithm: [
      'Map {0:1}. running_sum=0, count=0.',
      'For each num: running_sum += num. count += map[running_sum-k]. map[running_sum]++.',
    ],
    pitfalls: ['Works for negative numbers too. Initialize map with {0:1} for subarrays starting at index 0.'],
  },

  'majority-vote': {
    intuition: 'Boyer-Moore Voting Algorithm. Find element appearing more than n/2 times.',
    algorithm: [
      'candidate=None, count=0.',
      'For each num: if count==0, candidate=num. if num==candidate, count++ else count--.',
      'Verify candidate (count passes are needed if majority not guaranteed).',
    ],
    pitfalls: ['Algorithm finds candidate for majority. If majority not guaranteed, verify in second pass.'],
  },

  'optimal-binary-search-tree': {
    intuition: 'Interval DP. dp[i][j] = minimum cost BST for keys i..j. Cost = sum of frequencies * depth.',
    algorithm: [
      'dp[i][j] = min over k in i..j: dp[i][k-1] + dp[k+1][j] + sum(freq[i..j]).',
      'Build for increasing interval lengths.',
    ],
    pitfalls: ['Key insight: adding a root k adds sum(freq[i..j]) to all nodes (depth increases by 1). Use precomputed prefix sums.'],
  },

  'count-derangements': {
    intuition: 'Derangement = permutation where no element appears in original position. D(n) = (n-1)*(D(n-1)+D(n-2)). DP.',
    algorithm: [
      'D(1)=0, D(2)=1.',
      'D(n) = (n-1) * (D(n-1) + D(n-2)).',
    ],
    pitfalls: ['Recurrence: place element i either in position of element j or element that was in j\'s position. Modular arithmetic needed for large n.'],
  },

  'anagram-palindrome': {
    intuition: 'A string can form a palindrome if at most one character has odd frequency.',
    algorithm: [
      'Count character frequencies.',
      'Count characters with odd frequency. If count <= 1: return true.',
    ],
    pitfalls: ['Even-length strings: all frequencies must be even. Odd-length: exactly one odd frequency allowed.'],
  },

  'flip-to-maximize-1s': {
    intuition: 'Find the longest subarray of 1s if you can flip one 0. Equivalent to longest subarray with at most one 0.',
    algorithm: [
      'Sliding window with at most one 0. Track last position of 0.',
      'When second 0 found: move left pointer past previous 0.',
    ],
    pitfalls: ['If no 0 exists: return n (all 1s already). Track previous 0 position for correct left pointer update.'],
  },

  'largest-number-in-k-swaps': {
    intuition: 'Greedy: find maximum digit in the remaining string, swap it to current position. Repeat for k swaps.',
    algorithm: [
      'For each position from left: find max digit in remaining str. If larger than current: swap, k--.',
      'If multiple max positions, swap rightmost to preserve future swaps.',
    ],
    pitfalls: ['Backtracking needed for optimal result. Greedy may not always be optimal without exhaustive search.'],
  },

  'sum-of-subarray-minimum': {
    intuition: 'For each element, find how many subarrays have it as minimum using monotone stack. Count subarrays where arr[i] is minimum = left_count * right_count.',
    algorithm: [
      'For each i: left[i] = distance to previous smaller (or equal) element. right[i] = distance to next smaller element.',
      'Contribution of arr[i] = arr[i] * left[i] * right[i].',
    ],
    pitfalls: ['Handle equal elements: use strictly less on one side to avoid double counting. Result mod 10^9+7.'],
  },

  'mobile-numeric-keypad': {
    intuition: 'Count N-digit sequences on phone keypad where consecutive digits are adjacent (including same). DP.',
    algorithm: [
      'adjacency: 0->[0,8], 1->[1,2,4], 2->[2,1,3,5], etc.',
      'dp[digit][len] = count of sequences of length len ending at digit.',
      'dp[d][l] = sum of dp[adj][l-1] for adj in adjacency[d].',
    ],
    pitfalls: ['0 is adjacent to 0 and 8. * and # are not used. Base: dp[d][1]=1 for all digits 0-9.'],
  },

  'painting-the-fence': {
    intuition: 'Count ways to paint n fences with k colors where no more than 2 consecutive fences have the same color.',
    algorithm: [
      'same[i] = ways where last two have same color.',
      'diff[i] = ways where last two have different color.',
      'same[i] = diff[i-1]. diff[i] = (same[i-1] + diff[i-1]) * (k-1).',
      'Answer = same[n] + diff[n].',
    ],
    pitfalls: ['No 3 consecutive same. After same, must differ. After diff, can either (but not 3rd same).'],
  },

  'stock-buy-and-sell-max-k-transactions-allowed': {
    intuition: 'DP: dp[i][j] = max profit with at most i transactions up to day j.',
    algorithm: [
      'dp[i][j] = max(dp[i][j-1], max over m < j of (dp[i-1][m] + prices[j] - prices[m])).',
      'Optimize: track max(dp[i-1][m] - prices[m]) as we scan j.',
    ],
    pitfalls: ['O(k*n) with optimization. If 2k >= n: unlimited transactions (same as problem II).'],
  },

  'count-all-triplets-with-given-sum-in-sorted-array': {
    intuition: 'Sort array. For each element, use two pointers on the rest. Count pairs summing to target-arr[i].',
    algorithm: [
      'For each i: lo=i+1, hi=n-1.',
      'If arr[lo]+arr[hi] < target-arr[i]: lo++. If > target: hi--. If ==: count pairs (handle duplicates).',
    ],
    pitfalls: ['When sum matches, count all valid (lo,hi) pairs with those values (use while loops to count duplicates).'],
  },

  'generate-all-binary-strings': {
    intuition: 'Backtracking: generate all 2^n binary strings recursively.',
    algorithm: [
      'DFS with current string. At each step: append 0 or 1, recurse to length n, backtrack.',
    ],
    pitfalls: ['Total 2^n strings. Use StringBuilder for efficiency.'],
  },

  'container-with-most-water': {
    intuition: 'Two pointers from both ends. Area = min(height[l], height[r]) * (r-l). Move the shorter side inward.',
    algorithm: [
      'l=0, r=n-1. max_area=0.',
      'While l<r: area = min(height[l],height[r])*(r-l). max_area = max. Move shorter side.',
    ],
    pitfalls: ['Moving shorter side can only increase area. Moving taller side can only decrease width without gain.'],
  },

  'longest-prefix-suffix': {
    intuition: 'Find length of longest proper prefix of s that is also a suffix. This is the last value in the KMP failure function.',
    algorithm: [
      'Compute KMP failure function (partial match table).',
      'Return lps[n-1] where lps is the prefix function array.',
    ],
    pitfalls: ['Must be proper prefix/suffix (not the whole string). KMP preprocessing gives this directly.'],
  },

  'search-pattern-kmpalgorithm': {
    intuition: 'KMP: precompute failure function for pattern. Use it to skip unnecessary comparisons in text.',
    algorithm: [
      'Compute lps[] (longest proper prefix-suffix) for pattern.',
      'Scan text with two pointers. On mismatch: use lps to skip back in pattern.',
    ],
    pitfalls: ['lps[i] = length of longest prefix of pattern[0..i] that is also a suffix. O(m+n) total.'],
  },

  'shortest-path-in-undirected-graph': {
    intuition: 'BFS on unweighted graph gives shortest path in terms of edge count.',
    algorithm: [
      'BFS from source. dist[] = -1 initially. dist[src]=0.',
      'BFS level by level. Return dist[].',
    ],
    pitfalls: ['BFS guarantees shortest path in unweighted graph. Returns -1 for unreachable nodes.'],
  },

  'minimum-window-subsequence': {
    intuition: 'Find smallest window in S that contains T as a subsequence. DP: dp[i][j] = start index of smallest window in S[0..i] containing T[0..j].',
    algorithm: [
      'Two-pointer: for each occurrence of T[0] in S, extend to find full T match, then shrink from start.',
      'Forward: find first index where S[i..] contains T. Backward: from that end, find last occurrence of T match.',
    ],
    pitfalls: ['Not substring but subsequence. Forward-backward two-pass approach is O(n*m).'],
  },

  'clone-an-undirected-graph': {
    intuition: 'BFS/DFS with a HashMap from original node to clone. For each original node, create clone and process its neighbors.',
    algorithm: [
      'Map: original -> clone. BFS queue.',
      'For each neighbor of original: if not in map, create clone and add to queue. Add clone to cloneNode.neighbors.',
    ],
    pitfalls: ['Use visited map to avoid infinite loops in cyclic graphs.'],
  },
  'nth-fibonacci-number': {
    intuition: 'Fibonacci: F(n) = F(n-1) + F(n-2). Use DP or matrix exponentiation for large n.',
    algorithm: [
      'Iterative: a=0, b=1. For i in 2..n: c=a+b, a=b, b=c. Return b.',
    ],
    pitfalls: ['Large n needs modular arithmetic. Matrix exponentiation gives O(log n).'],
  },

  'implementing-dijkstra-set-1-adjacency-matrix': {
    intuition: 'Dijkstra shortest path from source. Min-heap + relaxation.',
    algorithm: [
      'dist[] = Infinity. dist[src]=0. Min-heap. Relax edges greedily.',
    ],
    pitfalls: ['Works for non-negative weights. Use priority queue for O((V+E) log V).'],
  },

  'strongly-connected-components': {
    intuition: "Kosaraju's algorithm: two DFS passes. First on original graph, second on reversed graph in finish order.",
    algorithm: [
      'DFS on original, push finish order to stack.',
      'Transpose graph. DFS in reverse finish order. Each DFS = one SCC.',
    ],
    pitfalls: ['Or use Tarjan algorithm (one DFS, low-link values).'],
  },

  'check-for-balanced-tree': {
    intuition: 'Height-balanced: for every node, |height(left) - height(right)| <= 1. Post-order DFS returning -1 if unbalanced.',
    algorithm: [
      'DFS returns height. If |leftH - rightH| > 1: propagate -1 upward.',
    ],
    pitfalls: ['Bottom-up check avoids redundant computation. Return -1 as sentinel for unbalanced.'],
  },

  'shortest-source-to-destination-path': {
    intuition: 'BFS on grid from source. First time reaching destination = shortest path.',
    algorithm: [
      'BFS from (0,0). Return steps when reaching (n-1,m-1).',
    ],
    pitfalls: ['BFS guarantees shortest path in unweighted grid. Return -1 if unreachable.'],
  },

  'rat-in-a-maze-problem': {
    intuition: 'Find all paths from (0,0) to (n-1,n-1). Backtracking: try all 4 directions.',
    algorithm: [
      'DFS with visited array. At each cell: try D/L/R/U. Add path char. Backtrack if stuck.',
    ],
    pitfalls: ['Sort directions for lexicographically smallest paths. Mark visited to avoid cycles.'],
  },

  'word-boggle': {
    intuition: 'Find all dictionary words in grid using DFS from each cell. Trie for efficient prefix checking.',
    algorithm: [
      'Build Trie from dictionary. DFS from each cell: explore all 8 directions, check Trie prefix.',
      'When complete word found: add to result.',
    ],
    pitfalls: ['Mark visited cells during DFS, unmark on backtrack. Use Trie to prune dead-end prefixes.'],
  },

  'ways-to-tile-a-floor': {
    intuition: 'Count ways to tile 2xN floor with 1x2 tiles. Classic DP: dp[n] = dp[n-1] + dp[n-2] (Fibonacci-like).',
    algorithm: [
      'dp[0]=1, dp[1]=1. dp[n] = dp[n-1] + dp[n-2].',
    ],
    pitfalls: ['Tile horizontally (1 way for last 2 cols) or vertically (1 way for last col). Fibonacci recurrence.'],
  },

  'ways-to-tile-the-floor': {
    intuition:
      'Tile an n × m floor with unlimited 1 × m tiles placed horizontally (one full row) or vertically (m rows × one column). When fewer than m rows remain, only horizontal rows work (one layout). At exactly m rows, choose all-horizontal or all-vertical (two layouts). Beyond that, either add one horizontal row to a smaller board or stack a vertical block of height m.',
    algorithm: [
      'dp[i] = ways to tile first i rows.',
      'If i < m: dp[i] = 1 (horizontal rows only).',
      'If i = m: dp[i] = 2 (all horizontal or all vertical).',
      'If i > m: dp[i] = (dp[i − 1] + dp[i − m]) mod 10⁹ + 7.',
      'Return dp[n].',
    ],
    example: {
      input: 'n = 4, m = 4',
      steps: [
        'dp[1..3] = 1. dp[4] = dp[3] + dp[0] = 2 (four horizontals or four verticals).',
      ],
      output: '2',
    },
    pitfalls: [
      'Not the same as 2 × N domino tiling - tile length equals full row width m.',
      'Vertical placement needs n ≥ m; for n = 2, m = 3 only horizontals fit.',
      'Apply modulo on every addition for large n.',
    ],
  },

  'longest-k-unique-characters-substring': {
    intuition: 'Longest substring with exactly k unique characters. Sliding window with character frequency map.',
    algorithm: [
      'Window [l,r]. Frequency map. Expand r. If distinct > k: shrink l. If distinct == k: update max.',
    ],
    pitfalls: ['Exactly k distinct (not at most). Keep window with exactly k unique chars.'],
  },

  'sudoku-solver': {
    intuition: 'Fill empty cells (.) satisfying Sudoku constraints. Backtracking with row/col/box tracking.',
    algorithm: [
      'Find next empty cell. Try digits 1-9. If valid: place and recurse. Backtrack on failure.',
    ],
    pitfalls: ['Box index = (r/3)*3 + c/3. Check row, column, and 3x3 box for each digit.'],
  },

  'spirally-traversing-a-matrix': {
    intuition: 'Traverse matrix in spiral order: right, down, left, up, shrinking boundaries.',
    algorithm: [
      'top=0, bottom=m-1, left=0, right=n-1. Process each boundary layer inward.',
    ],
    pitfalls: ['Check boundaries after each direction to avoid double-counting single rows/columns.'],
  },

  'rotate-by-90-degree': {
    intuition: 'Rotate matrix 90 degrees clockwise: transpose then reverse each row.',
    algorithm: [
      'Transpose: swap matrix[i][j] and matrix[j][i]. Reverse each row.',
    ],
    pitfalls: ['For counter-clockwise: reverse each row then transpose. Or transpose and reverse each column.'],
  },

  'search-a-2d-matrix': {
    intuition: 'Search in matrix where rows and columns are sorted. Start at top-right corner: move left if too large, down if too small.',
    algorithm: [
      'Start at (0, n-1). While in bounds: if match: true. If too large: col--. If too small: row++.',
    ],
    pitfalls: ['O(m+n) staircase search. Start at top-right or bottom-left.'],
  },

  'minimum-cost-to-connect-all-points': {
    intuition: 'Minimum spanning tree on points using Manhattan distance. Prim or Kruskal.',
    algorithm: [
      'Prim: start from point 0. For each step: add closest unvisited point. Update distances.',
    ],
    pitfalls: ['Manhattan distance = |x1-x2| + |y1-y2|. Prim with array is O(n^2), acceptable for n<=1000.'],
  },

  'construct-binary-tree-from-parent-array': {
    intuition: 'Build binary tree from parent array where parent[i] = parent of node i (-1 for root).',
    algorithm: [
      'Create all nodes. For each i: if parent[i] == -1: root = i. Else: attach i as left or right child of parent[i].',
    ],
    pitfalls: ['Create nodes first, then link. Root has parent = -1.'],
  },

  'array-to-bst': {
    intuition: 'Convert sorted array to height-balanced BST. Recursively use middle element as root.',
    algorithm: [
      'mid = (lo + hi) / 2. root = arr[mid]. root.left = build(lo, mid-1). root.right = build(mid+1, hi).',
    ],
    pitfalls: ['Same as LC 108. Middle element as root ensures balance.'],
  },

  'count-pairs-whose-sum-is-less-than-target': {
    intuition: 'Count pairs with sum < target. Sort + two pointers.',
    algorithm: [
      'Sort. l=0, r=n-1. If nums[l]+nums[r] < target: count += r-l, l++. Else: r--.',
    ],
    pitfalls: ['When sum < target: all pairs with r fixed from l to r-1 also qualify. Count += r-l.'],
  },

  'boolean-matrix': {
    intuition: 'Set entire row and column to 1 if any 1 found. Two-pass with row/col markers.',
    algorithm: [
      'First pass: mark rows and cols that have 1. Second pass: set entire marked rows/cols to 1.',
    ],
    pitfalls: ['Use extra O(m+n) space for markers. Or use first row/col as markers (O(1) space).'],
  },

  'set-matrix-zeroes': {
    intuition: 'Set entire row and column to 0 if element is 0. Mark rows/cols first, then zero them.',
    algorithm: [
      'Find all (r,c) with 0. Collect rows and cols to zero. Zero them in second pass.',
    ],
    pitfalls: ['Do not zero while scanning (would create false zeros). Mark first, zero second.'],
  },

  'minimum-number-of-platforms-required-for-a-railway-station': {
    intuition: 'Maximum trains at station simultaneously. Sort arrivals and departures, two-pointer count overlapping intervals.',
    algorithm: [
      'Sort arrivals[], departures[]. Two pointers i (arrivals), j (departures).',
      'If arrivals[i] <= departures[j]: platform++, i++. Else: platform--, j++. Track max.',
    ],
    pitfalls: ['Classic interval scheduling. Minimum platforms = maximum overlap at any time.'],
  },

  'maximum-index': {
    intuition: 'Find max j-i where arr[j] >= arr[i]. Precompute left min array and right max array.',
    algorithm: [
      'leftMin[i] = min of arr[0..i]. rightMax[i] = max of arr[i..n-1].',
      'Two pointers on leftMin and rightMax. When leftMin[i] <= rightMax[j]: update ans, j++. Else i++.',
    ],
    pitfalls: ['Brute force O(n^2). Optimal: precompute + two pointers O(n).'],
  },

  'minimum-sum-partition': {
    intuition: 'Partition set into two subsets with minimum absolute difference. Subset sum DP.',
    algorithm: [
      'dp[i] = can we form sum i from the array. Find achievable sums closest to total/2.',
      'Answer = min(|total - 2*s|) for achievable s.',
    ],
    pitfalls: ['Standard subset sum DP. Target = total/2. Find closest achievable sum.'],
  },

  'leaders-in-an-array': {
    intuition: 'An element is a leader if it is greater than all elements to its right. Scan right to left.',
    algorithm: [
      'maxRight = arr[n-1]. Last element is always leader. Scan right to left: if arr[i] >= maxRight: leader, update maxRight.',
    ],
    pitfalls: ['Rightmost element is always a leader. Track running max from right.'],
  },

  'add-binary-strings': {
    intuition: 'Add two binary strings. Simulate binary addition with carry, right to left.',
    algorithm: [
      'Traverse both strings from right. Add digits + carry. Append result%2, carry = result/2.',
      'If lengths differ, continue with remaining digits. Append final carry if non-zero.',
    ],
    pitfalls: ['Use character arithmetic: digit = char - 48. Reverse result at end.'],
  },

  'ancestors-in-binary-tree': {
    intuition: 'Print all ancestors of a given node in binary tree. DFS that returns true when target found; nodes on return path are ancestors.',
    algorithm: [
      'Recursive DFS. If found in left or right subtree: print current node and return true.',
    ],
    pitfalls: ['Post-order DFS. Print node only after confirming target is in its subtree.'],
  },

  'array-duplicates': {
    intuition: 'Find all duplicates in an array of integers 1..n. Mark visited by negating at index nums[i]-1.',
    algorithm: [
      'For each num: idx = abs(num)-1. If nums[idx] < 0: it is a duplicate. Else: negate nums[idx].',
    ],
    pitfalls: ['Classic O(n) time O(1) space using sign-flip trick. Restore if needed after.'],
  },

  'articulation-point-ii': {
    intuition: 'Find all articulation points (cut vertices) in undirected graph. DFS with disc/low arrays.',
    algorithm: [
      'DFS tracking discovery time disc[] and low[] (earliest reachable ancestor).',
      'Node u is AP if: (1) root with 2+ children, or (2) non-root with child v where low[v] >= disc[u].',
    ],
    pitfalls: ['Root special case: it is AP iff it has 2+ DFS children. Track parent to avoid parent edge as back edge.'],
  },

  'bitonic-point': {
    intuition: 'Find the peak element in a bitonic (first increasing then decreasing) array. Binary search.',
    algorithm: [
      'Binary search: if arr[mid] > arr[mid+1]: peak in left half (inclusive). Else: in right half.',
    ],
    pitfalls: ['Guaranteed single peak. Binary search on the inflection point. Edge: first or last element.'],
  },

  'bst-with-dead-end': {
    intuition: 'Check if BST has a dead end: a leaf node where we cannot insert any new node. Track valid insertion range at each node.',
    algorithm: [
      'DFS passing [minVal, maxVal] range. At leaf: dead end if maxVal - minVal == 1.',
    ],
    pitfalls: ['Start range [1, INF] (positive integers only). Dead end when no integer fits between min and max.'],
  },

  'candy': {
    intuition: 'Distribute minimum candies so each child gets at least 1 and children with higher rating than neighbor get more. Two-pass greedy.',
    algorithm: [
      'Left pass: if ratings[i] > ratings[i-1]: candies[i] = candies[i-1]+1. Else: candies[i]=1.',
      'Right pass: if ratings[i] > ratings[i+1]: candies[i] = max(candies[i], candies[i+1]+1).',
    ],
    pitfalls: ['Same as LC 135. Two passes (left-to-right then right-to-left). Answer = sum of candies array.'],
  },

  'circle-of-strings': {
    intuition: 'Check if strings can be chained in a circle (each string starts with last char of previous). Eulerian circuit in directed graph.',
    algorithm: [
      'Build directed graph: edge from first char to last char of each string.',
      'Check: (1) all nodes with non-zero degree are connected (ignore zero-degree), (2) in-degree == out-degree for all nodes.',
    ],
    pitfalls: ['Eulerian circuit exists iff graph is connected (among used nodes) and all in-degrees equal out-degrees.'],
  },

  'count-set-bits': {
    intuition: 'Count total set bits from 1 to n. Use pattern: bits in range [0, 2^k-1] = k * 2^(k-1).',
    algorithm: [
      'Find highest bit k. Count contribution of each bit position separately.',
      'For bit i: count = (n/(2^(i+1))) * 2^i + max(0, n%(2^(i+1)) - 2^i + 1).',
    ],
    pitfalls: ['O(log n) solution. Or Brian Kernighan per number: O(n log n). Use mathematical approach for large n.'],
  },

  'count-the-number-of-possible-triangles': {
    intuition: 'Count triplets forming valid triangles. Sort + two pointers: for each largest side, count valid pairs.',
    algorithm: [
      'Sort array. For each k (largest side) from n-1 down to 2: two pointers i=0, j=k-1.',
      'If arr[i]+arr[j] > arr[k]: all pairs (i, i+1..j-1, k) valid, count += j-i, j--. Else i++.',
    ],
    pitfalls: ['Triangle inequality: sum of two smaller sides > largest. Sort first; largest side is arr[k].'],
  },

  'decode-the-string': {
    intuition: 'Decode run-length encoded string like "3[b2[ca]]". Stack-based decoding for nested encodings.',
    algorithm: [
      'Use two stacks: one for strings, one for numbers.',
      'On digit: build number. On "[": push current string and number. On "]": repeat top string by top number, append to previous.',
    ],
    pitfalls: ['Same as LC 394. Handle multi-digit numbers. Build current string char by char between brackets.'],
  },

  'frog-jump': {
    intuition: 'Frog jumps on stones; can jump k-1, k, or k+1 from current position. DP to check if last stone reachable.',
    algorithm: [
      'HashMap: stone -> set of valid jump sizes to reach it.',
      'For each jump k from current stone: if stone+k-1, stone+k, stone+k+1 exist: add to their sets.',
    ],
    pitfalls: ['Same as LC 403. Use HashMap<stone, Set<jump>>. Only works if first jump is exactly 1.'],
  },

  'generate-ip-addresses': {
    intuition: 'Generate all valid IPv4 addresses from a string of digits. Backtracking with 4 parts.',
    algorithm: [
      'Backtrack: place 3 dots. Each segment must be valid (0-255, no leading zeros except "0" itself).',
    ],
    pitfalls: ['Same as LC 93. Prune: segment > 255 or has leading zero. Exactly 4 segments, all digits used.'],
  },

  'get-min-from-stack': {
    intuition: 'Stack that supports getMin() in O(1). Maintain auxiliary min stack.',
    algorithm: [
      'Push: push to main stack; push min(val, minStack.top()) to minStack.',
      'Pop: pop both stacks. GetMin: return minStack.top().',
    ],
    pitfalls: ['Same as LC 155. Min stack always has current minimum at top. Both stacks stay in sync.'],
  },

  'k-closest-points-to-origin': {
    intuition: 'Find k closest points to origin by Euclidean distance. Max-heap of size k, or quickselect.',
    algorithm: [
      'Max-heap of size k on distance. For each point: if heap.size < k or dist < heap.top: add, pop if > k.',
      'Or quickselect: partial sort to find k smallest.',
    ],
    pitfalls: ['Compare dist^2 to avoid sqrt. Same as LC 973. O(n log k) with heap, O(n) with quickselect.'],
  },

  'k-largest-elements': {
    intuition: 'Find k largest elements in an array. Min-heap of size k.',
    algorithm: [
      'Maintain min-heap of size k. For each element: if > heap.top or heap.size < k: add, pop if > k.',
      'Result = heap contents.',
    ],
    pitfalls: ['Min-heap (not max-heap) for efficiency. O(n log k). Or sort descending, take first k.'],
  },

  'kth-smallest': {
    intuition: 'Find kth smallest element in unsorted array. Quickselect or min-heap.',
    algorithm: [
      'Quickselect: partition around pivot. If pivot index == k-1: return. Else recurse left or right.',
    ],
    pitfalls: ['Quickselect O(n) average, O(n^2) worst. For guaranteed O(n log k): use max-heap of size k.'],
  },

  'largest-divisible-subset': {
    intuition: 'Find largest subset where every pair (i,j) satisfies subset[i] % subset[j] == 0 or vice versa. Sort + LIS-style DP.',
    algorithm: [
      'Sort array. dp[i] = length of largest divisible subset ending at i.',
      'dp[i] = max(dp[j]+1) for all j < i where nums[i] % nums[j] == 0. Track parent pointers to reconstruct.',
    ],
    pitfalls: ['Same as LC 368. Sort first so divisibility is transitive downward. O(n^2) DP.'],
  },

  'largest-number-in-one-swap': {
    intuition: 'Make the largest number by performing at most one swap of two digits.',
    algorithm: [
      'From right to left: track the max digit seen so far and its position.',
      'From left to right: find first digit smaller than max digit to its right. Swap. Return result.',
    ],
    pitfalls: ['Same as LC 670. Scan right-to-left for max. Then left-to-right for first improvement opportunity.'],
  },

  'max-sum-increasing-subsequence': {
    intuition: 'Find maximum sum of increasing subsequence. LIS-style DP on sums.',
    algorithm: [
      'dp[i] = max sum of increasing subsequence ending at i.',
      'dp[i] = max(dp[j] + nums[i]) for all j < i where nums[j] < nums[i]. Base: dp[i] = nums[i].',
    ],
    pitfalls: ['Track sum, not length. O(n^2) DP. Answer = max(dp[]).'],
  },

  'missing-in-array': {
    intuition: 'Find missing number in array of 1..n. XOR approach: XOR all 1..n with all array elements.',
    algorithm: [
      'XOR all elements from 1 to n, then XOR all array elements. Result is the missing number.',
    ],
    pitfalls: ['Alternative: sum = n*(n+1)/2 - sum(array). XOR approach avoids overflow.'],
  },

  'non-repeating-character': {
    intuition: 'Find first non-repeating character in a string. Frequency array + second pass.',
    algorithm: [
      'Count frequency of each character. Scan string left to right: return first char with freq == 1.',
    ],
    pitfalls: ['Two passes: first count, then find. O(n) time. Return -1 if all repeat.'],
  },

  'number-of-occurrence': {
    intuition: 'Count occurrences of a target in sorted array. Binary search for leftmost and rightmost positions.',
    algorithm: [
      'Find first occurrence (lower_bound). Find last occurrence (upper_bound - 1).',
      'Count = last - first + 1 if first <= last.',
    ],
    pitfalls: ['Two binary searches. Same as LC 34. Check if target exists before computing count.'],
  },

  'palindrome-sentence': {
    intuition: 'Check if a sentence is a palindrome ignoring non-alphanumeric characters and case.',
    algorithm: [
      'Two pointers l=0, r=len-1. Skip non-alphanumeric. Compare lowercased. If mismatch: false.',
    ],
    pitfalls: ['Same as LC 125. Filter and compare. toLowerCase for case-insensitive check.'],
  },

  'pascal-triangle': {
    intuition: 'Generate Pascal triangle up to n rows. Each element = sum of two above.',
    algorithm: [
      'row[0] = row[end] = 1. For i in 1..end-1: row[i] = prevRow[i-1] + prevRow[i].',
    ],
    pitfalls: ['Same as LC 118. Build row by row. Each row has one more element than previous.'],
  },

  'predecessor-and-successor': {
    intuition: 'Find in-order predecessor and successor of a key in BST.',
    algorithm: [
      'BST search: if key < root: successor = root, recurse left. If key > root: predecessor = root, recurse right.',
      'If key == root: predecessor = rightmost of left subtree; successor = leftmost of right subtree.',
    ],
    pitfalls: ['Track predecessor and successor during BST traversal, not just at exact match.'],
  },

  'product-array-puzzle': {
    intuition: 'For each index i, product of all elements except nums[i]. No division, O(1) extra space.',
    algorithm: [
      'Left pass: result[i] = product of all elements left of i.',
      'Right pass: multiply result[i] by running product of all elements right of i.',
    ],
    pitfalls: ['Same as LC 238. Two passes. result[0]=1 (no elements left), result[n-1]=1 (no elements right).'],
  },

  'pythagorean-triplet': {
    intuition: 'Check if array contains a Pythagorean triplet (a^2 + b^2 = c^2). Square elements, sort, two-pointer.',
    algorithm: [
      'Square all elements and sort. For each c (largest), two pointers a=0, b=c-1.',
      'If a^2 + b^2 == c^2: true. If <: a++. If >: b--.',
    ],
    pitfalls: ['After squaring, problem reduces to: find triplet where largest = sum of other two. Standard two-pointer.'],
  },

  'queue-reversal': {
    intuition: 'Reverse a queue using a stack. Push all elements to stack, then pop back to queue.',
    algorithm: [
      'Dequeue all into stack. Then pop from stack back into queue.',
    ],
    pitfalls: ['Stack reverses order. Alternative: recursive approach using call stack.'],
  },

  'reverse-words': {
    intuition: 'Reverse the words in a sentence. Split by spaces, reverse word list, join.',
    algorithm: [
      'Split on whitespace. Reverse array of words. Join with single space.',
    ],
    pitfalls: ['Handle multiple spaces and leading/trailing spaces. Same as LC 151.'],
  },

  'root-to-leaf-paths': {
    intuition: 'Print all root-to-leaf paths in a binary tree. DFS tracking current path.',
    algorithm: [
      'DFS. Append current node to path. At leaf: print/store path. Backtrack by removing last node.',
    ],
    pitfalls: ['Use list to track path. Backtrack: remove last element after both recursive calls return.'],
  },

  'stickler-thief': {
    intuition: 'Maximum sum of non-adjacent elements (house robber). DP: include or skip each element.',
    algorithm: [
      'dp[i] = max(dp[i-1], dp[i-2] + arr[i]). Base: dp[0]=arr[0], dp[1]=max(arr[0],arr[1]).',
    ],
    pitfalls: ['Same as LC 198. Cannot pick two consecutive elements. O(n) time, O(1) space with two variables.'],
  },

  'stickler-thief-ii': {
    intuition: 'Circular house robber: houses arranged in circle so first and last are adjacent. Run linear robber twice.',
    algorithm: [
      'Case 1: rob houses 0..n-2. Case 2: rob houses 1..n-1. Answer = max of both cases.',
    ],
    pitfalls: ['Same as LC 213. Cannot rob both first and last. Solve two linear sub-problems.'],
  },

  'second-largest': {
    intuition: 'Find second largest element in array without sorting. Single pass tracking max and second max.',
    algorithm: [
      'max1 = max2 = INT_MIN. For each num: if num > max1: max2=max1, max1=num. Else if num > max2 and num != max1: max2=num.',
    ],
    pitfalls: ['Handle duplicates: second largest must be strictly less than largest. Return -1 if no second largest exists.'],
  },

  'segregate-0s-and-1s': {
    intuition: 'Move all 0s to left and 1s to right in one pass. Dutch national flag with two values.',
    algorithm: [
      'Two pointers: left=0, right=n-1. While left < right: skip 0s from left, skip 1s from right. Swap and advance both.',
    ],
    pitfalls: ['O(n) single pass. No auxiliary space. Similar to partition step in quicksort.'],
  },

  'single-number': {
    intuition: 'Find element that appears once when all others appear twice. XOR of all elements cancels pairs.',
    algorithm: [
      'result = 0. For each num: result ^= num. Return result.',
    ],
    pitfalls: ['XOR is self-inverse: a^a=0, a^0=a. Same as LC 136. O(n) time, O(1) space.'],
  },

  'square-root-of-a-number': {
    intuition: 'Integer square root (floor). Binary search in range [1, n].',
    algorithm: [
      'Binary search: if mid*mid == n: return mid. If mid*mid < n: ans=mid, lo=mid+1. Else hi=mid-1.',
    ],
    pitfalls: ['Use long to avoid overflow in mid*mid. Same as LC 69. Return floor value.'],
  },

  'symmetric-tree': {
    intuition: 'Check if binary tree is a mirror of itself. Recursive pair comparison.',
    algorithm: [
      'isMirror(left, right): both null=true; one null=false; values differ=false; recurse: isMirror(left.left,right.right) && isMirror(left.right,right.left).',
    ],
    pitfalls: ['Same as LC 101. Compare outer pair and inner pair simultaneously.'],
  },

  'toeplitz-matrix': {
    intuition: 'Check if matrix is Toeplitz: every diagonal from top-left to bottom-right has same value.',
    algorithm: [
      'For each cell (i,j) not in first row/col: check matrix[i][j] == matrix[i-1][j-1].',
    ],
    pitfalls: ['Same as LC 766. Only check non-boundary cells. O(m*n) time.'],
  },

  'top-k-frequent-in-array': {
    intuition: 'Find k most frequent elements. HashMap frequency count + min-heap of size k.',
    algorithm: [
      'Count frequencies. Min-heap of size k on frequency. For each element: add to heap, pop if size > k.',
      'Result = heap contents.',
    ],
    pitfalls: ['Same as LC 347. Min-heap keeps top-k most frequent. Bucket sort gives O(n) alternative.'],
  },

  'total-decoding-messages': {
    intuition: 'Count ways to decode digit string (1=A..26=Z). DP with one and two digit choices.',
    algorithm: [
      'dp[i] = ways to decode s[0..i-1]. dp[i] += dp[i-1] if s[i-1] valid single. dp[i] += dp[i-2] if s[i-2..i-1] in 10..26.',
    ],
    pitfalls: ['Same as LC 91. Handle leading zeros: "0" alone is invalid. "10","20" are valid two-digit decodings.'],
  },

  'transpose-of-matrix': {
    intuition: 'Transpose: swap matrix[i][j] and matrix[j][i] for all i < j.',
    algorithm: [
      'For i in 0..n-1: for j in i+1..n-1: swap(matrix[i][j], matrix[j][i]).',
    ],
    pitfalls: ['Only swap upper triangle to avoid double-swapping. For non-square: create new matrix.'],
  },

  'validate-an-ip-address': {
    intuition: 'Validate IPv4: four octets 0-255 separated by dots, no leading zeros.',
    algorithm: [
      'Split on ".". Must have exactly 4 parts. Each part: numeric, no leading zero, value 0-255.',
    ],
    pitfalls: ['Empty parts, leading zeros (except "0" itself), non-numeric chars are all invalid. Same as LC 468.'],
  },

  'missing-element-of-ap': {
    intuition: 'Find missing element in arithmetic progression. Binary search on expected vs actual difference.',
    algorithm: [
      'Common diff d = (arr[n-1] - arr[0]) / n. Binary search: if arr[mid] == arr[0]+mid*d: missing in right half. Else left half.',
    ],
    pitfalls: ['Exactly one element is missing. Compute d carefully. Binary search on index deviation.'],
  },

  'move-all-zeroes-to-end': {
    intuition: 'Move all zeros to end while maintaining relative order of non-zeros. Two-pointer in-place.',
    algorithm: [
      'pos=0. For each num: if non-zero: arr[pos++]=num. Fill arr[pos..n-1] with 0.',
    ],
    pitfalls: ['Same as LC 283. Single pass for non-zeros, then fill zeros. No extra space needed.'],
  },

  'multiply-two-strings': {
    intuition: 'Multiply two large numbers represented as strings. Grade school multiplication.',
    algorithm: [
      'Result has at most m+n digits. For each pair (i,j): result[i+j+1] += (s1[i]-48)*(s2[j]-48).',
      'Propagate carry right to left. Strip leading zeros.',
    ],
    pitfalls: ['Same as LC 43. Use int array of size m+n. Handle carry propagation. Check for "0" inputs.'],
  },

  'n-digit-numbers-with-increasing-digits': {
    intuition:
      'List every n-digit number whose decimal digits strictly increase left to right. For n = 1, single digits 0 through 9 qualify. For n > 1, the first digit cannot be 0 (otherwise it would not be n digits long). Backtracking appends the next digit from a minimum bound upward - each choice must be larger than the previous digit.',
    algorithm: [
      'If n == 1: return 0, 1, …, 9.',
      'Else call generate(st = 1, length n): when current string length is n, push Integer.valueOf(current).',
      'For digit d from st to 9: recurse with next bound st = d + 1 and append d.',
      'Return the collected list in generation order.',
    ],
    example: {
      input: 'n = 2',
      steps: [
        'Start with 1 → append 2..9 giving 12..19.',
        'Start with 2 → append 3..9 giving 23..29.',
        'Continue until first digit 8 → only 89.',
      ],
      output: '[12, 13, …, 89] (36 numbers = C(9,2))',
    },
    pitfalls: [
      'Handle n = 1 separately - 0 is valid only for single-digit output.',
      'Next digit loop starts at st, not st − 1, to keep strict increase.',
      'Use StringBuilder or string concat; Integer.valueOf parses the finished n-digit string.',
    ],
  },

  'n-meetings-in-one-room': {
    intuition: 'Maximum meetings in one room (activity selection). Greedy: sort by end time, greedily pick non-overlapping.',
    algorithm: [
      'Sort by end time. Track last end. For each meeting: if start > last end: select, update last end.',
    ],
    pitfalls: ['Classic interval scheduling. Sort by end, not start. O(n log n). Same as LC 435 complement.'],
  },

  'next-smallest-palindrome': {
    intuition: 'Find the smallest palindrome larger than given number. Mirror the left half; if not larger, increment middle.',
    algorithm: [
      'Copy left half to right half (mirrored). If result <= original: increment middle digit and propagate carry, re-mirror.',
      'Handle all-9s edge case: result is 10...01.',
    ],
    pitfalls: ['Three cases: direct mirror works, mirror < original (increment mid), all nines. Careful carry handling.'],
  },

  'pairs-with-difference-k': {
    intuition: 'Count pairs with difference exactly k. Sort + binary search, or hashset.',
    algorithm: [
      'For each element x: check if x+k exists in set. Avoid double counting.',
    ],
    pitfalls: ['k=0: count pairs of equal elements. k>0: check each element for x+k. Use set for O(n) lookup.'],
  },

  'police-and-thieves': {
    intuition: 'Maximum number of police-thief pairs where each can catch within k distance. Two-pointer on sorted positions.',
    algorithm: [
      'Collect positions of police and thieves. Sort both. Two pointers: match if |p-t| <= k.',
    ],
    pitfalls: ['If not matched (distance too large): advance the pointer with smaller position. Count successful matches.'],
  },

  'rotate-array': {
    intuition: 'Rotate array to the right by k steps. Three-reversal trick.',
    algorithm: [
      'k = k % n. Reverse all. Reverse first k. Reverse rest.',
    ],
    pitfalls: ['Same as LC 189. Handle k >= n with modulo. Three reversals = O(n) in-place.'],
  },

  'search-in-a-sorted-matrix': {
    intuition: 'Search in matrix where each row is sorted and first element of row > last of previous. Binary search treating as 1D.',
    algorithm: [
      'Treat m x n matrix as sorted array of m*n elements. Binary search with index mapping: row=mid/n, col=mid%n.',
    ],
    pitfalls: ['Same as LC 74. 1D binary search with 2D index conversion. O(log(m*n)).'],
  },

  'sorted-subsequence-of-size-3': {
    intuition: 'Find any three indices i<j<k where arr[i]<arr[j]<arr[k]. Track prefix minimum and suffix maximum.',
    algorithm: [
      'leftMin[i] = min of arr[0..i]. rightMax[i] = max of arr[i..n-1].',
      'For each j: if leftMin[j] < arr[j] < rightMax[j]: found.',
    ],
    pitfalls: ['Similar to LC 334 (increasing triplet subsequence). O(n) with two auxiliary arrays.'],
  },

  'sorting-elements-of-an-array-by-frequency': {
    intuition: 'Sort elements by frequency (descending). For equal frequency, sort by value (ascending or first occurrence).',
    algorithm: [
      'Count frequencies. Sort with custom comparator: primary=freq desc, secondary=value asc.',
    ],
    pitfalls: ['Stable sort ensures consistent ordering for equal frequencies. Use HashMap for frequencies.'],
  },

  'sum-pair-closest-to-target': {
    intuition: 'Find pair with sum closest to target. Sort + two pointers tracking minimum difference.',
    algorithm: [
      'Sort. l=0, r=n-1. Track minDiff and best pair. If sum < target: l++. If sum > target: r--. If equal: return.',
    ],
    pitfalls: ['Same as LC 1679 variant. Sort first. Update best when |sum - target| < minDiff.'],
  },

  'strings-rotations-of-each-other': {
    intuition: 'Check if two strings are rotations of each other. If s2 is in s1+s1, they are rotations.',
    algorithm: [
      'If lengths differ: false. Else: check if s2 is substring of (s1+s1).',
    ],
    pitfalls: ['Same as LC 796. KMP or indexOf on concatenated string. O(n) with KMP, O(n^2) with naive substring.'],
  },

  'maximum-connected-group': {
    intuition: 'Find maximum 1s after flipping one 0 in binary matrix. For each 0: sum of neighboring component sizes + 1.',
    algorithm: [
      'Union-Find to label connected components and their sizes.',
      'For each 0: collect unique neighboring component roots. Sum their sizes + 1.',
    ],
    pitfalls: ['Same as LC 827. Union-Find tracks component sizes. Avoid double-counting same component neighbors.'],
  },

  'minimum-deletions': {
    intuition: 'Minimum deletions to make string have distinct character frequencies. Sort frequencies, greedily decrement.',
    algorithm: [
      'Count frequencies. Sort descending. For each freq: if already used: decrement until unique or 0.',
    ],
    pitfalls: ['Same as LC 1647. Use a set of used frequencies. Greedy: reduce until you find unused frequency or 0.'],
  },

  'meeting-rooms': {
    intuition: 'Check if a person can attend all meetings (no overlaps). Sort by start, check for overlaps.',
    algorithm: [
      'Sort intervals by start. For i in 1..n-1: if intervals[i].start < intervals[i-1].end: overlap, return false.',
    ],
    pitfalls: ['Same as LC 252. Sort by start time. Overlap if next start < previous end.'],
  },

  'meeting-rooms-iii': {
    intuition: 'Find the room holding the most meetings when n rooms available. Assign to earliest-free room, track counts.',
    algorithm: [
      'Sort meetings by start. Min-heap of (end_time, room_id) for busy rooms; sorted set of free rooms.',
      'For each meeting: free rooms whose end <= start. Assign to lowest-indexed free room. Track count per room.',
    ],
    pitfalls: ['Same as LC 2402. Two priority queues: free rooms (sorted by id) and busy rooms (sorted by end time).'],
  },

  'minimum-weight-cycle': {
    intuition:
      'Every simple cycle of at least three vertices has a unique highest indexed vertex k, flanked by two distinct neighbors i and j that are both smaller than k. In Floyd Warshall, right before we allow vertex k as an intermediate, dist[i][j] holds the shortest path between i and j using only vertices strictly less than k. That path cannot touch k, so adding the direct edges (i, k) and (k, j) forms a valid cycle whose maximum vertex is k. Checking all pairs i < j < k before relaxing through k finds the lightest cycle in cubic time, while self loops and parallel edges are caught while loading the weight matrix.',
    algorithm: [
      'Initialize weight and dist matrices with a safe infinity and 0 on the diagonal.',
      'Load each undirected edge once (v > u): record self loops and parallel edge two cycles, and keep the lightest edge per pair.',
      'For each k from 0 to V - 1, check all i < j < k with edges (i, k) and (k, j) and minimize dist[i][j] + w[i][k] + w[k][j].',
      'Relax dist[i][j] and its symmetric entry dist[j][i] through k for all j > i.',
      'Return the minimum cycle weight found, or -1 if none exists.',
    ],
    example: {
      input: 'V = 5, edges = [[0,1,2],[1,2,2],[1,3,1],[1,4,1],[0,4,3],[2,3,4]]',
      steps: [
        'When k = 4, dist[0][1] is 2 using only vertices below 4.',
        'Adding edges (0, 4) of weight 3 and (4, 1) of weight 1 gives cycle 0, 1, 4, 0 of weight 6.',
        'No lighter cycle exists, so the answer is 6.',
      ],
      output: '6',
    },
    pitfalls: [
      'Check cycles before updating dist with k. Checking after would allow paths that already pass through k and produce invalid walks.',
      'Use a safe infinity such as 1e8 so adding three values never overflows a 32 bit integer.',
      'In an undirected adjacency list each edge appears twice; process only v > u so you do not mistake the reverse direction for a parallel edge.',
      'Exploiting symmetry by updating only j > i and mirroring dist[j][i] cuts the relaxation work in half.',
    ],
  },

  'minimum-height-roots': {
    intuition:
      'The roots that minimize tree height are the center of the tree, and a tree has either one center or two adjacent centers. Peeling leaves layer by layer reveals them: every current degree 1 node is removed together, degrees of their neighbors drop, and new leaves appear. After enough rounds only one or two nodes remain, and those are exactly the minimum height roots. Single node and two node trees are base cases that return their vertices immediately. Sorting the final list keeps the output stable for the judge.',
    algorithm: [
      'If V is 1 return [0]. If V is 2 return [0, 1].',
      'Build a degree array from the adjacency list and enqueue every degree 1 leaf.',
      'While more than two vertices remain, dequeue the current leaf layer, decrement neighbor degrees, and enqueue any neighbor that reaches degree 1.',
      'Collect the remaining queue contents, sort them, and return that list.',
    ],
    example: {
      input: 'path adj = [[1],[0,2],[1]]',
      steps: [
        'Leaves 0 and 2 are trimmed in the first round.',
        'Only vertex 1 remains, which is the unique minimum height root.',
      ],
      output: '[1]',
    },
    pitfalls: [
      'Stop when two nodes remain, not one. A path of even edge count has two centers.',
      'Use the adjacency list degrees directly. Rebuilding an edge list is unnecessary.',
      'ArrayDeque is a better Java queue than LinkedList for this peel.',
      'Isolated degree 0 nodes only appear for V = 1 under a tree input.',
    ],
  },

  '2d-difference-array': {
    intuition: 'Apply range updates on a 2D matrix efficiently. Difference array lets you add value to submatrix in O(1) then reconstruct in O(m*n).',
    algorithm: [
      'For update (r1,c1,r2,c2,val): diff[r1][c1]+=val, diff[r1][c2+1]-=val, diff[r2+1][c1]-=val, diff[r2+1][c2+1]+=val.',
      'Reconstruct: prefix sum row-wise then column-wise.',
    ],
    pitfalls: ['2D extension of 1D difference array. Four corners of the rectangle update. O(1) per update, O(m*n) to reconstruct.'],
  },

  '2d-submatrix-sum-queries': {
    intuition: 'Answer submatrix sum queries in O(1) using 2D prefix sums.',
    algorithm: [
      'prefix[i][j] = sum of matrix[0..i-1][0..j-1]. Query(r1,c1,r2,c2) = prefix[r2+1][c2+1] - prefix[r1][c2+1] - prefix[r2+1][c1] + prefix[r1][c1].',
    ],
    pitfalls: ['Inclusion-exclusion principle. Build prefix in O(m*n), each query O(1). Same as LC 304.'],
  },

  'all-subsets-xor-sum': {
    intuition: 'Sum of XOR of all subsets equals (bitwise OR of all elements) * 2^(n-1).',
    algorithm: [
      'Compute OR of all elements. Multiply by 2^(n-1).',
    ],
    pitfalls: ['Mathematical insight: each bit that appears in any element contributes 2^(n-1) to the total XOR sum.'],
  },

  'alternate-positive-and-negative-numbers': {
    intuition: 'Rearrange array so positive and negative numbers alternate. Two-pointer or collect and interleave.',
    algorithm: [
      'Collect positives and negatives separately. Interleave: place at even/odd indices.',
      'If counts differ: append remaining at end.',
    ],
    pitfalls: ['Maintain relative order if required. If counts differ, extras go at end. O(n) with extra space.'],
  },

  'alternative-sorting': {
    intuition: 'Sort such that first element is max, second is min, third is second max, etc. Sort then interleave.',
    algorithm: [
      'Sort ascending. Two pointers: left=0 (min side), right=n-1 (max side). Alternately pick from right then left.',
    ],
    pitfalls: ['Pick largest first at odd positions, smallest at even positions (or vice versa per problem spec).'],
  },

  'and-in-range': {
    intuition: 'Bitwise AND of all numbers from L to R. Common prefix of L and R in binary.',
    algorithm: [
      'While L != R: R >>= 1, L >>= 1, count shifts. Answer = L << count.',
    ],
    pitfalls: ['Same as LC 201. Shift both right until equal (find common prefix). Shift result back left.'],
  },

  'assign-mice-holes': {
    intuition: 'Assign n mice to n holes to minimize maximum distance. Sort both, match greedily.',
    algorithm: [
      'Sort mice positions and hole positions. Pair mice[i] with holes[i]. Answer = max(|mice[i]-holes[i]|).',
    ],
    pitfalls: ['Greedy: sorted pairing minimizes max distance. Proof by exchange argument.'],
  },

  'balancing-consonants-and-vowels-ratio': {
    intuition: 'Find substring where count of vowels equals count of consonants. Prefix count difference + hashmap.',
    algorithm: [
      'Track running (vowels - consonants). Use hashmap to find subarrays with difference = 0.',
    ],
    pitfalls: ['Reduce to "subarray with sum 0" via encoding vowels as +1 and consonants as -1. Hashmap of first occurrence.'],
  },

  'brackets-in-matrix-chain-multiplication': {
    intuition: 'Print the parenthesization of matrix chain multiplication with optimal order. Reconstruct from DP split table.',
    algorithm: [
      'Standard MCM DP: dp[i][j] = min operations. split[i][j] = optimal split point k.',
      'Reconstruct: recursively print (A_i..A_k)(A_{k+1}..A_j) using split table.',
    ],
    pitfalls: ['Same DP as matrix chain multiplication but with full parenthesization output. Recursion on split[][].'],
  },

  'bridge-and-torch': {
    intuition:
      'Everyone starts on the near side, the bridge holds at most two people, and the torch must travel with every crossing. After the times are in order, the fastest person and the second fastest person are the only ones who need to come back. The slow people should cross in pairs and stay on the far side. There are two sensible ways to move the current two slowest people. In the first, the two fastest cross, the fastest returns, the two slowest cross, and the second fastest returns. In the second, the fastest escorts the slowest person and returns, then escorts the next slowest and returns. Both plans leave the same people on the near side, so the cheaper plan can be chosen on its own. The choice only compares twice the second fastest time with the fastest time plus the next slowest time. When three people remain, they finish with the fastest person making both returns. When two remain, they cross once. The given times are distinct and at most 100000, so they can be ordered by scanning which values are present.',
    algorithm: [
      'If only one person is present, return that person time.',
      'Find the largest time, mark every given time as present, and write the present values back in increasing order.',
      'Remember the fastest time and the second fastest time.',
      'While at least four people are still being counted from the slow end, add the slowest time, the fastest time, and the smaller of twice the second time and the fastest time plus the next slowest time.',
      'Drop those two slowest people and repeat.',
      'If three people remain, add the fastest, second, and third times.',
      'If two people remain, add the second time.',
      'Return the total.',
    ],
    example: {
      input: 'times = [1, 2, 5, 8]',
      steps: [
        'The times are already in order. The fastest time is 1 and the second time is 2.',
        'For 5 and 8, twice the second time is 4, and the fastest time plus 5 is 6. The cheaper extra cost is 4.',
        'That step adds 8 plus 1 plus 4, which is 13. It covers 1 and 2 crossing, 1 returning, 5 and 8 crossing, and 2 returning.',
        'Two people remain, so add the second time, 2.',
        'The total is 13 plus 2, which is 15.',
      ],
      output: '15',
    },
    pitfalls: [
      'A pair crosses at the slower person pace, so the cost of a pair is the larger of the two times.',
      'The torch must return with a person. It cannot be thrown back.',
      'Always compare both return plans. Using only the fastest person as the escort is not always cheapest.',
      'With one person, the answer is that person time. With two people, the answer is the slower time.',
      'The total can grow past a 32 bit integer when many people have large times, so add the costs in a wider integer before returning.',
    ],
  },

  'bridge-edge-in-a-graph': {
    intuition: 'Check if a specific edge (u,v) is a bridge. Remove it, check if v is still reachable from u.',
    algorithm: [
      'Remove edge (u,v). BFS/DFS from u. If v not reachable: it is a bridge.',
    ],
    pitfalls: ['Simple approach: single DFS after removing edge. Or use Tarjan bridge algorithm for all bridges at once.'],
  },

  'case-specific-sorting-of-strings': {
    intuition: 'Sort string keeping uppercase letters at their original positions and lowercase at theirs, but each group sorted independently.',
    algorithm: [
      'Extract uppercase chars and sort. Extract lowercase chars and sort.',
      'Rebuild: place sorted uppercase at original uppercase positions, sorted lowercase at original lowercase positions.',
    ],
    pitfalls: ['Do not mix cases. Keep position types fixed; only sort within each type group.'],
  },

  'check-for-power': {
    intuition: 'Check if a number is a power of 2 (or given base k). Bit trick for power of 2.',
    algorithm: [
      'Power of 2: n > 0 && (n & (n-1)) == 0.',
      'Power of k: repeatedly divide by k; check remainder is 0 and quotient reaches 1.',
    ],
    pitfalls: ['Edge case: n=1 is k^0 for any k. n=0 is never a power. For k=1: only n=1.'],
  },

  'chocolate-pickup-ii': {
    intuition: 'Two robots collect chocolates from grid, starting at (0,0) and (0,n-1), moving down each step. 3D DP.',
    algorithm: [
      'dp[row][c1][c2] = max chocolates when robot1 at col c1 and robot2 at col c2 on given row.',
      'Transition: try all 9 combinations of moves (3 choices each). If c1==c2: count once.',
    ],
    pitfalls: ['Same as LC 1463. Since both on same row, only track (row, c1, c2). Count shared cell once.'],
  },

  'coin-piles': {
    intuition: 'Find maximum coins collectible where you pick coins from adjacent piles with given rules.',
    algorithm: [
      'DP or greedy based on problem constraints. If picking alternating: max sum of every other element.',
    ],
    pitfalls: ['Read constraints carefully: specific rule about which piles can be combined. Often a DP on sorted piles.'],
  },

  'consecutive-1s-not-allowed': {
    intuition: 'Count binary strings of length n with no two consecutive 1s.',
    algorithm: [
      'dp[i][0] = strings of length i ending in 0. dp[i][1] = strings ending in 1.',
      'dp[i][0] = dp[i-1][0] + dp[i-1][1]. dp[i][1] = dp[i-1][0]. Answer = dp[n][0] + dp[n][1].',
    ],
    pitfalls: ['Fibonacci-like recurrence. dp[n] = fib(n+2). Answer grows as Fibonacci sequence.'],
  },

  'construct-an-array-from-its-pair-sum-array': {
    intuition: 'Given pairSum[i] = arr[i]+arr[i+1], recover original array. Use first two pair sums to find first element.',
    algorithm: [
      'arr[0]+arr[1]=pairSum[0], arr[1]+arr[2]=pairSum[1], arr[0]+arr[2]=pairSum[2].',
      'arr[0] = (pairSum[0]-pairSum[1]+pairSum[2])/2. Derive rest: arr[i+1] = pairSum[i] - arr[i].',
    ],
    pitfalls: ['Solve system of equations for first element. All pair sums must be consistent.'],
  },

  'count-subset-with-target-sum-ii': {
    intuition: 'Count subsets with given sum where array may have duplicates. DP with proper handling of duplicate elements.',
    algorithm: [
      'Sort array. DP similar to 0-1 knapsack: dp[j] = count of subsets with sum j.',
      'For each num: update dp right-to-left (0-1 knapsack style).',
    ],
    pitfalls: ['Same as LC 416 count variant. Handle duplicates: 0-1 knapsack treats each element independently.'],
  },

  'count-unique-vowel-strings': {
    intuition: 'Count strings of length n containing all 5 vowels at least once. Inclusion-exclusion on vowel alphabet.',
    algorithm: [
      'Total strings with exactly all 5 vowels = inclusion-exclusion: subtract missing one vowel, add back two missing, etc.',
    ],
    pitfalls: ['Stars and bars with inclusion-exclusion. Or DP: dp[i][mask] = strings of length i containing vowels in mask.'],
  },

  'cutting-binary-string': {
    intuition: 'Minimum cuts to partition binary string into parts each representing a power of 2. DP with precomputed valid substrings.',
    algorithm: [
      'Precompute: for each substring, check if it is a power of 2 (no leading zeros, convert and check).',
      'DP: dp[i] = min cuts for s[0..i-1]. dp[i] = min(dp[j]+1) for all j where s[j..i-1] is power of 2.',
    ],
    pitfalls: ['Check power of 2 carefully: no leading zeros. Large binary strings need BigInteger or string comparison.'],
  },

  'expression-contains-redundant-bracket-or-not': {
    intuition: 'Check if expression has redundant brackets like ((a+b)). Stack-based: if operator found before closing bracket, brackets are non-redundant.',
    algorithm: [
      'Push everything except ")". On ")": pop until "(". If top after "(" pop has no operator: redundant.',
    ],
    pitfalls: ['Redundant bracket: closing bracket pops "()" with no operator between them. Track operator presence between brackets.'],
  },

  'find-h-index': {
    intuition: 'Find H-index: max h such that researcher has h papers with >= h citations. Sort descending, find crossover.',
    algorithm: [
      'Sort citations descending. For each i: if citations[i] >= i+1: h = i+1. Else break.',
    ],
    pitfalls: ['Same as LC 274. Sort descending, h-index is the largest i where citations[i] >= i+1 (1-indexed).'],
  },

  'finding-profession': {
    intuition:
      'The organization forms a perfect binary tree: level 1 starts with an Engineer at position 1. Each node has a left and right child whose professions follow fixed inheritance rules, but when a parent sits at an even position those left/right roles swap. Instead of simulating the entire tree down to the target level, walk upward from the given position and track how many right-child steps flip the starting profession.',
    algorithm: [
      'Initialize flip = 0 (starting profession at position 1 is Engineer).',
      'While pos > 1:',
      '  If pos is even, set flip = 1 - flip (right child toggles profession).',
      '  Move to parent with pos = (pos + 1) / 2.',
      'If flip is 0, return "Engineer"; otherwise return "Doctor".',
    ],
    example: {
      input: 'level = 3, pos = 5',
      steps: [
        'Start at pos = 5 (odd): no flip, parent = (5 + 1) / 2 = 3.',
        'At pos = 3 (odd): no flip, parent = 2.',
        'At pos = 2 (even): flip becomes 1, parent = 1.',
        'Reached root; one toggle from Engineer gives Doctor.',
      ],
      output: 'Doctor',
    },
    pitfalls: [
      'Only even positions (right children) toggle flip while climbing upward.',
      'Parent index is (pos + 1) / 2, not pos / 2.',
      'Do not build the full tree level by level; the upward walk is O(log level).',
    ],
  },

  'game-of-xor': {
    intuition: 'XOR of XOR of all subarrays. Mathematical: element at index i contributes based on count of subarrays containing it.',
    algorithm: [
      'Element arr[i] appears in (i+1)*(n-i) subarrays. If this count is odd: XOR it into result.',
    ],
    pitfalls: ['Count occurrences: arr[i] is in subarrays starting at 0..i ending at i..n-1. Multiply counts.'],
  },

  'game-with-string': {
    intuition: 'Minimize maximum frequency after removing k characters. Priority queue on frequency counts.',
    algorithm: [
      'Count frequencies. Max-heap. Remove k characters from highest-frequency chars one by one.',
      'Actually: greedily reduce top frequencies. Max-heap, pop top, decrement, push back. Repeat k times.',
    ],
    pitfalls: ['Greedy: always remove from most frequent. After k removals, answer = top of heap.'],
  },

  'largest-subarray-of-0s-and-1s': {
    intuition: 'Find largest subarray with equal count of 0s and 1s. Replace 0 with -1, find max subarray with sum=0.',
    algorithm: [
      'Replace 0s with -1. Prefix sum approach: find max (j-i) where prefix[i] == prefix[j].',
      'HashMap stores first occurrence index of each prefix sum.',
    ],
    pitfalls: ['Same as LC 525. Transform then use prefix sum hashmap. Initialize map with {0: -1}.'],
  },

  'largest-unblocked-submatrix': {
    intuition:
      'Blocked cells split the grid into horizontal and vertical strips. The largest all-1 submatrix must lie entirely between two consecutive blocked rows and two consecutive blocked columns. So collect blocked row/column indices, add grid boundaries, sort, and maximize (row gap) × (column gap).',
    algorithm: [
      'Gather all blocked row indices and column indices from the input.',
      'Append sentinel boundaries: rows 0 and n+1, columns 0 and m+1.',
      'Sort both lists.',
      'maxRowGap = maximum of (blockedRows[i] - blockedRows[i-1] - 1) over consecutive pairs.',
      'maxColGap = same for columns.',
      'Return maxRowGap * maxColGap.',
    ],
    example: {
      input: 'n = 3, m = 3, blocked = [[1,1]]',
      steps: [
        'Rows with boundaries: [0,1,4] → gaps 0 and 2 → maxRowGap = 2.',
        'Columns with boundaries: [0,1,4] → maxColGap = 2.',
        'Largest unblocked rectangle area = 2 × 2 = 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Include 0 and n+1 (not n) as row boundaries - gaps count interior rows only.',
      'Duplicate blocked indices are fine after sorting; gaps are between consecutive distinct boundaries.',
      'If every row or column is blocked, a gap can be 0 and the answer is 0.',
    ],
  },

  'last-digit-of-ab': {
    intuition:
      'The last digit of a^b depends only on the last digit of a and the exponent modulo 4 (for bases 2, 3, 7, 8). a and b can be huge strings - never parse them fully. Special cases: b = "0" gives last digit 1; a = "0" gives 0. Reduce b using its last two digits mod 4; if the remainder is 0, use 4 instead so the power cycle is correct.',
    algorithm: [
      'If b equals "0", return 1.',
      'If a equals "0", return 0.',
      'Let num1 = last digit of a.',
      'Let num2 = last two digits of b (or last digit if shorter); set num2 = num2 % 4, then if num2 == 0 use 4.',
      'Return (num1^num2) % 10.',
    ],
    example: {
      input: 'a = "12", b = "34"',
      steps: [
        'Last digit of a → 2.',
        'Last two digits of b → 34; 34 % 4 = 2.',
        '2^2 = 4 → last digit 4.',
        'Check: 12^34 ends in 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'b = "0" means a^0 → last digit 1, not 0.',
      'When b % 4 == 0, use exponent 4 - a^0 would break the 2/3/7/8 cycle.',
      'Only the last one or two digits of b are needed for mod 4; do not use BigInteger for full b.',
    ],
  },

  'last-moment-before-all-ants-fall-out': {
    intuition: 'Ants on a plank walk to edges; when they collide they reverse. Key insight: collision = pass-through. Answer = max distance any ant travels.',
    algorithm: [
      'Ignore collisions (ants just pass through). Max time = max(max(left_positions), max(n - right_positions)).',
    ],
    pitfalls: ['Same as LC 1503. Collision = pass-through trick. Just find the ant that takes longest to reach its end.'],
  },

  'left-rotate-matrix-k-times': {
    intuition: 'Left rotate each row of matrix by k positions. Use modulo to handle k > cols.',
    algorithm: [
      'For each row: new_row[i] = old_row[(i+k) % n].',
    ],
    pitfalls: ['Rotate left by k = rotate right by (n-k). Build new array or use reversal trick.'],
  },

  'linked-list-matrix': {
    intuition: 'Construct a linked list from matrix in diagonal order. Traverse diagonals from bottom-left to top-right.',
    algorithm: [
      'Collect diagonals (d = row+col is constant per diagonal). Sort diagonals by index.',
      'Link nodes in order: diagonal 0, then 1, etc.',
    ],
    pitfalls: ['Each diagonal has d = row+col. Within diagonal: row decreases as col increases. Build linked list in traversal order.'],
  },

  'ncr': {
    intuition: 'Compute nCr (binomial coefficient) mod p. Pascal triangle DP or Fermat little theorem with modular inverse.',
    algorithm: [
      'Pascal: dp[i][j] = dp[i-1][j-1] + dp[i-1][j] mod p.',
      'For large n: precompute factorials and modular inverses. nCr = n! * modinv(r!) * modinv((n-r)!) mod p.',
    ],
    pitfalls: ['Pascal for small n. Modular inverse for large n (when p is prime use Fermat: a^(p-2) mod p).'],
  },

  'number-of-bst-from-array': {
    intuition: 'Count structurally unique BSTs from given array. Sort array; count depends only on subtree sizes.',
    algorithm: [
      'After sorting, this equals Catalan number C(n) = C(2n,n)/(n+1). Or DP: dp[n] = sum(dp[i]*dp[n-1-i]).',
    ],
    pitfalls: ['Unique BSTs from n distinct values = nth Catalan number. Same as LC 96.'],
  },

  'add-1-to-a-linked-list-number': {
    intuition: 'Add 1 to number stored in linked list. Reverse list, add 1 with carry, reverse back. Or recursively carry from end.',
    algorithm: [
      'Recursive: add 1 to last node. If sum >= 10: carry = 1, node.val = 0. Propagate carry back.',
      'If carry remains after head: insert new node with value 1 at front.',
    ],
    pitfalls: ['Reverse-add-reverse is simpler iteratively. Recursive carry propagation is cleaner but uses O(n) stack.'],
  },

  'all-numbers-with-specific-difference': {
    intuition: 'Find all pairs in array with absolute difference equal to k. Sort + two pointers or hashset lookup.',
    algorithm: [
      'Sort array. Two pointers i=0, j=1. If diff == k: record, advance both. If diff < k: j++. Else i++.',
    ],
    pitfalls: ['Handle duplicates carefully. If k=0: find all duplicate pairs. Sort + two-pointer avoids duplicates naturally.'],
  },

  'ascii-range-sum': {
    intuition: 'Sum of ASCII values of characters in a given range. Iterate and accumulate.',
    algorithm: [
      'For each character in string within range [l, r]: add its ASCII value to sum.',
    ],
    pitfalls: ['Straightforward string scan with index bounds. Cast char to int for ASCII value.'],
  },

  'closest-three-sum': {
    intuition: 'Find triplet with sum closest to target. Sort + two pointers for each anchor.',
    algorithm: [
      'Sort. For each i: two pointers l=i+1, r=n-1. Track minimum |sum-target|. Move pointers based on comparison.',
    ],
    pitfalls: ['Same as LC 16. Sort first. Update closest on each iteration. Early exit if exact match found.'],
  },

  'count-increasing-subarrays': {
    intuition: 'Count number of strictly increasing subarrays. For each run of length L: contributes L*(L+1)/2 subarrays.',
    algorithm: [
      'Track run length of current increasing sequence. When broken: count += run*(run+1)/2, reset run=1.',
      'Add final run at end.',
    ],
    pitfalls: ['A run of length L has L*(L+1)/2 strictly increasing subarrays (length 1,2,...,L). Sum over all runs.'],
  },

  'count-matching-subsequences': {
    intuition:
      'Count how many ways s2 appears as a subsequence of s1 (not necessarily contiguous). Process s1 left to right: dp[j] stores match counts for prefix s2[0..j−1]. When the current s1 character equals s2[j−1], every prior way to match s2[0..j−2] can extend with this character, so add dp[j−1] to dp[j].',
    algorithm: [
      'Let n = |s1|, m = |s2|. dp[0] = 1 (empty subsequence of s2).',
      'For each character charS1 in s1:',
      'Loop j from m down to 1; if charS1 == s2[j−1]: dp[j] = (dp[j] + dp[j−1]) % MOD.',
      'Return dp[m] modulo 10⁹ + 7.',
    ],
    example: {
      input: 's1 = "rabbbit", s2 = "rabbit"',
      steps: [
        'Three ways to pick the extra b positions among matches for rabbit.',
        'Each matching s1 index choice yields one distinct subsequence alignment.',
      ],
      output: '3',
    },
    pitfalls: [
      'Iterate j backwards so dp[j−1] still reflects the previous s1 prefix.',
      'dp[j] keeps its value when characters do not match (implicit skip).',
      'Apply modulo on every addition - counts grow quickly.',
    ],
  },

  'count-indices-to-balance-even-and-odd-sums': {
    intuition: 'Count indices where prefix sum of even-indexed and odd-indexed elements are equal.',
    algorithm: [
      'Running evenSum and oddSum. At each index: if evenSum == oddSum: increment count.',
    ],
    pitfalls: ['Update running sums based on current index parity. Check equality after each update.'],
  },

  'count-pairs-divisible-by-k': {
    intuition:
      'Pair (i, j) counts only if (arr[i] + arr[j]) is divisible by k. Work modulo k: sums are divisible exactly when remainders r and (k − r) % k match. Scan once while tracking how many earlier elements had each remainder.',
    algorithm: [
      'Create freq[0 … k−1], initialized to 0.',
      'For each num: rem = num % k, need = (k − rem) % k.',
      'Add freq[need] to the answer (pairs with current element).',
      'Increment freq[rem].',
      'Return the total count.',
    ],
    example: {
      input: 'arr = [1, 5, 7, 11], k = 6',
      steps: [
        'num=1: rem=1, need=5, freq[5]=0 → count=0; freq[1]=1.',
        'num=5: rem=5, need=1, freq[1]=1 → count=1 (pair 1+5); freq[5]=1.',
        'num=7: rem=1, need=5, freq[5]=1 → count=2 (pair 5+7); freq[1]=2.',
        'num=11: rem=5, need=1, freq[1]=2 → count=4 (pairs with both 1s); freq[5]=2.',
      ],
      output: '4',
    },
    pitfalls: [
      'need = (k − rem) % k handles rem = 0 (pairs both ≡ 0 mod k).',
      'Count freq[need] before incrementing freq[rem] so an element does not pair with itself.',
      'Use long for the answer if n is large - count can exceed 32-bit range.',
    ],
  },

  'count-pairs-sum-in-matrices': {
    intuition: 'Count pairs (one from each matrix) whose sum equals a target. Sort one matrix, binary search or two-pointer.',
    algorithm: [
      'Flatten and sort matrix1. For each element in matrix2: binary search for (target - elem) in matrix1.',
    ],
    pitfalls: ['O(m*n * log(m*n)). Alternatively: one sorted ascending, one sorted descending, two-pointer on flattened arrays.'],
  },

  'count-the-coprimes': {
    intuition: 'Count pairs of indices (i, j) where gcd(arr[i], arr[j]) == 1 (coprime). Euler totient / brute force for small arrays.',
    algorithm: [
      'For each pair (i,j): if gcd(arr[i], arr[j]) == 1: count++.',
      'Optimization: precompute gcd or use inclusion-exclusion on prime factors.',
    ],
    pitfalls: ['Brute force O(n^2 log max) is often acceptable. For large arrays: sieve-based approach.'],
  },

  'count-ways-to-nth-stairorder-does-not-matter': {
    intuition: 'Count ways to reach nth stair using steps 1 or 2 (order does NOT matter). Same as coin change count with coins {1,2}.',
    algorithm: [
      'dp[i] = number of unordered ways to reach stair i. dp[i] = dp[i-1] + (i%2==0 ? 1 : 0) ... actually: floor(n/2) + 1.',
    ],
    pitfalls: ['Unordered: only care about how many 2-steps used. If k two-steps: uses 2k + (n-2k) one-steps. k = 0..n/2, so answer = floor(n/2) + 1.'],
  },

  'count-x-in-range-of-a-sorted-array': {
    intuition: 'Count occurrences of x in sorted rotated array. Binary search for left and right bounds.',
    algorithm: [
      'Use lower_bound and upper_bound binary search to find first and last positions of x.',
      'Count = upper_bound - lower_bound.',
    ],
    pitfalls: ['Two binary searches. Handle rotated sorted array by adjusting search range.'],
  },

  'coverage-of-all-zeros-in-a-binary-matrix': {
    intuition:
      'Coverage measures how many 1-cells are immediately next to each 0-cell. Scan the grid; for every zero, check the four orthogonal neighbors (left, right, up, down). Each neighbor that equals 1 adds one to the answer. The result is the total number of zero-one adjacencies counted from the zero side.',
    algorithm: [
      'Initialise count = 0.',
      'For each cell (i, j) where matrix[i][j] == 0:',
      'If j > 0 and matrix[i][j - 1] == 1, increment count.',
      'If j < m - 1 and matrix[i][j + 1] == 1, increment count.',
      'If i > 0 and matrix[i - 1][j] == 1, increment count.',
      'If i < n - 1 and matrix[i + 1][j] == 1, increment count.',
      'Return count.',
    ],
    example: {
      input: 'matrix = [[0,1],[1,0]]',
      steps: [
        'Zero at (0,0): right is 1 → +1; bottom is 1 → +1.',
        'Zero at (1,1): left is 1 → +1; top is 1 → +1.',
        'Total coverage = 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Check array bounds before each neighbor access.',
      'Only four directions - diagonals do not count.',
      'This is adjacency counting, not multi-source BFS distance.',
    ],
  },

  'delete-alternate-nodes': {
    intuition: 'Delete every alternate node in linked list (keep first, delete second, keep third, etc.).',
    algorithm: [
      'Traverse: curr = head. While curr and curr.next: curr.next = curr.next.next. curr = curr.next.',
    ],
    pitfalls: ['Simple pointer manipulation. Ensure the "next" link skips the deleted node cleanly.'],
  },

  'delete-node-in-doubly-linked-list': {
    intuition: 'Delete a node from doubly linked list given a pointer to it.',
    algorithm: [
      'node.prev.next = node.next (if prev exists). node.next.prev = node.prev (if next exists).',
      'Handle head/tail edge cases.',
    ],
    pitfalls: ['O(1) deletion if pointer given. Update both prev and next neighbor pointers.'],
  },

  'delete-nodes-with-greater-on-right': {
    intuition:
      'A node should be removed when some value to its right is strictly larger, so the surviving list is exactly the subsequence of nodes that are not dominated by anything on their right. Processing from right to left makes the decision local: once the suffix is already filtered, the current node stays only if it is at least as large as the suffix head.',
    algorithm: [
      'Base case: if head is null or head.next is null, return head.',
      'Recursively filter the suffix starting at head.next; let tp be the returned head.',
      'If tp.data > head.data, skip head and return tp.',
      'Otherwise set head.next = tp and return head.',
    ],
    example: {
      input: 'head = 12 -> 20 -> 4 -> 15 -> 10',
      steps: [
        'Filter suffix from 20: filtered tail becomes 20 -> 15 -> 10.',
        'At 4: suffix head 20 > 4, so delete 4.',
        'At 20: suffix head 15 is not greater than 20, keep 20 -> 15 -> 10.',
        'At 12: suffix head 20 > 12, so delete 12.',
      ],
      output: '20 -> 15 -> 10',
    },
    pitfalls: [
      'Compare against the filtered suffix head, not the original next node.',
      'When tp.data > head.data, return tp directly; do not leave a dangling head reference.',
      'An iterative right-to-left pass with a running maximum also works in O(1) extra space.',
    ],
  },

  'deletion-and-reverse-in-circular-linked-list': {
    intuition: 'Delete a node from and reverse a circular linked list.',
    algorithm: [
      'Delete: find node before target (traverse until next == target). Relink to skip target.',
      'Reverse: standard linked list reverse but reconnect last node to new head.',
    ],
    pitfalls: ['Circular: tail.next == head. On deletion: traverse the full circle to find predecessor. On reverse: fix the circularity after reversal.'],
  },

  'design-minmax-queue': {
    intuition: 'Queue supporting O(1) min and max queries. Use two deques (one for min, one for max) alongside main queue.',
    algorithm: [
      'Enqueue x: pop from back of minDeque while back > x; pop from back of maxDeque while back < x. Push to both.',
      'Dequeue: if front of minDeque == front of queue: pop minDeque. Same for maxDeque. Pop main queue.',
    ],
    pitfalls: ['Monotonic deques maintain min and max. Front of each deque is current min/max. O(1) amortized per operation.'],
  },

  'difference-check': {
    intuition: 'Check if two strings are anagrams or differ in exactly one character transposition.',
    algorithm: [
      'Count character frequency difference. If all zeros: anagram. If exactly two chars differ by symmetric amounts: single swap.',
    ],
    pitfalls: ['Sort both and compare, or use frequency array difference. Edge case: same string with repeated characters.'],
  },

  'distribute-candies': {
    intuition: 'Distribute minimum candies satisfying neighbor rating constraint. Two-pass greedy.',
    algorithm: [
      'Left pass: if ratings[i] > ratings[i-1]: candies[i] = candies[i-1]+1. Right pass: if ratings[i] > ratings[i+1]: candies[i] = max(candies[i], candies[i+1]+1).',
    ],
    pitfalls: ['Same as LC 135. Two directional passes. Sum of all candies array is the answer.'],
  },

  'divisible-by-13': {
    intuition: 'Check if large number (given as string) is divisible by 13. Iterative modulo on digits.',
    algorithm: [
      'Process digit by digit: remainder = (remainder * 10 + digit) % 13.',
    ],
    pitfalls: ['Standard modular arithmetic for large numbers. O(n) where n = number of digits.'],
  },

  'elements-in-range-a-b': {
    intuition: 'Count or find elements in a sorted array within range [a, b]. Binary search for lower and upper bounds.',
    algorithm: [
      'lower = lower_bound(a), upper = upper_bound(b). Count = upper - lower.',
    ],
    pitfalls: ['Two binary searches. Same as LC 34 extended to a range. O(log n).'],
  },

  'equalize-all-prefix-sums': {
    intuition:
      'For each prefix arr[0..i], the optimal target to minimize total adjustment cost is the middle element arr[j] where j = floor(i/2). Split the prefix into a left segment [0..j] and right segment [j+1..i]. The cost to make every element equal to arr[j] is the sum of absolute differences on both sides, computed in O(1) with running prefix sums.',
    algorithm: [
      'Maintain sumUpToI (prefix sum through index i) and sumUpToHalf (prefix sum through j = i/2).',
      'When i is even, extend sumUpToHalf by arr[i/2] and set j = i/2.',
      'Let midEle = arr[j], leftSize = j + 1, rightSize = i - j.',
      'leftCost = |midEle * leftSize - sumUpToHalf|.',
      'rightCost = |(sumUpToI - sumUpToHalf) - midEle * rightSize|.',
      'Append leftCost + rightCost to the answer for this prefix.',
    ],
    example: {
      input: 'arr = [2, 4, 6]',
      steps: [
        'i = 0: j = 0, single element → cost 0.',
        'i = 1: j = 0, left [2] cost 0, right [4] needs |4 − 2| = 2 → total 2.',
        'i = 2: j = 1, left [2,4] with target 4 costs |6 − 8| = 2, right [6] costs |6 − 4| = 2 → total 4.',
      ],
      output: '[0, 2, 4]',
    },
    pitfalls: [
      'Extend sumUpToHalf only on even i - j stays floor(i/2) on odd indices.',
      'rightWindowSum = sumUpToI − sumUpToHalf, not a separate loop.',
      'Use long if values are large enough to overflow int products.',
    ],
  },

  'equalize-the-towers': {
    intuition: 'Minimum cost to equalize tower heights where cost = sum of |final - original| for each tower.',
    algorithm: [
      'Optimal target height minimizes total deviation. For sum of absolute deviations: target = median.',
    ],
    pitfalls: ['Median minimizes L1 distance. Sort towers, take median, compute cost. O(n log n).'],
  },

  'towers-reaching-both-stations': {
    intuition:
      'Station 1 sits on the top and left borders; station 2 on the bottom and right. A tower can receive a signal from a border if there is a path of adjacent cells with non-decreasing heights from that border. Run two DFS flood-fills and count cells marked by both.',
    algorithm: [
      'DFS from every top-row and left-column cell into station1[][] (vis1).',
      'DFS from every bottom-row and right-column cell into station2[][] (vis2).',
      'In DFS at (i,j), visit unvisited neighbors where mat[ni][nj] >= mat[i][j].',
      'Count cells where station1[i][j] && station2[i][j].',
    ],
    example: {
      input: 'heights matrix with border stations',
      steps: [
        'From top/left borders, flood all cells reachable via non-decreasing steps.',
        'From bottom/right borders, flood similarly for station 2.',
        'Cells in the intersection are towers reached by both stations.',
      ],
      output: 'count of overlapping cells',
    },
    pitfalls: [
      'Movement rule is mat[neighbor] >= mat[current] - you can only step uphill or level.',
      'Seed DFS from entire borders, not just corners.',
      'Mark visited in the boolean grid to avoid infinite loops on cycles of equal height.',
    ],
  },

  'exactly-one-swap': {
    intuition: 'Check if string can become another with exactly one swap of characters.',
    algorithm: [
      'Find positions of differences. If 2 differences: check swapping those positions makes strings equal.',
      'If 0 differences: must have at least one duplicate character (swap same chars).',
    ],
    pitfalls: ['Exactly 2 diff positions: verify cross-swap. 0 differences: valid only if duplicate char exists for identity swap.'],
  },

  'extract-the-number-from-the-string': {
    intuition: 'Extract all numeric substrings from a string and compute their sum or return them.',
    algorithm: [
      'Scan: when digit found, collect consecutive digits to form number. Add to result.',
    ],
    pitfalls: ['Handle multi-digit numbers by accumulating. Use isDigit check. Parse each numeric run.'],
  },

  'facing-the-sun': {
    intuition: 'Count buildings that can see the sunrise (no taller building to the left). Scan left to right tracking max height.',
    algorithm: [
      'maxH = 0. For each building: if height > maxH: count++, maxH = height.',
    ],
    pitfalls: ['First building always sees sun. Each subsequent: sees sun only if taller than all previous. O(n).'],
  },

  'farthest-smaller-right': {
    intuition: 'For each element, find the farthest index to the right with a smaller value. Monotonic stack + precomputed suffix.',
    algorithm: [
      'Process from right to left. For each i: binary search in stack for largest j > i with arr[j] < arr[i].',
    ],
    pitfalls: ['Different from next smaller element (farthest not nearest). Binary search in monotone stack for furthest valid index.'],
  },

  'find-only-repetitive-element-from-1-to-n-1': {
    intuition: 'Array of length n with values 1..n-1, one repeated. XOR or sum formula to find duplicate.',
    algorithm: [
      'Sum formula: duplicate = sum(array) - n*(n-1)/2.',
      'XOR: XOR all array elements with 1..n-1. Remaining XOR is the duplicate.',
    ],
    pitfalls: ['Sum can overflow for large n; use long. XOR is clean and O(n) O(1).'],
  },

  'find-rectangle-with-corners-as-1': {
    intuition: 'Find if any rectangle exists with all four corners as 1 in binary matrix. For each row pair, check column overlap.',
    algorithm: [
      'For each row: store set of column indices with 1. For each pair of rows: if two cols are 1 in both rows: rectangle found.',
    ],
    pitfalls: ['O(m^2 * n) with hashset per row. For each row pair: intersect their column sets. If intersection >= 2: true.'],
  },

  'form-a-palindrome': {
    intuition: 'Minimum insertions to make string a palindrome. LPS (Longest Palindromic Subsequence) DP.',
    algorithm: [
      'min_insertions = n - LPS(s). LPS = LCS(s, reverse(s)).',
    ],
    pitfalls: ['Same as LC 516 complement. LPS via LCS with reversed string. O(n^2) DP.'],
  },

  'generate-permutations-of-an-array': {
    intuition: 'Generate all permutations of an array. Backtracking with swap-at-current-position.',
    algorithm: [
      'Backtrack: swap arr[start] with arr[i] for i in start..n-1. Recurse with start+1. Swap back.',
    ],
    pitfalls: ['Same as LC 46. O(n! * n) total. For unique elements only. For duplicates: sort and skip duplicates.'],
  },

  'get-minimum-squares': {
    intuition: 'Minimum number of perfect squares summing to n. BFS or DP.',
    algorithm: [
      'DP: dp[i] = min(dp[i - j*j] + 1) for all j where j*j <= i. Base: dp[0]=0.',
    ],
    pitfalls: ['Same as LC 279. Precompute squares up to sqrt(n). O(n * sqrt(n)) DP. BFS gives same result.'],
  },

  'graph-diameter': {
    intuition:
      'In a tree, or any connected undirected unweighted graph that behaves like one for this purpose, the diameter is the longest shortest path between two vertices. A standard two pass BFS finds it: start from an arbitrary vertex, locate a farthest vertex u, then start from u and take the farthest distance found. That second distance is the diameter. Reusing a distance array and a primitive queue across both passes avoids LinkedList overhead and keeps the work strictly linear in the size of the graph.',
    algorithm: [
      'If V is at most 1, return 0.',
      'Allocate reusable dist and queue arrays of size V.',
      'BFS from vertex 0 and record the farthest vertex u together with distances.',
      'BFS again from u, reusing the same buffers, and return the farthest distance from that run.',
    ],
    example: {
      input: 'path adj = [[1],[0,2],[1]]',
      steps: [
        'BFS from 0 finds farthest vertex 2 at distance 2.',
        'BFS from 2 also reaches distance 2, which is the diameter.',
      ],
      output: '2',
    },
    pitfalls: [
      'The first BFS start can be any vertex. The farthest vertex from it must lie at one end of a diametral path.',
      'Return the distance, not the farthest node index.',
      'Reuse buffers between passes. Allocating a new queue each time is wasteful under large V.',
      'For general weighted graphs this trick fails and you need all pairs distances instead.',
    ],
  },

  'graph-is-tree-or-not': {
    intuition:
      'An undirected graph is a tree when it has exactly V minus 1 edges and those edges connect every vertex without closing a cycle. The edge count is checked first, because any other count already rules the graph out. Union find then reads the remaining edges. Each vertex begins as its own component. If an edge joins two vertices that already share a component, that edge returns to a component it already belongs to, which is a cycle, and the answer is false. Otherwise the two components merge. After V minus 1 successful merges, every vertex sits in one component, so the graph is connected and acyclic. Self loops and duplicate edges fail the same test, because both endpoints are already together before the union. Path compression and union by rank keep each lookup nearly constant, and the method stores only a parent and a rank for every vertex.',
    algorithm: [
      'Return false immediately when the number of edges is not V minus 1.',
      'Initialize every vertex as its own parent with rank 0.',
      'For each edge, find the roots of both endpoints.',
      'If the roots are equal, return false because the edge closes a cycle.',
      'Otherwise attach the shorter tree under the taller one, or increase the rank when the ranks match.',
      'Return true after every edge has been united.',
    ],
    example: {
      input: 'V = 4, edges = [[0,1],[1,2],[2,3]]',
      steps: [
        'There are exactly 3 edges.',
        'Each union joins a new vertex, so no edge finds equal roots.',
        'Four vertices and three successful unions leave one connected component.',
      ],
      output: 'true',
    },
    pitfalls: [
      'A cycle can still have V minus 1 edges if another part of the graph is disconnected. The union step catches that cycle.',
      'A self loop has equal endpoints, so the roots are already equal and the answer is false.',
      'Duplicate edges count separately. The second copy finds the same component and fails.',
      'V minus 1 edges with no cycle already implies connectivity, so a second traversal is unnecessary.',
    ],
  },

  'reachable-rooms': {
    intuition:
      'A room is reachable from every other room exactly when it sits in the unique sink strongly connected component of the digraph of gates. Compressing SCCs yields a DAG; if that DAG has more than one sink, no room can be reached from every component, so the answer is zero. Otherwise every room in the single sink SCC is reachable from everywhere. Finding a mother vertex of the transposed graph locates a room that everyone can reach, and a DFS from that room in the original graph visits precisely the sink SCC, giving its size in linear time without an explicit condensation.',
    algorithm: [
      'Build the adjacency list and its transpose from the directed gates.',
      'Run DFS over the transpose, remembering the last starting vertex as the mother candidate.',
      'Reset visited and DFS again from the candidate on the transpose. If any room stays unvisited, return 0.',
      'DFS from the candidate on the original graph and return the number of visited rooms.',
    ],
    example: {
      input: 'n = 5, gates = [[1,2],[2,3],[3,4],[4,3],[5,4]]',
      steps: [
        'Rooms 3 and 4 form the unique sink SCC.',
        'The mother of the transpose lands in that SCC, and the forward DFS counts exactly those two rooms.',
      ],
      output: '2',
    },
    pitfalls: [
      'Rooms are numbered from 1 to n. Size arrays with n + 1 and skip index 0.',
      'Multiple sink SCCs must return 0 even when each sink is large on its own.',
      'With no gates and n greater than 1 every room is its own sink, so the answer is 0.',
      'Counting reachable rooms from the mother on the original graph works only because a sink SCC has no edges leaving it.',
    ],
  },

  'level-of-node': {
    intuition:
      'The level of a node is its BFS distance from the root at index 0 in an unweighted adjacency list. Expanding the frontier one layer at a time makes every dequeued node share the same distance from the root. The first time the target appears at the front of the queue, that shared distance is the answer. Marking a vertex visited when it is enqueued prevents duplicate work and keeps the search linear in the size of the graph. If the queue drains without seeing the target, the node is unreachable and the result is minus one.',
    algorithm: [
      'Enqueue vertex 0, mark it visited, and set level to 0.',
      'While the queue is not empty, process the current layer size.',
      'For each dequeued node, return level immediately if it equals x.',
      'Enqueue every unvisited neighbor and mark it visited.',
      'After the layer finishes, increment level. Return -1 if the search ends.',
    ],
    example: {
      input: 'adj = [[1,2],[0,3],[0],[1]], x = 3',
      steps: [
        'Level 0 holds 0. Level 1 holds 1 and 2.',
        'Level 2 dequeues 3, so the answer is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Mark visited on enqueue, not dequeue, or the same neighbor can enter the queue many times.',
      'Process one full layer before incrementing level so all nodes at distance d share the same counter.',
      'Return -1 when x never appears. Do not confuse that with level 0, which is reserved for the root.',
      'ArrayDeque is a better Java queue than LinkedList for this BFS.',
    ],
  },

  'group-balls-by-sequence': {
    intuition: 'Group array elements into minimum number of subsequences where each is strictly increasing by 1.',
    algorithm: [
      'Sort array. Use a hashmap: count available sequences ending at value v. Place current in sequence ending at v-1.',
      'If no such sequence: start new one. If no sequence exists when needed: impossible.',
    ],
    pitfalls: ['Same as LC 659 (split into consecutive sequences). Greedy with end-count map.'],
  },

  'happiest-triplet': {
    intuition: 'Find triplet (i,j,k) maximizing arr[i]*arr[j]+arr[j]*arr[k]. Fix middle element j, multiply max left and max right with it.',
    algorithm: [
      'Precompute prefixMax[i] = max(arr[0..i-1]). Precompute suffixMax[i] = max(arr[i+1..n-1]).',
      'For each j: candidate = prefixMax[j]*arr[j] + arr[j]*suffixMax[j]. Track maximum.',
    ],
    pitfalls: ['O(n) with prefix/suffix max arrays. Middle element determines the max possible value.'],
  },

  'identical-linked-lists': {
    intuition: 'Check if two linked lists are identical (same values in same order).',
    algorithm: [
      'Traverse both simultaneously. If values differ or lengths differ: false. If both reach null: true.',
    ],
    pitfalls: ['Simple O(n) comparison. Same as LC 100 but for linked lists.'],
  },

  'implement-k-queues-in-a-single-array': {
    intuition: 'Implement k queues using a single array efficiently. Use free list and index arrays to track fronts, rears, and next.',
    algorithm: [
      'Maintain arrays: front[k], rear[k] (indices in main array), next[n] (next free or next in queue).',
      'Free list manages unused slots. Enqueue: take from free list, link. Dequeue: return to free list.',
    ],
    pitfalls: ['Space-efficient: O(n+k) space for n total elements across k queues. Complex pointer arithmetic.'],
  },

  'insert-in-sorted-circular-linked-list': {
    intuition: 'Insert a value into sorted circular linked list maintaining order.',
    algorithm: [
      'Find insertion point: node where curr.val <= val <= curr.next.val. Or at wrap-around point.',
      'Handle: empty list, value less than min, value greater than max (insert at wrap).',
    ],
    pitfalls: ['Three cases: normal insertion, insert at boundary (new max or new min), empty list. Same as LC 708.'],
  },

  'insert-in-sorted-way-in-a-sorted-dll': {
    intuition: 'Insert a node in sorted doubly linked list maintaining sorted order.',
    algorithm: [
      'Traverse to find correct position. Insert before first node with value >= new value.',
    ],
    pitfalls: ['Update both prev and next pointers of adjacent nodes. Handle insertion at head.'],
  },

  'integral-points-inside-triangle': {
    intuition: 'Count lattice points (integer coordinates) strictly inside a triangle. Pick theorem: I = A - B/2 + 1.',
    algorithm: [
      'A = area via shoelace formula (use abs and integer arithmetic).',
      'B = boundary points on each edge = gcd(|dx|,|dy|). I = A - B/2 + 1.',
    ],
    pitfalls: ['Pick theorem: Interior = Area - Boundary/2 + 1. Area must be computed as integer (multiply by 2 to avoid fractions).'],
  },

  'interleave-the-first-half-of-the-queue-with-second-half': {
    intuition: 'Interleave first half of queue with second half: [1,2,3,4,5,6] -> [1,4,2,5,3,6].',
    algorithm: [
      'Push first half into stack. Enqueue stack elements alternated with second-half dequeues.',
    ],
    pitfalls: ['Use stack for first half reversal. Then interleave: dequeue second-half element, enqueue first pair, repeat.'],
  },

  'intersection-in-y-shaped-lists': {
    intuition: 'Find intersection node of two linked lists forming a Y-shape. Two-pointer length equalization.',
    algorithm: [
      'Get lengths. Advance longer list by length difference. Then advance both until they meet.',
    ],
    pitfalls: ['Same as LC 160. Alternatively: concatenate A+B and B+A � both pointers meet at intersection after equal steps.'],
  },

  'intersection-of-two-arrays-with-duplicate-elements': {
    intuition: 'Find intersection counting multiplicities. Sort both, two-pointer or frequency maps.',
    algorithm: [
      'Sort both. Two pointers: advance smaller, collect equal elements.',
    ],
    pitfalls: ['Same as LC 350. Each element in result appears as many times as it appears in both arrays.'],
  },

  'intersection-of-two-sorted-arrays': {
    intuition: 'Find common elements of two sorted arrays. Two-pointer scan.',
    algorithm: [
      'i=0, j=0. While both in bounds: if equal: add to result, advance both. If arr1[i]<arr2[j]: i++. Else j++.',
    ],
    pitfalls: ['No duplicates in output (each element once). For duplicates: use same two-pointer but skip duplicates after match.'],
  },

  'is-linked-list-length-even': {
    intuition: 'Check if linked list has even length. Count nodes or advance two pointers.',
    algorithm: [
      'Fast pointer: advance by 2 each step. If fast reaches null: even. If fast.next reaches null: odd.',
    ],
    pitfalls: ['O(n/2) with fast pointer. Or simply count and check % 2.'],
  },

  'k-closest-elements': {
    intuition: 'Find k elements closest to a given value in sorted array. Binary search for starting position, then expand window.',
    algorithm: [
      'Binary search for insertion point of x. Expand window of size k using two pointers comparing left and right distances.',
    ],
    pitfalls: ['Same as LC 658. Start with position found by binary search. Prefer left element when distances are equal.'],
  },

  'k-closest-values': {
    intuition: 'Find k elements closest to a target in BST. In-order traversal + sliding window or priority queue.',
    algorithm: [
      'In-order traversal gives sorted sequence. Use deque of size k: if adding new element improves (closer than front): add and pop front if size > k.',
    ],
    pitfalls: ['In-order + deque maintains closest k. Compare new element vs oldest in deque. Stop when distance starts increasing.'],
  },

  'k-pangrams': {
    intuition: 'Check if string can be made a pangram (contains all 26 letters) by adding at most k characters.',
    algorithm: [
      'Count distinct letters present. Missing = 26 - distinct. If missing <= k: yes.',
    ],
    pitfalls: ['Pangram needs all 26 letters. Count unique letters, compute deficit. Simple O(n).'],
  },

  'kth-distance': {
    intuition: 'Count pairs with distance exactly k in array. Sort + sliding window or hashset.',
    algorithm: [
      'For each element x: check if x+k exists in hashset.',
    ],
    pitfalls: ['Same as LC 532. Use set to check x+k. Avoid double counting. k=0: count duplicate pairs.'],
  },

  'kth-element-in-matrix': {
    intuition: 'Find kth smallest element in row-wise and column-wise sorted matrix. Binary search on value.',
    algorithm: [
      'Binary search on value range [matrix[0][0], matrix[n-1][n-1]]. For mid: count elements <= mid.',
      'Count using staircase from top-right: O(n) per count.',
    ],
    pitfalls: ['Same as LC 378. Binary search on answer, not index. Count <= mid in O(n).'],
  },

  'kth-missing-positive-number-in-a-sorted-array': {
    intuition: 'Find kth missing positive integer. Binary search on index: missing before index i = arr[i]-i-1.',
    algorithm: [
      'Binary search: if arr[mid]-mid-1 < k: lo=mid+1. Else hi=mid-1. Answer = lo+k.',
    ],
    pitfalls: ['Same as LC 1539. Missing count before index i = arr[i]-(i+1). Binary search for split point.'],
  },

  'kth-smallest-number-in-multiplication-table': {
    intuition: 'Find kth smallest in m x n multiplication table. Binary search on value, count elements <= mid.',
    algorithm: [
      'Binary search in [1, m*n]. Count(x) = sum of min(x/i, n) for i in 1..m.',
    ],
    pitfalls: ['Same as LC 668. Count how many entries <= x by iterating over rows. O(m log(mn)).'],
  },

  'lcm-triplet': {
    intuition: 'Find triplet with maximum LCM. LCM is maximized by largest three consecutive integers or similar.',
    algorithm: [
      'Check triplets near n: (n,n-1,n-2), (n,n-1,n-3) when n-2 is even, etc. Compute LCM for candidates.',
    ],
    pitfalls: ['Do not just pick three largest; even numbers reduce LCM. Check a few candidate triplets near n.'],
  },

  'length-of-longest-cycle-in-a-graph': {
    intuition: 'Find length of longest cycle in directed graph. DFS with distance array tracking depth of discovery.',
    algorithm: [
      'DFS with dist[] tracking current DFS depth. On back edge to node v: cycle length = dist[u] - dist[v] + 1.',
    ],
    pitfalls: ['Same as LC 2360. Track dist for visited-in-current-DFS nodes. Reset after DFS returns.'],
  },

  'lexicographically-largest-string-after-deleting-k-characters': {
    intuition: 'Get lexicographically largest string by deleting exactly k characters. Greedy with monotonic stack.',
    algorithm: [
      'Use stack. For each char: while stack not empty and top < current and k > 0: pop, k--. Push current.',
      'If k > 0: pop from end. Collect stack as result.',
    ],
    pitfalls: ['Similar to LC 402 but maximizing. Pop smaller characters greedily. Reverse comparison from minimum-removal.'],
  },

  'linked-list-of-strings-forms-a-palindrome': {
    intuition: 'Concatenate all strings in linked list, check if result is a palindrome.',
    algorithm: [
      'Build concatenated string. Two-pointer palindrome check.',
    ],
    pitfalls: ['Concatenate first, then check. O(total length). Or check character by character across nodes.'],
  },

  'longest-bounded-difference-subarray': {
    intuition: 'Find longest subarray where max - min <= k. Sliding window with two monotonic deques.',
    algorithm: [
      'Maintain maxDeque and minDeque. If max-min > k: shrink window from left, removing outdated elements.',
    ],
    pitfalls: ['Same as LC 2401 / 1438. Two deques for running max and min. When constraint violated: advance left pointer.'],
  },

  'longest-common-prefix-of-strings': {
    intuition: 'Find longest common prefix of all strings. Vertical scan or sort and compare first/last.',
    algorithm: [
      'Sort array. LCP of entire array = LCP of first and last string (they differ most after sorting).',
    ],
    pitfalls: ['Same as LC 14. Sort trick reduces to comparing just first and last. O(n log n + m) where m=prefix length.'],
  },

  'longest-periodic-proper-prefix': {
    intuition: 'Find length of longest proper prefix of string that is also a suffix with period dividing string length. KMP failure function.',
    algorithm: [
      'Compute KMP failure function (lps). Answer related to lps[n-1] if length divides n.',
    ],
    pitfalls: ['Period check: if (n % (n - lps[n-1])) == 0: string has period n-lps[n-1]. Longest proper periodic prefix = lps[n-1].'],
  },

  'longest-span-in-two-binary-arrays': {
    intuition: 'Find longest span [i..j] where count of 1s in both arrays are equal. Difference prefix sum + hashmap.',
    algorithm: [
      'Compute running difference (count1_in_A - count1_in_B). Find max span with same difference value using first occurrence map.',
    ],
    pitfalls: ['Reduce to "longest subarray with sum 0" by encoding as +1/-1 per array and tracking difference.'],
  },

  'add-number-linked-lists': {
    intuition: 'Add two numbers stored as linked lists (digits in order). Reverse both, add with carry, reverse result.',
    algorithm: [
      'Reverse both lists. Add digit by digit with carry. If carry remains: add new node. Reverse result list.',
    ],
    pitfalls: ['Same as LC 2 but digits may be stored in forward order. Handle different lengths with zero-padding.'],
  },

  'all-unique-permutations-of-an-array': {
    intuition: 'Generate all unique permutations of array with duplicates. Sort + backtrack with skip-duplicates logic.',
    algorithm: [
      'Sort array. Backtrack: for each position, skip if arr[i]==arr[i-1] and i-1 not used. Swap and recurse.',
    ],
    pitfalls: ['Same as LC 47. Must sort first. Skip duplicate choices at same recursion level to avoid repeat permutations.'],
  },

  'bellmanford': {
    intuition: 'Single-source shortest paths in graph with negative weights. Relax all edges V-1 times.',
    algorithm: [
      'Initialize dist[src]=0, rest=INF. Repeat V-1 times: for each edge (u,v,w): if dist[u]+w < dist[v]: update.',
      'Run one more pass: if any update possible, negative cycle exists.',
    ],
    pitfalls: ['O(VE) time. Works with negative weights unlike Dijkstra. Detect negative cycles in V-th pass.'],
  },

  'bus-conductor': {
    intuition: 'Simulate bus ticketing: given boarding and alighting stops, compute passengers at each stop.',
    algorithm: [
      'For each passenger: increment count at boarding stop, decrement at alighting. Prefix sum gives occupancy.',
    ],
    pitfalls: ['Difference array technique. O(n+m) where m = number of stops. Process boarding/alighting events.'],
  },

  'bus-ticket-change': {
    intuition: 'Check if conductor can give change for all passengers given ticket prices and available coins.',
    algorithm: [
      'Simulate: for each passenger fare, check if exact change can be made from current coins. Update coin counts.',
    ],
    pitfalls: ['Greedy: always use largest denomination first when giving change. Track available coin counts.'],
  },

  'buy-stock-with-transaction-fee': {
    intuition: 'Maximize profit from unlimited stock transactions with a transaction fee. DP: hold/not-hold states.',
    algorithm: [
      'dp: cash = max(cash, hold+price-fee). hold = max(hold, cash-price). Answer is cash.',
    ],
    pitfalls: ['Same as LC 714. Fee charged once per complete transaction. Two-state DP is O(n) time O(1) space.'],
  },

  'casespecific-sorting-of-strings': {
    intuition: 'Sort string keeping uppercase in their positions and lowercase in their positions separately.',
    algorithm: [
      'Extract uppercase letters and positions, extract lowercase letters and positions. Sort each group. Re-place.',
    ],
    pitfalls: ['Two separate sorted sequences. Map back to original case-specific positions. O(n log n).'],
  },

  'check-if-a-string-is-subsequence-of-other': {
    intuition: 'Check if string A is a subsequence of string B. Two-pointer scan.',
    algorithm: [
      'i=0 (pointer in A), j=0 (pointer in B). If B[j]==A[i]: i++. j++ always. If i reaches len(A): true.',
    ],
    pitfalls: ['Same as LC 392. O(n) greedy scan. A is subsequence of B if all chars of A found in order in B.'],
  },

  'check-if-frequencies-can-be-equal': {
    intuition: 'Check if all characters can have equal frequency by removing exactly one character occurrence.',
    algorithm: [
      'Count frequencies. If all equal: valid. If one frequency is 1 more than others and occurs once: remove it.',
      'Special cases: only one distinct char, or all same frequency, or (n-1)/k = uniform after one removal.',
    ],
    pitfalls: ['Multiple edge cases. Valid conditions: 1) all same freq, 2) removing one occurrence makes all equal, 3) one char with freq 1 can be fully removed.'],
  },

  'check-if-two-line-segments-intersect': {
    intuition: 'Check if two line segments intersect using cross product orientation test.',
    algorithm: [
      'Compute orientation of triplets (p1,q1,p2), (p1,q1,q2), (p2,q2,p1), (p2,q2,q1).',
      'General case: segments intersect if orientations differ. Special case: collinear overlap.',
    ],
    pitfalls: ['Use cross product sign for orientation. Handle collinear case with on-segment bounding box check.'],
  },

  'chocolates-pickup': {
    intuition: 'Two people traverse grid from top to bottom simultaneously, maximize total chocolate picked. 3D DP.',
    algorithm: [
      'DP state: (row, col1, col2). Both move down, each can go left/diagonal/right. Sum chocolates (avoid double-counting same cell).',
    ],
    pitfalls: ['Same as LC 1463 (Cherry Pickup II). DP[r][c1][c2]. O(n*m^2) with memoization.'],
  },

  'choose-and-swap': {
    intuition:
      'You may perform one global swap: pick two distinct letters and replace every occurrence of the first with the second and vice versa. To get the lexicographically smallest result, scan from \'a\' upward. The first time the string at index i is not the smallest letter still available, swapping that position\'s letter with the missing smaller letter is the optimal single swap.',
    algorithm: [
      'Count frequency of each lowercase letter.',
      'Scan letters f from 0 to 25; advance index i past matching letters.',
      'When freq[f] > 0 and s[i] != (char)(f + \'a\'), set first = (char)(f + \'a\'), second = s.charAt(i), and break.',
      'If no pair found, return s.',
      'Build result swapping every first ↔ second in the string.',
    ],
    example: {
      input: 's = "ccad"',
      steps: [
        'At f = 0 (letter a): i = 0, s[0] = \'c\' != \'a\'.',
        'Swap all a ↔ c: "ccad" → "aacd".',
        'That is the best single global swap.',
      ],
      output: '"aacd"',
    },
    pitfalls: [
      'Swap is global - every occurrence of both letters changes, not just one index.',
      'If first or second stays \'0\', the string is already optimal - return s.',
      'Single-character strings need no swap - return s immediately.',
    ],
  },

  'clone-list-with-next-and-random': {
    intuition: 'Deep clone linked list with next and random pointers. Interleave cloned nodes then separate.',
    algorithm: [
      'Step 1: insert clone after each node. Step 2: set random pointers for clones. Step 3: separate lists.',
    ],
    pitfalls: ['Same as LC 138. O(n) time O(1) extra space using interleaving approach. Avoid using hashmap if O(1) space required.'],
  },

  'closest-neighbour-in-bst': {
    intuition: 'Find value in BST closest to a given target. BST traversal updating minimum difference.',
    algorithm: [
      'Traverse BST. Update closest when |node.val - target| < current min diff. Go left if target < node, else right.',
    ],
    pitfalls: ['BST property guides traversal. Track closest seen so far. O(h) time where h = tree height.'],
  },

  'compare-two-fractions': {
    intuition: 'Compare two fractions a/b and c/d without floating point. Cross multiply: a*d vs c*b.',
    algorithm: [
      'If a*d > b*c: first fraction is larger. If equal: fractions are equal. Else second is larger.',
    ],
    pitfalls: ['Use long multiplication to avoid overflow. Do not divide to decimal � loss of precision.'],
  },

  'construct-an-array-from-its-pairsum-array': {
    intuition: 'Given n*(n-1)/2 pair sums, reconstruct original array. Use first three pair sums to find first three elements.',
    algorithm: [
      'For n>=2: pairSums[0]+pairSums[1]-pairSums[n-1] = 2*arr[0]. Derive arr[0], then arr[i] = pairSum[i-1] - arr[0].',
    ],
    pitfalls: ['Tricky construction: sum of all elements can be found, then individual elements derived. Handle even/odd n carefully.'],
  },

  'construct-tree-from-preorder-postorder': {
    intuition: 'Construct binary tree from preorder and postorder traversals. preorder[0] is root, preorder[1] is left subtree root.',
    algorithm: [
      'Root = preorder[0]. Left root = preorder[1]. Find preorder[1] in postorder to determine left subtree size. Recurse.',
    ],
    pitfalls: ['May not be unique if tree can have nodes with one child. Assume full binary tree for unique solution.'],
  },

  'count-elements-less-than-or-equal-to-k-in-a-sorted-rotated-array': {
    intuition: 'Count elements <= k in sorted rotated array. Binary search to handle rotation.',
    algorithm: [
      'Find rotation pivot. Two binary searches on two sorted halves. Count elements <= k in each half.',
    ],
    pitfalls: ['Sorted rotated array splits into two sorted runs. Apply upper_bound on each half and sum counts.'],
  },

  'count-linked-list-nodes': {
    intuition: 'Count total number of nodes in a linked list.',
    algorithm: [
      'Traverse from head, increment counter at each node until null.',
    ],
    pitfalls: ['Simple O(n) traversal. Edge case: empty list returns 0.'],
  },

  'count-numbers-containing-specific-digits': {
    intuition: 'Count numbers in range [1, n] that contain at least one of the given specific digits.',
    algorithm: [
      'Digit DP: count numbers with all digits NOT in the set, subtract from total n.',
    ],
    pitfalls: ['Complement counting is easier. Count numbers with no forbidden digits using digit DP or combinatorics.'],
  },

  'count-of-distinct-substrings': {
    intuition: 'Count number of distinct substrings of a string. Suffix array + LCP array.',
    algorithm: [
      'Build suffix array. Count = n*(n+1)/2 - sum(LCP array).',
    ],
    pitfalls: ['Total substrings minus duplicates identified by LCP. O(n log n) suffix array. Alternatively: Trie approach.'],
  },

  'count-pairs-with-given-sum': {
    intuition: 'Count pairs in array with given sum. HashMap frequency count.',
    algorithm: [
      'For each element x: count += freq[target-x]. Then freq[x]++.',
    ],
    pitfalls: ['Same as LC 1. Count pairs not elements. Process in one pass: check first, then add to map to avoid counting element with itself.'],
  },

  'count-smaller-elements': {
    intuition: 'For each element, count how many elements to its right are smaller. Merge sort or BIT.',
    algorithm: [
      'BIT/Fenwick tree: process right to left. For each element: query(val-1) gives count of smaller elements seen so far. Update BIT.',
    ],
    pitfalls: ['Same as LC 315. Coordinate compress if values are large. Merge sort approach also O(n log n).'],
  },

  'count-subarray-with-k-odds': {
    intuition: 'Count subarrays with exactly k odd numbers. Prefix sum with at-most-k trick.',
    algorithm: [
      'Count(exactly k) = Count(at most k) - Count(at most k-1). Count at most k: sliding window.',
    ],
    pitfalls: ['Same as LC 1248. Sliding window counts at-most-k. Subtract to get exactly-k. O(n).'],
  },

  'count-the-paths': {
    intuition: 'Count paths in a grid from top-left to bottom-right with obstacles. Standard DP.',
    algorithm: [
      'dp[i][j] = dp[i-1][j] + dp[i][j-1] if not obstacle, else 0.',
    ],
    pitfalls: ['Same as LC 62/63. Handle first row and column initialization. Obstacle sets dp to 0.'],
  },

  'counting-elements-in-two-arrays': {
    intuition: 'For each element in array A, count elements in array B that are less than or equal to it.',
    algorithm: [
      'Sort B. For each element in A: binary search upper_bound in B gives count.',
    ],
    pitfalls: ['Sort B once, then O(log n) per query. Total O((m+n) log n). Output count array.'],
  },

  'expression-add-operators': {
    intuition: 'Add +, -, * operators between digits to make expression equal to target. DFS/backtracking.',
    algorithm: [
      'DFS: try each split point. Track current value and last multiplication term for correct order-of-operations.',
      'When multiplying: current = current - last + last*next.',
    ],
    pitfalls: ['Same as LC 282. Must track last operand to handle * correctly. No leading zeros for multi-digit numbers.'],
  },

  'find-all-possible-palindromic-partitions-of-a-string': {
    intuition: 'Find all ways to partition string so every substring is a palindrome. Backtracking + palindrome precompute.',
    algorithm: [
      'Precompute isPalin[i][j] with DP. Backtrack: at each position, try all palindromic substrings starting here.',
    ],
    pitfalls: ['Same as LC 131. Precompute palindrome table in O(n^2). Backtrack with O(n) palindrome check or use the table.'],
  },

  'find-hindex': {
    intuition: 'Find H-index: maximum h such that researcher has h papers each cited at least h times.',
    algorithm: [
      'Sort citations descending. Find largest h where citations[h-1] >= h.',
    ],
    pitfalls: ['Same as LC 274. Binary search on sorted array or linear scan. H-index is the knee of the citation curve.'],
  },

  'find-k-smallest-sum-pairs': {
    intuition: 'Find k pairs (one from each sorted array) with smallest sums. Min-heap.',
    algorithm: [
      'Push (arr1[0]+arr2[j], 0, j) for j=0..k-1 into min-heap. Pop k times, each time push (arr1[i+1]+arr2[j], i+1, j).',
    ],
    pitfalls: ['Same as LC 373. Initial seeds from first element of arr1 with all of arr2. Pop and expand.'],
  },

  'find-length-of-loop': {
    intuition: 'Find length of cycle in linked list. Floyd detection then count cycle length.',
    algorithm: [
      'Floyd slow/fast: detect cycle. From meeting point, advance one pointer until it returns. Count steps.',
    ],
    pitfalls: ['After cycle detected: keep one pointer at meeting point, advance other until it loops back. O(n).'],
  },

  'find-maximum-volume-of-a-cuboid': {
    intuition: 'Given constraint sum of dimensions = k, maximize volume l*w*h. By AM-GM inequality, cube maximizes volume.',
    algorithm: [
      'For integer dimensions: floor(k/3)^2 * ceil(k/3) adjusted for remainder. Try (q,q,q), (q,q,q+1), (q,q+1,q+1).',
    ],
    pitfalls: ['AM-GM: equal dimensions maximize product. For integer constraints: check two or three candidate triples.'],
  },

  'find-only-repetitive-element-from-1-to-n1': {
    intuition: 'Array of size n with values 1 to n-1, one repeated. Find it using XOR or sum formula.',
    algorithm: [
      'Sum formula: ans = sum(arr) - n*(n-1)/2.',
      'XOR: XOR all elements with 1..n-1. Result is the duplicate.',
    ],
    pitfalls: ['Sum overflow: use long. XOR method is O(n) O(1) with no overflow risk.'],
  },

  'find-the-closest-pair-from-two-arrays': {
    intuition: 'Find pair (one from each sorted array) with sum closest to a target.',
    algorithm: [
      'Two pointers: i starts at end of arr1, j starts at beginning of arr2. Move based on sum vs target.',
    ],
    pitfalls: ['Similar to two-sum on two sorted arrays. O(m+n) after sorting. Track minimum |sum-target|.'],
  },

  'find-the-first-node-of-loop-in-linked-list': {
    intuition: 'Find the node where the cycle begins in linked list. Floyd then entry-point trick.',
    algorithm: [
      'Detect cycle with Floyd. Reset slow to head. Advance both slow and fast one step at a time. They meet at cycle start.',
    ],
    pitfalls: ['Same as LC 142. Mathematical proof: distance from head to cycle entry = distance from meeting point to cycle entry.'],
  },

  'find-the-longest-string': {
    intuition: 'Find longest string in array that is a subsequence of all other strings (or similar constraint).',
    algorithm: [
      'Sort by length. For each string: check if it is subsequence of others. Return longest valid one.',
    ],
    pitfalls: ['Check each candidate string as subsequence of target string. O(n*m) total.'],
  },

  'find-the-sum-of-last-n-nodes-of-the-linked-list': {
    intuition: 'Sum last n nodes of linked list. Two-pointer with gap n, or recursive.',
    algorithm: [
      'Two pointers: advance first pointer n steps. Then advance both until first reaches end. Sum from second pointer.',
    ],
    pitfalls: ['Classic sliding window for linked list. Or convert to array, sum last n elements. O(n).'],
  },

  'indexes-of-subarray-sum': {
    intuition: 'Find starting and ending index of first subarray with sum equal to target (non-negative array). Sliding window.',
    algorithm: [
      'Sliding window: expand right, contract left when sum > target. When sum == target: return [left+1, right+1] (1-indexed).',
    ],
    pitfalls: ['Works for non-negative elements only. For negative elements: prefix sum + hashmap. Return 1-indexed result.'],
  },

  'kpangrams': {
    intuition: 'Check if string can be made a pangram (all 26 letters present) by adding at most k characters.',
    algorithm: [
      'Count distinct letters in string. Missing = 26 - distinct. If missing <= k: yes.',
    ],
    pitfalls: ['Count unique letters using set or frequency array. Simple O(n) scan.'],
  },

  'kth-element-of-two-arrays': {
    intuition: 'Find kth element in the merged sorted sequence of two sorted arrays. Binary search.',
    algorithm: [
      'Binary search: partition arr1 to have i elements and arr2 to have k-i elements. Adjust based on boundary comparisons.',
    ],
    pitfalls: ['Same idea as LC 4 (median of two sorted arrays). O(log(min(m,n))). Handle edge cases for array boundaries.'],
  },

  'kth-largest-sum-contiguous-subarray': {
    intuition: 'Find kth largest sum among all contiguous subarrays. Min-heap of size k.',
    algorithm: [
      'Compute all prefix sums. For each pair (i,j): subarray sum = prefix[j]-prefix[i-1]. Use min-heap of size k.',
    ],
    pitfalls: ['O(n^2 log k) with heap. For large arrays: more advanced approaches needed. All O(n^2) subarray sums considered.'],
  },

  'kth-smallest-in-bst': {
    intuition: 'Find kth smallest element in BST. In-order traversal (left-root-right) yields sorted order.',
    algorithm: [
      'In-order traversal with counter. When counter reaches k: return current node value.',
    ],
    pitfalls: ['Same as LC 230. Iterative in-order with stack or Morris traversal for O(1) space.'],
  },

  'largest-pair-sum': {
    intuition: 'Find the largest sum of any two elements in the array. Linear scan for max and second max.',
    algorithm: [
      'Single pass: track max1 and max2. Answer = max1 + max2.',
    ],
    pitfalls: ['O(n) linear scan. If array can have negatives, simply sort and take last two elements.'],
  },

  'longest-boundeddifference-subarray': {
    intuition: 'Find longest subarray where max - min <= 1 (or some bound). Sliding window with two deques.',
    algorithm: [
      'Two monotonic deques for running max and min. If max-min > limit: advance left pointer.',
    ],
    pitfalls: ['Similar to LC 1438. The bound here is typically 1 (any two elements differ by at most 1). O(n) sliding window.'],
  },

  'longest-string-chain': {
    intuition: 'Longest chain of words where each word adds one letter to the previous. DP with sorted lengths.',
    algorithm: [
      'Sort by length. dp[word] = max(dp[pred]+1) for all predecessors obtained by removing one char.',
    ],
    pitfalls: ['Same as LC 1048. Try removing each character from current word to find predecessor. O(n*L^2) where L = max word length.'],
  },

  'longest-subarray-length': {
    intuition: 'Find length of longest subarray with equal number of 0s and 1s. Prefix sum + hashmap.',
    algorithm: [
      'Encode 0 as -1. Find longest subarray with sum 0 using prefix sum and first-occurrence hashmap.',
    ],
    pitfalls: ['Same as LC 525. Map prefix sum to first index. When same prefix sum seen again: span is a valid subarray.'],
  },

  'longest-subarray-with-atmost-two-distinct-integers': {
    intuition: 'Sliding window: maintain window with at most 2 distinct values.',
    algorithm: [
      'HashMap counts. When distinct count > 2: shrink from left. Track max window size.',
    ],
    pitfalls: ['Same as LC 159. Generalized to k distinct: LC 340. O(n) sliding window.'],
  },

  'longest-subarray-with-majority-greater-than-k': {
    intuition: 'Find longest subarray where more than half of elements are greater than k.',
    algorithm: [
      'Encode: +1 if arr[i]>k, -1 otherwise. Find longest subarray with positive prefix sum.',
    ],
    pitfalls: ['Majority means > n/2 elements. +1/-1 encoding + prefix sum with first-occurrence tracking gives O(n).'],
  },

  'longest-substring-with-k-uniques': {
    intuition: 'Find longest substring with exactly k unique characters. Sliding window.',
    algorithm: [
      'Sliding window with frequency map. Expand right. When distinct > k: shrink left. Track max when distinct == k.',
    ],
    pitfalls: ['Same as LC 395 variant. Exactly k: use at-most-k minus at-most-(k-1). Or direct sliding window.'],
  },

  'look-and-say-pattern': {
    intuition: 'Generate nth term of look-and-say sequence. Iteratively scan and encode runs.',
    algorithm: [
      'Start with "1". Each step: scan runs of same digit, encode as count+digit.',
    ],
    pitfalls: ['Same as LC 38. Build string iteratively n-1 times. Each pass is O(L) where L is current string length.'],
  },

  'make-array-elements-unique': {
    intuition: 'Minimum increment operations to make all array elements distinct. Sort then fix conflicts.',
    algorithm: [
      'Sort array. If arr[i] <= arr[i-1]: set arr[i] = arr[i-1]+1, count the difference as operations.',
    ],
    pitfalls: ['Same as LC 945. Sort, then greedily increment. O(n log n). Track total increments applied.'],
  },

  'make-binary-tree-from-linked-list': {
    intuition: 'Construct complete binary tree from linked list (level-order). BFS with queue.',
    algorithm: [
      'Use queue. Root = first node. For each dequeued node: next list node becomes left child, next becomes right child. Enqueue children.',
    ],
    pitfalls: ['Level-order construction. O(n). Queue always contains the node whose children are to be set.'],
  },

  'make-matrix-beautiful': {
    intuition: 'Make all rows and columns have same sum with minimum increment operations.',
    algorithm: [
      'Target = max of all row sums and column sums. For each row: increment elements to reach target. Adjust columns accordingly.',
    ],
    pitfalls: ['Target is max(maxRowSum, maxColSum). Fill row by row; recalculate column sums. Total ops = n*target - sum(all elements).'],
  },

  'make-strings-equal': {
    intuition: 'Check if string S can be made equal to string T using minimum operations (swap characters).',
    algorithm: [
      'Count mismatches. If both strings differ only in swappable positions: compute minimum swaps needed.',
    ],
    pitfalls: ['Count 01 mismatches and 10 mismatches. Pairs of same-type mismatches need 1 swap each; cross-type mismatches need 2.'],
  },

  'max-dag-edges': {
    intuition: 'Maximum edges that can be added to a DAG without creating a cycle. Count edges in complete DAG minus existing.',
    algorithm: [
      'Complete DAG on n nodes has n*(n-1)/2 edges. Subtract existing edges count.',
    ],
    pitfalls: ['In a DAG with n nodes, maximum edges = n*(n-1)/2 (one direction for each pair). Just subtract current edge count.'],
  },

  'max-distance-between-same-elements': {
    intuition: 'For each value, find maximum distance between first and last occurrence.',
    algorithm: [
      'HashMap: store first occurrence index. For each element: if seen, update max distance = i - firstIndex[val].',
    ],
    pitfalls: ['Only store first occurrence. At each re-occurrence update answer. O(n) single pass.'],
  },

  'max-subarray-sum-by-removing-at-most-one': {
    intuition:
      'Classic Kadane tracks the best subarray sum ending at each index. Allow deleting at most one element anywhere in that subarray: maintain a second running value for “best sum ending here after exactly one removal.”',
    algorithm: [
      'curr_sum = Kadane without removal (max ending at i). skipped_sum = max ending at i with one element removed in the subarray.',
      'At index i: skipped_sum = max(curr_sum, skipped_sum + arr[i]) - skip arr[i] using prior Kadane tail, or extend a subarray that already used its one skip.',
      'curr_sum = max(curr_sum + arr[i], arr[i]); max_sum = max(max_sum, curr_sum, skipped_sum).',
      'Initialize all three to arr[0] for single-element arrays and all-negative cases.',
    ],
    example: {
      input: 'arr = [1, -2, 0, 3]',
      steps: [
        'i=1: skipped_sum=max(1,-2)=1, curr_sum=max(-1,-2)=-1, max_sum=1.',
        'i=2: skipped_sum=max(-1,1)=1, curr_sum=0, max_sum=1.',
        'i=3: skipped_sum=max(0,4)=4, curr_sum=3, max_sum=4 (drop -2, take 0 and 3).',
      ],
      output: '4',
    },
    pitfalls: [
      'Do not reset skipped_sum to 0 - “remove one element” means omit it from the subarray, not zero it out.',
      'Removing zero elements is allowed; answer is ordinary Kadane when no skip helps.',
      'O(n) time, O(1) space; same DP as LC 1186 (Maximum Subarray Sum with One Deletion).',
    ],
  },

  'max-dot-product-with-0-insertions': {
    intuition:
      'Align array b fully with a subsequence of a in order - skipping an element of a is equivalent to inserting a 0 there (adds nothing to the dot product). Maximize sum of paired products a[i_k] * b[k]. Use DP on indices (i, j): how to best match b[j..] using a[i..].',
    algorithm: [
      'dp(i, j): max dot product for suffixes starting at i in a and j in b.',
      'If j == m: return 0 (all of b matched). If too few elements left in a: invalid.',
      'skip = dp(i + 1, j) - drop a[i] (zero insertion).',
      'match = a[i] * b[j] + dp(i + 1, j + 1) when the suffix is feasible.',
      'Return max(skip, match); memoize on (i, j).',
    ],
    example: {
      input: 'a = [2, 1, 3], b = [1, 2]',
      steps: [
        'Pair a[0]=2 with b[0]=1, skip a[1], pair a[2]=3 with b[1]=2 → 2 + 6 = 8.',
        'Or skip a[0], match 1*1 and 3*2 = 7.',
      ],
      output: '8',
    },
    pitfalls: [
      'Require n - i >= m - j - every remaining b element needs a distinct match in a.',
      'Use Integer.MIN_VALUE for impossible states; only add dp(i+1,j+1) when not invalid.',
      'Same spirit as LC 1458 but b must be fully consumed (zeros only on a side).',
    ],
  },

  'max-min-height': {
    intuition: 'Maximize the minimum height in a histogram/array after given operations. Binary search on answer.',
    algorithm: [
      'Binary search on the minimum height h. Check feasibility: can we achieve minimum h with given operations?',
    ],
    pitfalls: ['Binary search + greedy feasibility check. O(n log maxVal).'],
  },

  'max-of-min-for-every-window-size': {
    intuition: 'For each window size k (1..n), find the maximum of the minimum values in all windows of size k.',
    algorithm: [
      'For each element: find the nearest smaller to left (L[i]) and right (R[i]) using monotonic stack.',
      'Element arr[i] is min for windows of size 1..R[i]-L[i]-1. Use this to fill answer array, then propagate max backwards.',
    ],
    pitfalls: ['Same as "Maximum of minimums of every window size". O(n) with two monotonic stack passes + backward propagation.'],
  },

  'max-score-from-subarray-mins': {
    intuition: 'Maximize score = min(arr[i], arr[j]) * (i+j) over all pairs i < j. Greedy or sorted pairs.',
    algorithm: [
      'For adjacent pairs, min is more predictable. Consider all adjacent pairs: score = min(arr[i], arr[i+1]) * (i+i+1).',
    ],
    pitfalls: ['Adjacent elements maximize score because non-adjacent pairs have smaller min. O(n) scan of adjacent pairs.'],
  },

  'max-sum-in-the-configuration': {
    intuition: 'Maximize sum of i*arr[i] over all rotations. Derive from initial sum using formula.',
    algorithm: [
      'Compute initial sum S0. For rotation r+1: Sr+1 = Sr + totalSum - n*arr[n-1-r].',
      'Track maximum over all rotations.',
    ],
    pitfalls: ['O(n) by deriving each rotation sum from previous. Initial O(n) setup then O(n) iterations.'],
  },

  'max-gap-between-two-same': {
    intuition:
      'We need the largest number of characters strictly between two equal letters. Scan left to right and remember the first index of each letter; when a letter repeats, the gap is current index minus first index minus one.',
    algorithm: [
      'Initialize first[26] = −1 and maxGap = −1.',
      'For each index i and character c: if first[c] is unset, store i; else update maxGap with i − first[c] − 1.',
      'Return maxGap (stays −1 if no character appears twice).',
    ],
    example: {
      input: 's = "acdbtxtz"',
      steps: [
        'First "t" at index 4; second "t" at index 7.',
        'Gap between them = 7 − 4 − 1 = 2 characters ("xt").',
      ],
      output: '2',
    },
    pitfalls: [
      'Gap counts characters between the two occurrences, not including the matching letters.',
      'Only the first occurrence matters for each character; later repeats compare against that first index.',
    ],
  },

  'max-sum-path-in-two-arrays': {
    intuition: 'Two sorted arrays with common elements. Find path (switch between arrays at common elements) with maximum sum.',
    algorithm: [
      'Two pointers. Accumulate sums between common elements. At each common element: take max of both accumulated sums, add common element value.',
    ],
    pitfalls: ['O(m+n) merge-like scan. Key insight: switch paths only at common elements when it is beneficial.'],
  },

  'max-sum-subarray-of-size-k': {
    intuition: 'Find maximum sum subarray of exactly size k. Sliding window.',
    algorithm: [
      'Compute sum of first k elements. Slide: add next, remove leftmost. Track maximum.',
    ],
    pitfalls: ['Classic fixed-size sliding window. O(n). Initial window sum then slide.'],
  },

  'max-xor-subarray-of-size-k': {
    intuition: 'Find maximum XOR of any subarray of size exactly k. Sliding window XOR.',
    algorithm: [
      'Compute XOR of first k elements. Slide: XOR with new element and XOR out oldest. Track maximum XOR.',
    ],
    pitfalls: ['XOR of window: sliding XOR. XOR(arr[i..i+k-1]) = prefix[i+k] XOR prefix[i]. O(n).'],
  },

  'maximise-string-score': {
    intuition: 'Maximize score by splitting string into left and right parts. Score = distinct in left + distinct in right.',
    algorithm: [
      'Precompute suffix distinct counts. Iterate split points: prefix distinct + suffix distinct. Track max.',
    ],
    pitfalls: ['Same as LC 1422 variant. Precompute suffix sets. Iterate split with running prefix set. O(n) with bitset.'],
  },

  'maximize-array-value-after-rearrangement': {
    intuition: 'Rearrange array to maximize sum of |arr[i]-arr[i-1]|. Sort and interleave min/max pattern.',
    algorithm: [
      'Sort. Place first half in even positions, second half in odd positions (or interleave min/max alternately).',
    ],
    pitfalls: ['Maximum sum of absolute differences: sort then rearrange in valley-peak pattern. Final sum = 2*(max_half - min_half).'],
  },

  'maximize-median-after-doing-k-addition-operation': {
    intuition: 'Maximize median of array after adding 1 to k elements. Binary search on answer.',
    algorithm: [
      'Binary search on target median value m. Greedy: count how many elements need incrementing to be >= m. If <= k: feasible.',
    ],
    pitfalls: ['Binary search on answer. Sort array. Count elements < m and determine if k additions suffice to bring median >= m.'],
  },

  'maximize-number-of-1s': {
    intuition: 'Maximize 1s in binary array row by flipping at most one segment. Kadane-style DP.',
    algorithm: [
      'Encode: 0->+1 (gain from flip), 1->-1 (would lose by flipping). Find max subarray sum, add to original 1-count.',
    ],
    pitfalls: ['Flipping a 0 to 1 gains +1, flipping a 1 to 0 costs -1. Kadane on this encoding gives optimal segment to flip.'],
  },

  'maximize-partitions-in-a-string': {
    intuition: 'Split string into maximum partitions where each character appears in only one partition.',
    algorithm: [
      'Track last occurrence of each character. Greedily extend current partition to include all characters in it. Cut when all resolved.',
    ],
    pitfalls: ['Same as LC 763. Track rightmost boundary for current partition. When i == boundary: partition complete.'],
  },

  'maximize-the-cut-segments': {
    intuition: 'Cut rope of length n into maximum pieces of lengths x, y, or z. Unbounded knapsack DP.',
    algorithm: [
      'dp[i] = max(dp[i-x], dp[i-y], dp[i-z]) + 1. Base dp[0]=0. If dp[n] == -INF: return 0.',
    ],
    pitfalls: ['Initialize dp with -INF (not -1 to distinguish impossible). Max cuts is unbounded knapsack count variant.'],
  },

  'maximize-the-minimum-difference-between-k-elements': {
    intuition: 'Select k elements to maximize the minimum gap between consecutive selected elements. Binary search + greedy.',
    algorithm: [
      'Sort. Binary search on minimum gap d. Greedy: greedily pick elements with at least d gap. If can pick k: d is feasible.',
    ],
    pitfalls: ['Same as LC 1870 / allocation problems. Sort, then binary search on gap, greedy feasibility check.'],
  },

  'maximum-area-between-bars': {
    intuition:
      'Given bar heights, find the largest rectangular area strictly between two bars (not including the bars themselves). With pointers i and j, the width is j − i − 1 and height is limited by the shorter bar - same two-pointer idea as container with water, but width excludes both endpoints. Move the pointer at the shorter bar inward.',
    algorithm: [
      'Set i = 0, j = n − 1, area = 0.',
      'While i < j: update area with min(height[i], height[j]) * (j − i − 1).',
      'If height[i] <= height[j], increment i; else decrement j.',
      'Return area.',
    ],
    example: {
      input: 'height = [2, 5, 1, 3, 4]',
      steps: [
        'i=0, j=4: min(2,4)*3 = 6.',
        'Move i (shorter left): i=1, j=4: min(5,4)*2 = 8.',
        'Move j: continue until i >= j.',
        'Maximum area between bars = 8.',
      ],
      output: '8',
    },
    pitfalls: [
      'Width is (j − i − 1), not (j − i) - bars at i and j are excluded.',
      'Move the shorter side; keeping the short bar fixes the height cap.',
      'Empty or single-bar lists need no special two-pointer loop.',
    ],
  },

  'maximum-difference': {
    intuition: 'Find maximum difference arr[j] - arr[i] where j > i. Track running minimum from left.',
    algorithm: [
      'Scan left to right: maintain minSoFar. maxDiff = max(maxDiff, arr[j] - minSoFar).',
    ],
    pitfalls: ['Same as LC 121. O(n) single pass. Answer must be positive (j > i and arr[j] > arr[i]).'],
  },

  'maximum-nonadjacent-nodes-sum': {
    intuition: 'Maximum sum of non-adjacent nodes in binary tree. Each node: choose include or exclude.',
    algorithm: [
      'For each node: included = node.val + sum of grandchildren sums. Excluded = max children sums. Return max.',
    ],
    pitfalls: ['Same as LC 337 (House Robber III). Pair return: (includeMax, excludeMax). O(n) post-order traversal.'],
  },

  'maximum-nonoverlapping-odd-palindrome-sum': {
    intuition: 'Find maximum sum of non-overlapping odd-length palindromic substrings.',
    algorithm: [
      'DP: for each center, expand palindrome and compute value. DP[i] = max(DP[i-1], DP[j-1] + palindrome_value) where j is start.',
    ],
    pitfalls: ['Combine palindrome detection (Manacher) with non-overlapping interval DP. Consider all odd-length palindromes.'],
  },

  'maximum-number-of-people-defeated': {
    intuition:
      'Defeating people 1, 2, …, n costs 1² + 2² + … + n² total power. Given power budget p, find the largest n such that the sum of squares does not exceed p. Use the closed form n(n+1)(2n+1)/6 ≤ p instead of looping and adding squares.',
    algorithm: [
      'Start n = 1 and increment while n(n+1)(2n+1) ≤ 6 * p.',
      'When the inequality fails, return n - 1.',
      'Equivalently: largest n with sum of squares 1..n at most p.',
    ],
    example: {
      input: 'p = 14',
      steps: [
        '1² = 1 ≤ 14 → n = 1 OK.',
        '1² + 2² = 5 ≤ 14 → n = 2 OK.',
        '1² + 2² + 3² = 14 ≤ 14 → n = 3 OK.',
        'Adding 4² would give 30 > 14 → answer n - 1 = 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Compare n(n+1)(2n+1) to 6*p - multiply p by 6 to avoid fractions.',
      'Return n - 1 after the loop breaks, not n.',
      'Use int or long for the cubic check; p can be large.',
    ],
  },

  'maximum-number-of-overlapping-intervals': {
    intuition: 'Find maximum number of intervals that overlap at any single point. Sweep line.',
    algorithm: [
      'Events: +1 at start, -1 at end+1. Sort events, process in order, track running sum maximum.',
    ],
    pitfalls: ['Sweep line with events. Sort starts/ends separately or together. Running counter max gives answer.'],
  },

  'maximum-of-minimum-for-every-window-size': {
    intuition: 'For each window size k, find maximum of all window minimums. Monotonic stack for each element span.',
    algorithm: [
      'Use monotonic stack to find previous smaller (L) and next smaller (R) for each element.',
      'Element arr[i] is the minimum for window sizes up to R[i]-L[i]-1. Build answer array then propagate backward.',
    ],
    pitfalls: ['O(n) approach. For each element, it is the minimum of all windows it spans. Fill answer array, then max-propagate from small to large window sizes.'],
  },

  'maximum-path-sum': {
    intuition: 'Find maximum path sum in binary tree. Path can start and end at any node.',
    algorithm: [
      'Post-order DFS. For each node: left gain = max(0, dfs(left)), right gain = max(0, dfs(right)). Update global max with node+left+right. Return node + max(left, right).',
    ],
    pitfalls: ['Same as LC 124. Track global max separately. Return only the best single path for parent use.'],
  },

  'maximum-people-visible-in-a-line': {
    intuition: 'Count people visible from position 0 facing right, given heights. Taller people block shorter ones behind.',
    algorithm: [
      'Scan from right. Monotonic stack of heights. For each person: count shorter people before next taller one.',
    ],
    pitfalls: ['Stack-based simulation. Each person can see all shorter consecutive people plus the first taller one. O(n).'],
  },

  'maximum-product-subset-of-an-array': {
    intuition: 'Find maximum product of any subset. Handle negatives and zeros carefully.',
    algorithm: [
      'Count negatives and zeros. If all zeros: return 0. Remove zeros. If odd number of negatives: remove the negative closest to 0.',
      'Multiply remaining elements.',
    ],
    pitfalls: ['Handle: all zeros, single element, odd count of negatives. Sort to easily identify smallest-magnitude negative.'],
  },

  'maximum-stone-removal': {
    intuition: 'Remove maximum stones such that each row and column keeps at least one stone. Union-Find on shared rows/columns.',
    algorithm: [
      'Connect stones sharing same row or column using Union-Find. For each component of size s: can remove s-1 stones.',
    ],
    pitfalls: ['Same as LC 947. Each connected component can have all-but-one stone removed. Union-Find or DFS to find components.'],
  },

  'maximum-subarray-sum-2': {
    intuition: 'Find maximum sum of any non-empty contiguous subarray. Kadane algorithm.',
    algorithm: [
      'Kadane: maxEndHere = max(arr[i], maxEndHere + arr[i]). maxSoFar = max(maxSoFar, maxEndHere).',
    ],
    pitfalls: ['Standard Kadane. O(n) O(1). Must handle all-negative arrays (answer is the largest single element).'],
  },

  'maximum-sum-of-elements-not-part-of-lis': {
    intuition: 'Find maximum sum of elements NOT in any LIS. Total sum minus minimum sum of elements in some LIS.',
    algorithm: [
      'Find minimum weight LIS (LIS weighted by value, minimizing sum). Answer = totalSum - minLIS_sum.',
    ],
    pitfalls: ['Tricky: minimize sum of LIS, then subtract from total. DP with patience sorting variant to minimize sum.'],
  },

  'maximum-sum-of-nonadjacent-nodes': {
    intuition: 'Maximum sum path in binary tree where no two adjacent (parent-child) nodes are both selected.',
    algorithm: [
      'Same as House Robber on tree. DFS returning (include, exclude) pairs. Parent = max(include grandchildren + node, max children).',
    ],
    pitfalls: ['Same as LC 337. Post-order DP. Two values per node: max sum including it, max sum excluding it.'],
  },

  'maximum-xor-of-two-numbers-in-an-array': {
    intuition: 'Find maximum XOR of any two elements. Trie of binary representations.',
    algorithm: [
      'Build trie of all numbers. For each number, greedily choose the opposite bit at each trie level.',
    ],
    pitfalls: ['Same as LC 421. Trie approach O(32n). Alternative: linear algebra over GF(2) for basis.'],
  },

  'median-in-a-rowwise-sorted-matrix': {
    intuition: 'Find median of matrix where each row is sorted. Binary search on value, count elements <= mid.',
    algorithm: [
      'Binary search on value range [min, max]. Count elements <= mid using binary search on each row. Find smallest value with count > m*n/2.',
    ],
    pitfalls: ['O(r * log(max-min) * log(c)). Counting elements <= x across sorted rows uses binary search per row.'],
  },

  'median-of-bst': {
    intuition: 'Find median of BST. In-order traversal gives sorted sequence; pick middle element(s).',
    algorithm: [
      'Count total nodes n. In-order traversal: when counter reaches (n+1)/2 (and n/2 if even): record values.',
    ],
    pitfalls: ['Two-pass: count nodes, then in-order to find median. Or Morris traversal for O(1) space.'],
  },

  'merge-two-bst-s': {
    intuition: 'Merge two BSTs into one balanced BST. In-order both to get sorted arrays, merge, build balanced BST.',
    algorithm: [
      'In-order traverse both BSTs to get sorted arrays. Merge two sorted arrays. Build balanced BST from sorted array.',
    ],
    pitfalls: ['Three steps: in-order (O(n)), merge (O(m+n)), build balanced BST (O(m+n)). Total O(m+n).'],
  },

  'min-add-to-make-parentheses-valid': {
    intuition: 'Minimum additions to make parenthesis string valid. Track open count and close needed.',
    algorithm: [
      'Scan: open++ for (, open-- for ) if open>0 else close++. Answer = open + close.',
    ],
    pitfalls: ['Same as LC 921. Track unmatched ( and unmatched ). At end: both counts added give minimum additions.'],
  },

  'min-chars-to-add-for-palindrome': {
    intuition: 'Minimum characters to add at front to make string a palindrome. KMP on s + reverse(s).',
    algorithm: [
      'Form string: s + "#" + reverse(s). Compute KMP failure function. Answer = n - lps[last].',
    ],
    pitfalls: ['LPS (longest palindromic suffix) = LPS of s = LCS(s, reverse(s)) starting from beginning. KMP gives this efficiently.'],
  },

  'min-cost-climbing-stairs': {
    intuition: 'Minimum cost to reach top of stairs where you can climb 1 or 2 steps. DP.',
    algorithm: [
      'dp[i] = cost[i] + min(dp[i-1], dp[i-2]). Answer = min(dp[n-1], dp[n-2]).',
    ],
    pitfalls: ['Same as LC 746. Can start from step 0 or step 1. DP is O(n) O(1) with two variables.'],
  },

  'minimal-cost': {
    intuition: 'Minimum cost to make at most k jumps from first to last stone. Greedy or DP.',
    algorithm: [
      'Sort heights. With k jumps allowed: skip the k-1 largest gaps between consecutive stones.',
    ],
    pitfalls: ['Key insight: if you can make k jumps, you skip k-1 intermediate stones choosing the largest height differences.'],
  },

  'minimize-the-heights': {
    intuition:
      'Each tower must move up by k or down by k, and the final height cannot be negative. After the heights are ordered, the cheapest way to shrink the gap is to raise a prefix of shorter towers and lower a suffix of taller towers. The new minimum can only come from the first tower after it rises or from the first tower of the lowered suffix. The new maximum can only come from the last tower of the raised prefix or from the last tower after it falls. Trying every split therefore covers every useful assignment. A split is skipped when lowering would produce a negative height. The heights need to be ordered first, but a comparison sort is unnecessary when the array is already monotonic, and otherwise a radix sort orders the non negative values in linear time.',
    algorithm: [
      'If the array is already ascending, keep it. If it is descending, reverse it. Otherwise radix sort the heights.',
      'Start with the original gap between the last and first height.',
      'For each split index i from 1 to n-1, skip the split when arr[i] is smaller than k.',
      'Set the candidate minimum to the smaller of arr[0] + k and arr[i] - k.',
      'Set the candidate maximum to the larger of arr[i-1] + k and arr[n-1] - k.',
      'Keep the smallest candidate maximum minus candidate minimum, and return that gap.',
    ],
    example: {
      input: 'k = 2, arr = [1, 5, 8, 10]',
      steps: [
        'The original gap is 10 - 1 = 9.',
        'Raising 1 and lowering the rest gives heights 3, 3, 6, 8.',
        'The new gap is 8 - 3 = 5, which is the minimum.',
      ],
      output: '5',
    },
    pitfalls: [
      'Every tower must change by k. Leaving a tower unchanged is not allowed.',
      'A height smaller than k cannot be decreased, because the result would be negative.',
      'Adding k to every tower leaves the original gap unchanged, so that gap is always a valid starting answer.',
      'The split scan is correct only after the heights are ordered. An unsorted array can pick the wrong minimum and maximum.',
    ],
  },

  'minimize-the-heights-i': {
    intuition: 'Minimize difference between max and min tower heights by adding or subtracting k exactly once from each.',
    algorithm: [
      'Sort. For each split point: left towers get +k, right towers get -k. New range = max(arr[i-1]+k, arr[n-1]-k) - min(arr[0]+k, arr[i]-k).',
    ],
    pitfalls: ['Sort, try each split. Must add OR subtract exactly k (not choosing per tower). Check all n split points.'],
  },

  'minimize-the-heights-ii': {
    intuition: 'Same as minimize-the-heights-i but can choose to add OR subtract k for each tower independently.',
    algorithm: [
      'Sort. For each index i: left half gets +k, right half gets -k (or some combination). Try all splits.',
    ],
    pitfalls: ['Sort, iterate split points. At split i: minVal=min(arr[0]+k, arr[i]-k), maxVal=max(arr[i-1]+k, arr[n-1]-k). Track minimum range.'],
  },

  'minimum-cost-to-connect-all-houses-in-a-city': {
    intuition: 'Minimum spanning tree of houses with given edge costs. Prim or Kruskal.',
    algorithm: [
      'Build adjacency list of house connections. Run Prim or Kruskal to find MST. Sum MST edge weights.',
    ],
    pitfalls: ['Standard MST problem. Kruskal: sort edges, union-find. Prim: priority queue. O(E log E) or O(E log V).'],
  },

  'minimum-cost-to-cut-a-board-into-squares': {
    intuition: 'Cut board with minimum cost. Greedy: always make the most expensive cut first.',
    algorithm: [
      'Sort horizontal and vertical cuts descending. Greedily pick most expensive cut. Multiply by current segment count.',
    ],
    pitfalls: ['Greedy works: sort cuts descending. Track h_count (horizontal segments) and v_count. At each step multiply cut cost by segment count on perpendicular axis.'],
  },

  'minimum-cost-to-cut-a-stick-of-length-n': {
    intuition: 'Minimum cost to cut a stick at given positions. Interval DP.',
    algorithm: [
      'Add 0 and n as boundaries. dp[i][j] = min cost to cut stick between positions[i] and positions[j].',
      'dp[i][j] = min over all k in (i,j): dp[i][k] + dp[k][j] + positions[j]-positions[i].',
    ],
    pitfalls: ['Same as LC 1547. Interval DP on sorted cut positions. O(m^3) where m = number of cuts.'],
  },

  'minimum-cost-to-fill-given-weight': {
    intuition:
      'Each cost[i] gives the price of buying weight i+1 directly. To fill exactly weight w, either buy one available package or combine two smaller achievable weights. This is a shortest-path style DP over weights: once the minimum cost for x and y is known, weight x + y can be improved by paying mem[x] + mem[y].',
    algorithm: [
      'Create mem[1..w], initialized to -1 for unreachable weights.',
      'For each weight x from 1 to w, if cost[x-1] exists, set mem[x] = min(mem[x], cost[x-1]).',
      'For every pair 1 <= x <= y with x + y <= w, if mem[x] and mem[y] are reachable, relax mem[x + y].',
      'Use mem[x + y] = min(mem[x + y], mem[x] + mem[y]).',
      'Return mem[w]; -1 means weight w cannot be formed.',
    ],
    example: {
      input: 'cost = [1, 2, 4], w = 5',
      steps: [
        'Direct costs: weight 1 costs 1, weight 2 costs 2, weight 3 costs 4.',
        'Weight 4 is best formed as 2 + 2 with cost 2 + 2 = 4.',
        'Weight 5 is best formed as 2 + 3 with cost 2 + 4 = 6, or 1 + 4 with cost 1 + 4 = 5.',
        'Minimum cost to reach weight 5 is 5.',
      ],
      output: '5',
    },
    pitfalls: [
      'Treat -1 as unreachable; never add two unreachable subweights.',
      'cost[i] corresponds to weight i + 1, not weight i.',
      'Check all pairs x <= y so combinations like 2 + 3 and 3 + 2 are not double-counted incorrectly.',
    ],
  },

  'minimum-cost-to-merge-stones': {
    intuition: 'Merge stones with minimum cost where k adjacent stones merge at once. Interval DP.',
    algorithm: [
      'dp[i][j] = min cost to merge all stones from i to j. Merges possible when (j-i) % (k-1) == 0.',
    ],
    pitfalls: ['Same as LC 1000. Interval DP with step k-1. Add prefix sum for fast range sum computation.'],
  },

  'minimum-insert-and-delete-to-convert': {
    intuition:
      'Convert array a into b using only deletions from a and insertions into a (no replacements). Elements kept in order form a common subsequence; maximize its length L. Delete |a| − L unmatched elements from a and insert |b| − L missing elements - total |a| + |b| − 2L.',
    algorithm: [
      'Map each value in b to its index (assume distinct or use positions as in problem).',
      'Scan a: append b-index for values that appear in b to a list.',
      'Compute LIS length on that list - equals LCS length in O(n log n).',
      'Return (a.length − L) + (b.length − L).',
    ],
    example: {
      input: 'a = [4, 1, 3, 2], b = [1, 3, 4, 2]',
      steps: [
        'Common subsequence {1, 3, 2} has length 3.',
        'Delete 4 from a (1 op), insert 4 into position (1 op) → total 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Only insert/delete - reduce to LCS, not full edit distance.',
      'LIS on mapped indices works when matching value equality in order.',
      'Elements of a not in b must be deleted - they never enter the list.',
    ],
  },

  'minimum-k-consecutive-bit-flips': {
    intuition: 'Minimum number of k-bit flips to make all bits 1. Greedy sliding window.',
    algorithm: [
      'Sliding window: track flips in current window with a difference array. Flip at position i if current bit is 0 (accounting for flips).',
    ],
    pitfalls: ['Same as LC 995. Use flip difference array to track effect in O(1). O(n) overall.'],
  },

  'minimum-number-of-deletions-and-insertions': {
    intuition: 'Minimum operations (delete from S1, insert into S1) to convert S1 to S2. LCS based.',
    algorithm: [
      'LCS length = L. Deletions = len(S1) - L. Insertions = len(S2) - L. Total = len(S1)+len(S2) - 2*L.',
    ],
    pitfalls: ['Equivalent to edit distance with only insert/delete. LCS gives common subsequence; remaining chars must be deleted/inserted.'],
  },

  'minimum-number-of-workers': {
    intuition: 'Minimum workers to finish all tasks given constraints on task/worker assignments. Bipartite matching or greedy.',
    algorithm: [
      'Sort tasks and workers. Greedy assignment: assign each task to any qualified worker. Binary search for optimal grouping.',
    ],
    pitfalls: ['Problem-specific constraints vary. Common approach: sort and greedy assign with feasibility check.'],
  },

  'minimum-operations-to-connect-hospitals': {
    intuition: 'Minimum edges to add to connect all hospital nodes in a graph. Count connected components, need components-1 edges.',
    algorithm: [
      'Build graph of hospitals. BFS/DFS or Union-Find to count connected components C. Answer = C - 1.',
    ],
    pitfalls: ['Standard connected components problem. MST adds exactly C-1 edges to connect C components.'],
  },

  'minimum-repeat-to-make-substring': {
    intuition: 'Find minimum repetitions of string A to make B a substring. KMP or brute force.',
    algorithm: [
      'Minimum repeats = ceil(len(B)/len(A)). Try this many and one more repetition. Use KMP to check if B is substring.',
    ],
    pitfalls: ['Same as LC 686. Try repeating A exactly ceil(|B|/|A|) and ceil(|B|/|A|)+1 times. KMP search.'],
  },

  'minimum-steps-to-halve-sum': {
    intuition: 'Minimum operations to reduce array sum by half, each operation halves one element. Max-heap greedy.',
    algorithm: [
      'Max-heap. Repeatedly halve the largest element. Count operations until totalReduced >= initialSum/2.',
    ],
    pitfalls: ['Same as LC 2208. Greedy: always halve the largest. Use max-heap with floating point values. O(n log n).'],
  },

  'minimum-sum': {
    intuition: 'Given digits of two numbers, form two numbers with minimum possible sum. Sort digits, alternate assignment.',
    algorithm: [
      'Sort digits. Assign alternately: even-indexed digits to num1, odd-indexed to num2. Sum both.',
    ],
    pitfalls: ['Same as LC 2160. Sorting and alternating gives minimum sum of two numbers. Build numbers digit by digit.'],
  },

  'mirror-tree': {
    intuition: 'Check if binary tree is mirror of itself (symmetric). Recursive left-right comparison.',
    algorithm: [
      'isMirror(left, right): both null -> true. One null -> false. left.val==right.val and isMirror(left.left,right.right) and isMirror(left.right,right.left).',
    ],
    pitfalls: ['Same as LC 101. Recursive or iterative with queue checking pairs. O(n).'],
  },

  'missing-element-in-range': {
    intuition: 'Find elements in range [low, high] missing from array. Hashing or sort + scan.',
    algorithm: [
      'Store all array elements in a set. Iterate range [low, high]: collect elements not in set.',
    ],
    pitfalls: ['O(n + range). Use hashset for O(1) lookups. Output all missing elements in range.'],
  },

  'modify-the-array': {
    intuition: 'Modify array such that no two adjacent elements are equal. If equal, increment one.',
    algorithm: [
      'Scan left to right: if arr[i] == arr[i-1]: arr[i] = arr[i-1]+1.',
    ],
    pitfalls: ['Greedy: resolve conflicts left to right. Each fix may chain, so process sequentially.'],
  },

  'multiply-two-linked-lists': {
    intuition: 'Multiply two numbers represented as linked lists. Build numbers modulo 10^9+7.',
    algorithm: [
      'Traverse each list: num = (num*10 + digit) % MOD. Multiply both modular values.',
    ],
    pitfalls: ['Use modular arithmetic throughout to avoid overflow. Result = (num1 * num2) % MOD.'],
  },

  'nqueen-problem': {
    intuition: 'Place N queens on NxN board so no two attack each other. Backtracking with column/diagonal conflict tracking.',
    algorithm: [
      'Row by row: place queen in valid column. Track used columns, main diagonals (r-c), anti-diagonals (r+c). Backtrack if stuck.',
    ],
    pitfalls: ['Same as LC 51. Sets for O(1) conflict checks. Total solutions = N! / average branching. Return all valid boards.'],
  },

  'nearest-multiple-of-10': {
    intuition: 'Round a number string to nearest multiple of 10. Check last digit and round up or down.',
    algorithm: [
      'If last digit < 5: set to 0. If >= 5: set to 0 and carry +1 through preceding digits.',
    ],
    pitfalls: ['Handle carry propagation. Edge case: all 9s become "100...0". String arithmetic.'],
  },

  'nearly-sorted': {
    intuition: 'Sort a nearly sorted array where each element is at most k positions away from its correct position. Modified insertion sort or min-heap of size k+1.',
    algorithm: [
      'Min-heap of size k+1. Push elements one by one; when heap size > k: pop minimum to output.',
    ],
    pitfalls: ['O(n log k). Same as sorting with bounded disorder. Heap always contains candidates for current minimum.'],
  },

  'next-element-with-greater-frequency': {
    intuition: 'For each element, find the next element to the right with strictly greater frequency.',
    algorithm: [
      'Precompute frequencies. Use monotonic stack: pop when freq[arr[top]] < freq[arr[i]]. Record answer.',
    ],
    pitfalls: ['Two-pass: frequency count, then monotonic stack scan. O(n) total.'],
  },

  'nine-divisors': {
    intuition: 'Count numbers up to n that have exactly 9 divisors. Numbers of form p^8 or p^2*q^2.',
    algorithm: [
      'Sieve primes up to sqrt(n). Count: p^8 <= n gives one form. p^2*q^2 <= n where p!=q gives another. Combine.',
    ],
    pitfalls: ['Exactly 9 divisors: n=p^8 (divisors 1,p,...,p^8) or n=p^2*q^2 (divisors: 3*3=9). Use sieve.'],
  },

  'not-a-subset-sum': {
    intuition: 'Find smallest positive number that cannot be represented as sum of any subset of array.',
    algorithm: [
      'Sort array. Maintain reach=0. For each element: if arr[i] <= reach+1: reach += arr[i]. Else break. Answer = reach+1.',
    ],
    pitfalls: ['Greedy: if sorted arr[i] <= reach+1, then all values 1..reach+arr[i] are reachable. O(n log n).'],
  },

  'nth-natural-number': {
    intuition: 'Find nth natural number that does not contain digit 9. Treat remaining digits 0-8 as base-9 number system.',
    algorithm: [
      'Convert n to base 9. Map each digit 0-8 to digits 0-8 (no 9). That gives the nth number.',
    ],
    pitfalls: ['Base-9 conversion: digits 0,1,2,...,8 map directly. Digit 9 is never used. n in base 9 gives the answer.'],
  },

  'number-of-pairs': {
    intuition: 'Count pairs (i,j) where i < j. If array values can repeat, count using arithmetic or hashmap.',
    algorithm: [
      'For distinct pairs: n*(n-1)/2. For pairs with constraint (like arr[i] < arr[j]): sort + binary search or BIT.',
    ],
    pitfalls: ['Problem-specific. For all pairs i<j: n*(n-1)/2. For pairs with value constraint: count inversions or use BIT.'],
  },

  'number-of-paths-in-a-matrix-with-k-coins': {
    intuition: 'Count paths from top-left to bottom-right collecting exactly k coins. 3D DP.',
    algorithm: [
      'dp[i][j][c] = number of paths to reach (i,j) with exactly c coins collected.',
    ],
    pitfalls: ['O(m*n*k) DP. Transitions: dp[i][j][c] += dp[i-1][j][c-mat[i][j]] + dp[i][j-1][c-mat[i][j]].'],
  },

  'number-of-rectangles-in-a-circle': {
    intuition: 'Count axis-aligned rectangles that fit inside a circle of radius r. Enumerate half-widths and compute valid half-heights.',
    algorithm: [
      'For each half-width w from 1 to r: max half-height h = floor(sqrt(r^2 - w^2)). Count += h * 4 (all combinations of signs and w/h swap if distinct).',
    ],
    pitfalls: ['Count ordered pairs (w,h) with w^2+h^2 <= r^2, w,h >= 1. Each gives distinct rectangle size. Multiply by 4 for all sign combinations.'],
  },

  'occurence-of-an-integer-in-a-linked-list': {
    intuition: 'Count occurrences of a target value in linked list. Linear scan.',
    algorithm: [
      'Traverse list, increment counter each time node.val == target.',
    ],
    pitfalls: ['Simple O(n) traversal. Handle empty list (return 0).'],
  },

  'overlapping-intervals': {
    intuition: 'Find maximum overlap of intervals at any point. Sweep line or sort by start.',
    algorithm: [
      'Sort starts and ends separately. Two pointer sweep: increment count on start, decrement on end. Track max.',
    ],
    pitfalls: ['Same as "meeting rooms II" (LC 253). Sort starts and ends. O(n log n).'],
  },

  'pair-sum-in-bst': {
    intuition: 'Find if BST contains a pair with given sum. Two-pointer using in-order (ascending) and reverse in-order (descending).',
    algorithm: [
      'Two stacks for in-order and reverse in-order iteration. Two-pointer approach: sum < target advance left, else advance right.',
    ],
    pitfalls: ['Same as LC 653. Can also convert to sorted array via in-order, then two-pointer. O(n) time O(h) space.'],
  },

  'pair-with-given-sum-in-a-sorted-array': {
    intuition: 'Check if sorted array has pair summing to target. Two pointers.',
    algorithm: [
      'Left=0, right=n-1. If sum==target: found. If sum<target: left++. If sum>target: right--.',
    ],
    pitfalls: ['Classic two-pointer on sorted array. O(n). Same as LC 167.'],
  },

  'palindrome-substrings': {
    intuition: 'Count all palindromic substrings in a string. Expand around center or Manacher.',
    algorithm: [
      'For each center (n odd + n-1 even centers): expand while palindrome. Count each valid palindrome.',
    ],
    pitfalls: ['Same as LC 647. O(n^2) expand-around-center. O(n) with Manacher algorithm.'],
  },

  'partitions-with-given-difference': {
    intuition: 'Count ways to partition array into two subsets with difference equal to d. Count subsets with sum = (total+d)/2.',
    algorithm: [
      'If (total+d) % 2 != 0: 0. Else target = (total+d)/2. Count subsets summing to target (like 0-1 knapsack count).',
    ],
    pitfalls: ['Same as LC 494 (Target Sum). Transform: S1-S2=d, S1+S2=total => S1=(total+d)/2. Standard subset count DP.'],
  },

  'populate-inorder-successor-for-all-nodes': {
    intuition: 'Set "next" pointer of each BST node to its in-order successor.',
    algorithm: [
      'Reverse in-order (right-root-left). Maintain prev pointer. Set curr.next = prev. Update prev = curr.',
    ],
    pitfalls: ['Reverse in-order sets successors correctly. Or: standard in-order, track previous node and set its next to current.'],
  },

  'possible-words-from-phone-digits': {
    intuition: 'Generate all possible words from phone keypad digit sequence. Backtracking (letter combinations).',
    algorithm: [
      'Map each digit to its letters. Backtrack: for current digit append each letter, recurse for next digit.',
    ],
    pitfalls: ['Same as LC 17. Recursion depth = length of digit string. Total combinations = product of letter counts.'],
  },

  'postfix-evaluation': {
    intuition: 'Evaluate postfix (Reverse Polish Notation) expression. Stack-based evaluation.',
    algorithm: [
      'For each token: if operand push to stack. If operator: pop two operands, apply operator, push result.',
    ],
    pitfalls: ['Same as LC 150. Handle negative numbers. Division should truncate toward zero.'],
  },

  'power-of-k-in-factorial-of-n': {
    intuition: 'Find largest power of k that divides n!. Legendre formula for prime k; factorize k for composite.',
    algorithm: [
      'If k is prime: sum = floor(n/k) + floor(n/k^2) + ...',
      'If k is composite: factorize k = p1^a1 * ... Find min(power_of_pi_in_n! / ai) over all prime factors.',
    ],
    pitfalls: ['Legendre formula for prime powers. For composite k: take minimum ratio across prime factors of k.'],
  },

  'powerful-integer': {
    intuition: 'Find all unique powerful integers: x^i + y^j <= bound for i,j >= 0.',
    algorithm: [
      'Iterate i starting from 0 while x^i <= bound. Iterate j while x^i+y^j <= bound. Collect unique values.',
    ],
    pitfalls: ['Same as LC 970. Handle x=1 or y=1 specially (loop at most once). Use set for uniqueness.'],
  },

  'prime-list': {
    intuition: 'Linked list where each node value is replaced by nearest prime. For each value find closest prime.',
    algorithm: [
      'For each node value: find nearest prime (check prev and next values using primality test).',
    ],
    pitfalls: ['Simple primality test (trial division) for values in range. Walk left and right from each value to find nearest prime.'],
  },

  'prime-pair-with-target-sum': {
    intuition: 'Find all pairs of primes that sum to a given target (Goldbach-style). Sieve + pair finding.',
    algorithm: [
      'Sieve of Eratosthenes up to target. For each prime p <= target/2: if target-p is also prime: output pair.',
    ],
    pitfalls: ['Two primes summing to even number: one must be 2 or both odd. Sieve to target then linear scan.'],
  },

  'print-bracket-number': {
    intuition: 'Number each bracket pair: opening bracket gets number, closing bracket gets matching number. Stack.',
    algorithm: [
      'counter=0, stack. On open bracket: push ++counter, print counter. On close: print top, pop.',
    ],
    pitfalls: ['Simple stack simulation. O(n). Track counter for numbering and stack for matching.'],
  },

  'print-diagonally': {
    intuition: 'Print matrix elements diagonally (anti-diagonal order). Group elements by i+j sum.',
    algorithm: [
      'Elements with same i+j are on same anti-diagonal. Iterate diagonal index 0 to m+n-2. Print elements in each diagonal.',
    ],
    pitfalls: ['Index trick: diagonal d contains elements where row+col=d. Bounds: row in [max(0,d-n+1), min(d,m-1)].'],
  },

  'print-leaf-nodes-from-preorder-traversal-of-bst': {
    intuition: 'Given preorder traversal, identify and print leaf nodes of the BST without constructing the tree.',
    algorithm: [
      'Simulate BST insertion using stack. A node is a leaf if no subsequent node falls in its value range as left/right child.',
    ],
    pitfalls: ['Use stack to track valid range at each position. A preorder element with no children in both directions is a leaf.'],
  },

  'quick-sort-on-linked-list': {
    intuition: 'Apply quicksort to a linked list. Choose pivot, partition, recursively sort sub-lists.',
    algorithm: [
      'Choose last element as pivot. Partition: rearrange elements. Recursively sort left and right parts.',
    ],
    pitfalls: ['Linked list partition requires relinking nodes. Use tail as pivot. O(n log n) average, O(n^2) worst case.'],
  },

  'rat-in-a-maze': {
    intuition: 'Find all paths from top-left to bottom-right in a binary maze. Backtracking with DFS.',
    algorithm: [
      'DFS with visited array. From each cell try all 4 directions. On reaching destination: record path. Backtrack.',
    ],
    pitfalls: ['Same as LC maze problems. Mark visited to avoid cycles. Collect all valid paths.'],
  },

  'remaining-string': {
    intuition: 'Given string, remove all occurrences of a character and return remaining string after kth removal.',
    algorithm: [
      'Count positions of target character. If fewer than k occurrences: return original. Remove first k occurrences.',
    ],
    pitfalls: ['Build result by skipping the kth occurrence (1-indexed). Simple O(n) scan.'],
  },

  'remove-all-occurences-of-duplicates-in-a-linked-list': {
    intuition: 'Remove all nodes that have duplicate values in a linked list.',
    algorithm: [
      'Frequency map: count occurrences. Rebuild list keeping only nodes with count == 1. Or dummy head + skip runs.',
    ],
    pitfalls: ['Same as LC 82. Use dummy head. Skip entire runs of same value. O(n).'],
  },

  'remove-bst-keys-outside-given-range': {
    intuition: 'Remove all BST nodes with values outside [min, max] range.',
    algorithm: [
      'Post-order: if node.val < min return trimBST(node.right, min, max). If > max return trimBST(node.left, min, max). Else recurse both sides.',
    ],
    pitfalls: ['Same as LC 669. Recursive trim: out-of-range nodes are replaced by their subtree that might be in range.'],
  },

  'remove-duplicates': {
    intuition: 'Remove duplicate elements from sorted array in-place.',
    algorithm: [
      'Two pointers: write pointer w=0. For each element arr[i]: if arr[i] != arr[w]: arr[++w] = arr[i]. Return w+1.',
    ],
    pitfalls: ['Same as LC 26. O(n) O(1). Works only on sorted arrays. For unsorted: use hashset.'],
  },

  'remove-duplicates-in-array': {
    intuition: 'Remove duplicates from unsorted array. HashSet approach.',
    algorithm: [
      'Iterate array. Add to set if not seen. Build result from elements first seen.',
    ],
    pitfalls: ['For sorted: two-pointer. For unsorted: hashset maintaining insertion order. O(n).'],
  },

  'remove-half-nodes': {
    intuition: 'Remove all half nodes (nodes with only one child) from binary tree.',
    algorithm: [
      'Post-order: process children first. If node has only left child: return left child. If only right: return right child. Else return node.',
    ],
    pitfalls: ['Half node has exactly one child. Post-order replacement. O(n). Leaf nodes and full nodes are kept.'],
  },

  'remove-spaces': {
    intuition: 'Remove leading, trailing, and extra spaces from string, keeping single space between words.',
    algorithm: [
      'Split by spaces, filter empty tokens, rejoin with single space.',
    ],
    pitfalls: ['Same as LC 151. Or manual two-pointer scan. Handle multiple consecutive spaces and leading/trailing.'],
  },

  'remove-the-balls': {
    intuition: 'Remove balls in pairs of same color, count remaining. Stack-based simulation.',
    algorithm: [
      'Stack: push ball. If top equals current: pop (they cancel). Count remaining stack size.',
    ],
    pitfalls: ['Similar to LC 1047 (remove all adjacent duplicates). Stack simulation O(n). Final stack size is answer.'],
  },

  'reorganize-the-array': {
    intuition: 'Rearrange array so all negative elements appear before positive. Maintain relative order (stable).',
    algorithm: [
      'Two passes: collect negatives maintaining order, then positives. Concatenate.',
    ],
    pitfalls: ['Stable partition. O(n) with extra space. In-place stable partition is O(n log n).'],
  },

  'replace-os-with-xs': {
    intuition: 'Replace all Os in a matrix that are completely surrounded by Xs with Xs. BFS/DFS from border.',
    algorithm: [
      'Mark all Os connected to border as safe (BFS from border). Replace remaining Os with X. Restore safe Os.',
    ],
    pitfalls: ['Same as LC 130. Border-connected Os are safe. Interior-only Os get replaced. O(m*n).'],
  },

  'reverse-an-array': {
    intuition: 'Reverse an array in-place. Two-pointer swap from both ends.',
    algorithm: [
      'Left=0, right=n-1. While left < right: swap, left++, right--.',
    ],
    pitfalls: ['O(n) O(1). Fundamental operation. Same as LC 344 for strings.'],
  },

  'roman-number-to-integer': {
    intuition: 'Convert Roman numeral to integer. Scan right to left; subtract if current < next, else add.',
    algorithm: [
      'Map each symbol to value. Scan from right. If val < prevVal: subtract. Else add. Track prevVal.',
    ],
    pitfalls: ['Same as LC 13. Subtractive notation: IV=4, IX=9 etc. Right-to-left scan handles this naturally.'],
  },

  'roof-top': {
    intuition: 'Find maximum number of consecutive steps that can be climbed going uphill (arr[i+1] > arr[i]).',
    algorithm: [
      'Track current run of increasing steps. Reset on decrease. Track maximum run.',
    ],
    pitfalls: ['Simple linear scan. Reset counter when arr[i] >= arr[i+1]. Maximum consecutive increasing steps.'],
  },

  'root-to-leaf-path-sum': {
    intuition: 'Check if there exists a root-to-leaf path with sum equal to target.',
    algorithm: [
      'DFS: subtract node value from target. At leaf: check if target == 0.',
    ],
    pitfalls: ['Same as LC 112. Recurse with remaining sum. Leaf condition: no children. O(n).'],
  },

  'root-to-leaf-paths-sum': {
    intuition: 'Sum of numbers formed by root-to-leaf paths (each path represents a number).',
    algorithm: [
      'DFS: pass current number = prev * 10 + node.val. At leaf: add to total sum.',
    ],
    pitfalls: ['Same as LC 129. Accumulate number at each level. Sum all leaf values.'],
  },

  'rotate-a-linked-list': {
    intuition: 'Rotate linked list to the right by k positions. Find new tail, relink.',
    algorithm: [
      'Find length n. Normalize k = k%n. If k==0: return head. Find node at position n-k-1 (new tail). New head = new tail.next. Connect old tail to head.',
    ],
    pitfalls: ['Same as LC 61. Handle k >= n with modulo. Make circular then break at right position.'],
  },

  'rotate-and-delete': {
    intuition: 'Alternating operations: rotate array and delete specific element. Simulate rounds.',
    algorithm: [
      'In each round i: rotate right by 1, delete element at position n-i (1-indexed). Repeat until one remains.',
    ],
    pitfalls: ['Simulate O(n^2). Use deque for efficient rotation and deletion.'],
  },

  'rotate-deque-by-k': {
    intuition: 'Rotate a deque by k positions. Pop from front, push to back k times.',
    algorithm: [
      'For clockwise k rotation: move last k elements to front. Or rotate(deque, k) using deque operations.',
    ],
    pitfalls: ['Normalize k = k % size. Deque rotation in O(k) or O(n-k) depending on direction.'],
  },

  'search-in-a-rowcolumn-sorted-matrix': {
    intuition: 'Search in matrix where each row and column is sorted. Start from top-right corner.',
    algorithm: [
      'Start at (0, n-1). If target == mat[r][c]: found. If target < mat[r][c]: c--. If target > mat[r][c]: r++.',
    ],
    pitfalls: ['Same as LC 240. O(m+n) staircase search. Each step eliminates a row or column.'],
  },

  'search-in-a-rowwise-sorted-matrix': {
    intuition: 'Search in matrix where each row is sorted independently. Binary search on each row.',
    algorithm: [
      'For each row: binary search for target. Return true if found in any row.',
    ],
    pitfalls: ['O(m log n). If rows are also connected (end of row < start of next): treat as flat sorted array and binary search O(log mn).'],
  },

  'search-in-an-almost-sorted-array': {
    intuition: 'Search in array where each element may be off by at most 1 position. Modified binary search.',
    algorithm: [
      'Binary search: check mid, mid-1, mid+1. If found: return. If arr[mid-1] > target: hi=mid-2. Else lo=mid+2.',
    ],
    pitfalls: ['Must check three positions at each step. O(log n) with slightly larger constant.'],
  },

  'search-in-fully-rotated-sorted-2d-matrix': {
    intuition: 'Search in fully rotated sorted matrix where element may be anywhere. Check each row or flatten.',
    algorithm: [
      'Since rotation breaks the staircase property, binary search each row independently.',
    ],
    pitfalls: ['Cannot use staircase search on fully rotated matrix. O(m log n) by binary searching each row.'],
  },

  'search-in-rotated-sorted-array': {
    intuition: 'Search in sorted array rotated at an unknown pivot. Modified binary search.',
    algorithm: [
      'Find which half is sorted. If target in sorted half: search there. Else search other half.',
    ],
    pitfalls: ['Same as LC 33. One half is always sorted. Determine which using arr[lo] vs arr[mid]. O(log n).'],
  },

  'search-insert-position-of-k-in-a-sorted-array': {
    intuition: 'Find index to insert k in sorted array (or return existing index). Binary search lower_bound.',
    algorithm: [
      'Binary search: find first position where arr[pos] >= k.',
    ],
    pitfalls: ['Same as LC 35. Binary search lower bound. O(log n).'],
  },

  'search-pattern-rabinkarp-algorithm': {
    intuition: 'Find pattern in text using Rabin-Karp rolling hash algorithm.',
    algorithm: [
      'Compute hash of pattern. Slide window over text: rolling hash. If hash matches: verify character by character.',
    ],
    pitfalls: ['Handle hash collisions with verification. O(n+m) average, O(nm) worst case. Choose large prime and base.'],
  },

  'second-best-minimum-spanning-tree': {
    intuition: 'Find MST with second minimum total weight. Find MST first, then for each non-tree edge try swapping with max tree edge on path.',
    algorithm: [
      'Build MST. For each non-MST edge (u,v,w): second MST cost = MST cost - maxEdge(u,v in MST) + w.',
      'Track max edge on path between any two MST nodes using DFS/LCA preprocessing.',
    ],
    pitfalls: ['Precompute max edge on every tree path with O(n^2) or O(n log n) with LCA. Then check each non-tree edge.'],
  },

  'set-matrix-zeros': {
    intuition: 'Set entire row and column to 0 if any element is 0. In-place O(1) space using first row/col as markers.',
    algorithm: [
      'First pass: mark which rows and columns need zeroing using first row and col. Second pass: zero marked rows/cols.',
    ],
    pitfalls: ['Same as LC 73. Track if first row/col themselves contain zero separately. O(mn) time O(1) space.'],
  },

  'shop-in-candy-store': {
    intuition: 'Buy k candies, for each bought candy get some free. Find min and max cost. Sort + greedy.',
    algorithm: [
      'Sort. Min cost: buy cheapest, get k freebies from most expensive. Max cost: buy most expensive, get freebies from cheapest.',
    ],
    pitfalls: ['Two greedy strategies. Min: pick from front, get free from back. Max: pick from back, get free from front.'],
  },

  'shortest-cycle': {
    intuition:
      'The shortest cycle in an undirected unweighted graph is its girth. Running BFS from a starting vertex explores vertices in order of their shortest distance from that start. Whenever the search from u sees an already visited neighbor v that is not the BFS parent of u, the tree paths from the start to u and v together with the edge (u, v) close a cycle of length dist[u] + dist[v] + 1. Repeating this from every vertex guarantees that the true shortest cycle is discovered with its start on the cycle. Reusing the distance, parent, and queue arrays avoids allocation overhead, and once twice dist[u] reaches the best length found so far, no remaining node in that BFS can improve it.',
    algorithm: [
      'Allocate reusable dist, parent, and primitive queue arrays of size V and set ans to infinity.',
      'For each start vertex from 0 to V - 1, reset dist to -1, set dist[start] = 0, parent[start] = -1, and enqueue start.',
      'While the queue is not empty, pop u. If 2 * dist[u] is at least ans, break out of this BFS early.',
      'For each neighbor v of u: if dist[v] is -1, set dist[v] = dist[u] + 1, parent[v] = u, and enqueue v; otherwise if v is not parent[u], minimize ans with dist[u] + dist[v] + 1.',
      'Return -1 if ans is still infinity, otherwise return ans.',
    ],
    example: {
      input: '4-cycle adj = [[1,3],[0,2],[1,3],[2,0]]',
      steps: [
        'BFS from 0 visits 1 and 3 at distance 1, then 2 at distance 2 from 1.',
        'When 3 checks neighbor 2, 2 is already visited at distance 2 and is not the parent of 3, giving length 1 + 2 + 1 = 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Do not run BFS from only one vertex. A cycle that does not pass through the root can be reported with extra tail edges attached unless every vertex is tried as start.',
      'Check parent[u] != v so the undirected edge back to the immediate parent is not mistaken for a cycle.',
      'Use 2 * dist[u] >= ans for pruning, not 2 * dist[u] + 1 >= ans, because a neighbor can sit one level earlier at dist[u] - 1.',
      'If the graph is a forest with no cycles, return -1.',
    ],
  },

  'shortest-path-using-atmost-one-curved-edge': {
    intuition: 'Shortest path where one edge can use a curved (alternative) weight. Dijkstra with extra state.',
    algorithm: [
      'State: (node, curved_used). Dijkstra with two layers: one for curved not used, one for curved used.',
    ],
    pitfalls: ['Modified Dijkstra with boolean state for curved edge used. O((V+E) log V).'],
  },

  'smallest-divisor': {
    intuition: 'Find smallest divisor such that sum of ceiling(arr[i]/divisor) <= threshold. Binary search.',
    algorithm: [
      'Binary search on divisor in [1, max(arr)]. For each divisor d: check if sum of ceil(arr[i]/d) <= threshold.',
    ],
    pitfalls: ['Same as LC 1283. Binary search on answer. Ceiling division: (a+b-1)/b or math.ceil. O(n log max).'],
  },

  'smallest-number': {
    intuition: 'Form smallest number from given digits. Sort digits ascending; handle leading zeros.',
    algorithm: [
      'Sort digits ascending. If all zeros: return "0". If first digit is 0: find first non-zero, put it first.',
    ],
    pitfalls: ['For single-digit constraint: just sort and concatenate. Avoid leading zeros (edge case with multiple zeros).'],
  },

  'smallest-positive-missing-number': {
    intuition: 'Find smallest positive integer not in array. Cyclic sort / index marking.',
    algorithm: [
      'Cyclic sort: place each positive integer x at index x-1 (if 1<=x<=n). Then scan for first position where arr[i]!=i+1.',
    ],
    pitfalls: ['Same as LC 41. O(n) time O(1) space. Cyclic sort variant or mark visited by negating.'],
  },

  'smallest-range-in-k-lists': {
    intuition: 'Find smallest range containing at least one element from each of k sorted lists. Min-heap.',
    algorithm: [
      'Push first element of each list into min-heap, track max. Pop min, push next from same list, update max. Range = max-min. Track minimum range.',
    ],
    pitfalls: ['Same as LC 632. O(n log k) where n = total elements. Always maintain one element from each list in heap.'],
  },

  'smallest-window-containing-all-characters': {
    intuition: 'Smallest window in string containing all characters of pattern. Sliding window with frequency map.',
    algorithm: [
      'Need map for pattern. Expand right until all covered. Contract left while still valid. Track min window.',
    ],
    pitfalls: ['Same as LC 76. Two frequency maps or difference tracking. O(n).'],
  },

  'smallest-window-in-a-string-containing-all-the-characters-of-another-string': {
    intuition: 'Same as minimum window substring. Sliding window approach.',
    algorithm: [
      'Frequency map of pattern. Two pointers. Expand right: update counts. When all covered: contract left. Update answer.',
    ],
    pitfalls: ['Identical to LC 76. The longer problem name is the same problem.'],
  },

  'solve-the-sudoku': {
    intuition: 'Solve a 9x9 Sudoku puzzle using backtracking.',
    algorithm: [
      'For each empty cell: try digits 1-9. Check row, col, 3x3 box conflict. Recurse. Backtrack if stuck.',
    ],
    pitfalls: ['Same as LC 37. Use bitmasks for fast conflict checks. Worst case O(9^81) but pruning makes it fast.'],
  },

  'sort-a-k-sorted-doubly-linked-list': {
    intuition: 'Sort doubly linked list where each element is at most k positions from its correct position. Min-heap of size k+1.',
    algorithm: [
      'Add first k+1 nodes to min-heap. Pop minimum to result, add next node from list. Repeat.',
    ],
    pitfalls: ['O(n log k). Same as nearly sorted array but on DLL. Maintain k+1 size heap while traversing.'],
  },

  'sort-a-linked-list-of-0s-1s-and-2s': {
    intuition: 'Sort linked list of 0s, 1s, and 2s. Count and reconstruct, or Dutch National Flag on nodes.',
    algorithm: [
      'Count 0s, 1s, 2s. Overwrite nodes: first count0 nodes get 0, next count1 get 1, rest get 2.',
    ],
    pitfalls: ['Two passes: count then overwrite values. O(n). Alternative: maintain 3 separate lists and merge.'],
  },

  'sort-by-absolute-difference': {
    intuition: 'Sort array by absolute difference from a given value.',
    algorithm: [
      'Custom sort: compare |arr[i]-x| vs |arr[j]-x|. Sort ascending by absolute difference.',
    ],
    pitfalls: ['Standard sort with custom comparator. O(n log n). Stable sort to handle ties.'],
  },

  'sort-in-specific-order': {
    intuition:
      'Every odd value must appear before every even value. Within the odd block the order is descending, and within the even block it is ascending. Extra lists for each parity waste linear space. An in place partition moves every odd entry to a growing prefix, after which that prefix can be sorted ascending and reversed, and the even suffix can be sorted ascending on its own.',
    algorithm: [
      'Scan the array and swap each odd value into the next open slot at the front, counting how many odds were placed.',
      'Sort the odd prefix ascending, then reverse it so the odds become descending.',
      'Sort the remaining even suffix ascending.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 5, 4, 7, 10]',
      steps: [
        'After the partition the odds sit first, for example [1, 3, 5, 7, 4, 2, 10].',
        'Sorting and reversing the odd prefix yields [7, 5, 3, 1].',
        'Sorting the even suffix yields [2, 4, 10], so the full array becomes [7, 5, 3, 1, 2, 4, 10].',
      ],
      output: '[7, 5, 3, 1, 2, 4, 10]',
    },
    pitfalls: [
      'Treat 0 as even. It belongs in the ascending even block, not with the odds.',
      'Reverse only the odd prefix. Reversing the whole array after one sort breaks the even half.',
      'A custom comparator sort is fine, but building two ArrayLists uses more memory than the partition.',
      'Comparison sorting still costs O(n log n). The win here is constant extra space.',
    ],
  },

  'sort-the-given-array-after-applying-the-given-equation': {
    intuition: 'Sort array after applying f(x) = ax^2 + bx + c transformation. Two-pointer from sorted ends.',
    algorithm: [
      'If a >= 0: parabola opens up, min at vertex, max at ends. Two pointers fill result from ends.',
      'If a < 0: max at vertex, fill from middle.',
    ],
    pitfalls: ['Same as LC 360. O(n) two-pointer after O(n log n) sort. Direction depends on sign of a.'],
  },

  'sorted-and-rotated-minimum': {
    intuition: 'Find minimum in sorted and rotated array. Binary search.',
    algorithm: [
      'If arr[mid] > arr[right]: min is in right half. Else min is in left half (including mid).',
    ],
    pitfalls: ['Same as LC 153. O(log n). When no rotation: arr[0] is minimum. Handle duplicates carefully.'],
  },

  'split-an-array-into-two-equal-sum-subarrays': {
    intuition: 'Check if array can be split into two parts with equal sum. Prefix sum check.',
    algorithm: [
      'Total sum must be even. Find index where prefix sum = total/2.',
    ],
    pitfalls: ['O(n). Total odd: impossible. Find split point where prefix sum equals half.'],
  },

  'split-array-in-three-equal-sum-subarrays': {
    intuition: 'Check if array can be split into 3 parts with equal sum. Prefix sum to find two split points.',
    algorithm: [
      'Total sum must be divisible by 3. Find first index with prefix sum = total/3, then find second index with prefix sum = 2*total/3.',
    ],
    pitfalls: ['O(n). Enumerate split points with prefix sum tracking. Return indices (not values).'],
  },

  'split-array-subsequences': {
    intuition: 'Split array into minimum number of consecutive increasing sequences each of length >= 3.',
    algorithm: [
      'Greedy: use frequency map and end-count map. For each x: prefer appending to existing sequence ending at x-1.',
    ],
    pitfalls: ['Same as LC 659. Two maps: count remaining, ends. Greedy append then start new. O(n).'],
  },

  'split-linked-list-alternatingly': {
    intuition: 'Split linked list into two halves alternately (first, third, fifth... and second, fourth, sixth...).',
    algorithm: [
      'Two pointers: odd and even. Advance both skipping one node each. Split: odd.next = null.',
    ],
    pitfalls: ['Same as LC 328 (odd-even list). O(n) O(1). Maintain two separate chains and separate them.'],
  },

  'split-the-array': {
    intuition: 'Split array into two equal-length subarrays each with distinct elements. Frequency check.',
    algorithm: [
      'If n is odd: false. Count frequencies. Each frequency must be <= 2.',
    ],
    pitfalls: ['Same as LC 2965. Each element can appear at most twice (once in each half). O(n).'],
  },

  'stable-marriage-problem': {
    intuition: 'Find stable matching between two groups using Gale-Shapley algorithm.',
    algorithm: [
      'Men propose in order of preference. Women tentatively accept best proposal, reject others. Continue until all matched.',
    ],
    pitfalls: ['Gale-Shapley: O(n^2). Result is man-optimal stable matching. No blocking pair exists.'],
  },

  'stock-buy-and-sell-multiple-transaction-allowed': {
    intuition: 'Maximum profit with unlimited transactions. Sum all positive differences.',
    algorithm: [
      'For each day: if prices[i] > prices[i-1]: profit += prices[i] - prices[i-1].',
    ],
    pitfalls: ['Same as LC 122. Greedy: capture every upward move. O(n) O(1).'],
  },

  'stream-first-nonrepeating': {
    intuition: 'For each character in a stream, find the first non-repeating character so far. Queue + frequency map.',
    algorithm: [
      'Frequency map. Queue of characters in order. On query: remove from front while freq[front] > 1. Front is answer.',
    ],
    pitfalls: ['Maintain order with queue. O(1) amortized per operation. Lazily remove repeated characters from front.'],
  },

  'string-stack': {
    intuition: 'Implement a stack that supports push, pop, and getMin using strings as elements.',
    algorithm: [
      'Standard stack with array or linked list backing. String operations same as any stack.',
    ],
    pitfalls: ['Standard stack implementation. Push = prepend/append. Pop = remove top. O(1) operations.'],
  },

  'subarrays-with-equal-number-of-occurences': {
    intuition: 'Count subarrays where occurrences of x and y are equal. Prefix sum with difference tracking.',
    algorithm: [
      'Encode: +1 for x, -1 for y. Count subarrays with sum 0 using hashmap of prefix sum frequencies.',
    ],
    pitfalls: ['Transform to "subarrays with sum 0". Prefix difference hashmap gives O(n) solution.'],
  },

  'subarray-range-with-given-sum': {
    intuition: 'Find number of subarrays with sum in range [lower, upper]. Prefix sum + sorted structure.',
    algorithm: [
      'Prefix sums. For each j: count i < j where prefix[j]-upper <= prefix[i] <= prefix[j]-lower. Use sorted array or BIT.',
    ],
    pitfalls: ['Same as LC 327. Merge sort or BIT to count inversions in given range. O(n log n).'],
  },

  'subarrays-with-at-most-k-distinct-integers': {
    intuition: 'Count subarrays with at most k distinct integers. Sliding window.',
    algorithm: [
      'Sliding window: expand right. When distinct > k: shrink left. Count = right - left + 1 for each right.',
    ],
    pitfalls: ['Same as LC 992 helper. O(n). For exactly k: atMost(k) - atMost(k-1).'],
  },

  'subarrays-with-first-element-minimum': {
    intuition: 'Count subarrays where the first element is the minimum. Monotonic stack.',
    algorithm: [
      'For each index i: find how far right arr[i] remains the minimum (next smaller element). Count = span length.',
    ],
    pitfalls: ['Use monotonic stack to find next smaller element. For each position, count valid subarrays starting here.'],
  },

  'subset-xor': {
    intuition: 'Find XOR of XOR values of all subsets of array. Result = 0 if n>1 (each element XORed even times), else arr[0].',
    algorithm: [
      'For n>1: XOR of all subset XORs = 0. For n==1: arr[0]. Alternatively: OR of all elements * 2^(n-1).',
    ],
    pitfalls: ['Mathematical insight: each element appears in 2^(n-1) subsets. If n>1: XOR cancels. Result = arr[0] if n==1.'],
  },

  'substrings-of-length-k-with-k1-distinct-elements': {
    intuition: 'Count substrings of length k with exactly k-1 distinct characters. Sliding window.',
    algorithm: [
      'Fixed window of size k. Track distinct character count. When window has exactly k-1 distinct: count++.',
    ],
    pitfalls: ['Fixed-size sliding window. Update frequency map as window slides. O(n).'],
  },

  'substrings-with-more-1s-than-0s': {
    intuition:
      'A substring has more 1s than 0s when its (+1/−1) sum is positive. Prefix sums turn this into: count earlier prefixes strictly smaller than the current prefix. A Fenwick tree over shifted prefix sums gives O(log n) per update/query.',
    algorithm: [
      'Map 1 → +1 and 0 → −1; maintain running prefix sum.',
      'Offset sums by n+1 so indices stay non-negative in the BIT.',
      'Before processing position i, add query(prefixSum − 1) to the answer.',
      'Insert current prefix sum into the BIT and continue.',
    ],
    example: {
      input: 's = "10101"',
      steps: [
        'Prefix sums: 0, 1, 0, 1, 0, 1.',
        'At the last 1, three earlier prefixes (0, 0, 0) are smaller → three valid substrings ending here.',
      ],
      output: 'count of valid substrings',
    },
    pitfalls: [
      'Initialize the BIT with prefix sum 0 before the loop.',
      'Query prefixSum − 1 for strictly more 1s than 0s, not prefixSum.',
      'BIT size must cover range [−n, n] after offsetting.',
    ],
  },

  'substrings-with-k-distinct': {
    intuition: 'Count substrings with exactly k distinct characters. atMost(k) - atMost(k-1).',
    algorithm: [
      'atMost(k): sliding window counting subarrays with at most k distinct chars. Exactly k = atMost(k) - atMost(k-1).',
    ],
    pitfalls: ['Same as LC 992. Two sliding window calls. O(n) total.'],
  },

  'substrings-with-same-first-and-last-characters': {
    intuition: 'Count substrings where first and last character are equal. Frequency of each character.',
    algorithm: [
      'For each character c with frequency f: contributes f*(f+1)/2 substrings (choose 2 positions + all single-char substrings).',
    ],
    pitfalls: ['Count frequency of each character. Single character counts as valid (same first and last). Formula: f*(f+1)/2.'],
  },

  'sum-of-all-substrings-of-a-number': {
    intuition: 'Sum of all substrings of a number string. Each digit d at position i (0-indexed from right) contributes d * i * (n-i) to total.',
    algorithm: [
      'For digit at position i (1-indexed): it appears in (n-i)*i substrings... compute contribution mathematically.',
    ],
    pitfalls: ['Each digit d[i] contributes d[i] * (i+1) * (n-i) * 10^0_weighted. Use contribution formula to avoid O(n^2).'],
  },

  'sum-of-mode': {
    intuition: 'Sum of modes (most frequent elements) in all subarrays or given groups.',
    algorithm: [
      'For each subarray: compute mode and add to total. Or if specific grouping: use frequency maps.',
    ],
    pitfalls: ['For all subarrays: O(n^2) with sliding frequency map. Mode = element with maximum frequency.'],
  },

  'sum-of-nodes-in-bst-range': {
    intuition: 'Sum of all BST node values in range [low, high]. Range sum query on BST.',
    algorithm: [
      'DFS: if node.val < low: go right. If node.val > high: go left. Else: sum += node.val + both subtrees.',
    ],
    pitfalls: ['Same as LC 938. Use BST property to prune. O(n) worst, O(log n + k) average where k = nodes in range.'],
  },

  'sum-of-nodes-on-the-longest-path': {
    intuition: 'Find the sum of nodes on the longest root-to-leaf path. DFS tracking depth and sum.',
    algorithm: [
      'DFS with (depth, sum). At leaf: if depth > maxDepth: update maxDepth and maxSum. If depth == maxDepth: maxSum = max(maxSum, sum).',
    ],
    pitfalls: ['Maximize path length first; among equal-length paths, maximize sum. Single DFS pass.'],
  },

  'sum-of-subarray-minimums': {
    intuition: 'Sum of minimums of all subarrays. Monotonic stack to find span for each element as minimum.',
    algorithm: [
      'For each element: find left boundary (previous smaller or equal) and right boundary (next smaller). Contribution = arr[i] * left_count * right_count.',
    ],
    pitfalls: ['Same as LC 907. Use monotonic stack for O(n). Handle equal elements carefully to avoid double counting.'],
  },

  'sum-of-subarray-ranges': {
    intuition:
      'The range of a subarray is its maximum minus its minimum. Checking every subarray is quadratic, so group them by the index where they end. For a fixed end, suppose we know the sum of the maximums and the sum of the minimums over all starting positions. The difference between those two sums is the total range of every subarray ending there, and adding it up across all ends gives the answer. The useful part is that both sums are cheap to update. When a new value arrives, it becomes the minimum for every starting position whose old minimum was at least as large. Those positions form one continuous block just before the new index. A stack of indices with increasing values stores exactly these blocks, so each popped index gives back its share of the sum and the new value takes over its starting positions. A second stack with decreasing values does the same for the maximums. Every index enters and leaves each stack at most once, so the whole job takes one linear pass.',
    algorithm: [
      'Create two index stacks, one for minimums and one for maximums, and set minSum, maxSum and the result to 0.',
      'For each index i, pop from the minimum stack while the value on top is at least arr[i].',
      'For each popped index j, let prev be the index now on top, or -1 if the stack is empty. Subtract arr[j] times (j minus prev) from minSum.',
      'Add arr[i] times (i minus the index now on top, or -1 if empty) to minSum, then push i.',
      'Repeat the same steps on the maximum stack with maxSum, popping while the value on top is at most arr[i].',
      'Add maxSum minus minSum to the result.',
      'Return the result after the last index.',
    ],
    example: {
      input: 'arr = [-32, 0, -2, 72]',
      steps: [
        'End at index 0: maxSum = -32 and minSum = -32, so this end adds 0.',
        'End at index 1: the maximums are 0 and 0, the minimums are -32 and 0. This end adds 0 minus (-32), which is 32.',
        'End at index 2: maxSum = -2 and minSum = -36, so this end adds 34.',
        'End at index 3: 72 is the maximum for all four starts, so maxSum = 288. minSum = 36, so this end adds 252.',
        'The total is 0 + 32 + 34 + 252 = 318.',
      ],
      output: '318',
    },
    pitfalls: [
      'Read prev after popping j, not before. The block owned by j begins right after the index below it on the stack.',
      'Use -1 as the previous index when a stack is empty, so the block reaches back to index 0.',
      'minSum and maxSum carry over from one end to the next. Resetting them loses the starting positions that the new value did not take over.',
      'Keep both sums and the result in a long, and cast before multiplying. A value near one billion times a block length overflows a 32 bit integer.',
      'Equal values are safe here. The later index takes over the block of the earlier one, so no starting position is counted twice.',
    ],
  },

  'sum-of-subarrays': {
    intuition: 'Sum of sums of all subarrays. Each element arr[i] appears in (i+1)*(n-i) subarrays.',
    algorithm: [
      'For each arr[i]: contribution = arr[i] * (i+1) * (n-i). Sum all contributions.',
    ],
    pitfalls: ['O(n) formula. No need to enumerate all O(n^2) subarrays. Multiply by how many times element appears.'],
  },

  'sum-tree': {
    intuition: 'Check if binary tree is a Sum Tree (each node = sum of all nodes in left and right subtrees).',
    algorithm: [
      'For each node: compute subtree sum. If node.val == leftSum + rightSum: continue. Else false.',
    ],
    pitfalls: ['Post-order DFS. Return subtree sum. At each node: check val == left_sum + right_sum.'],
  },

  'sumstring': {
    intuition: 'Check if string can be split into sequence where each number is sum of previous two (like Fibonacci).',
    algorithm: [
      'Try all first two number splits. Verify the rest of string follows sum rule. Return true if any valid split found.',
    ],
    pitfalls: ['O(n^3) with big integer addition. Backtracking on first two choices, then validate remainder greedily.'],
  },

  'summed-matrix': {
    intuition: 'Find value at (i,j) in infinite matrix where matrix[i][j] = i+j. Count frequency of target value.',
    algorithm: [
      'Value k appears at positions where i+j=k, for i,j in [1,n]. Count valid (i,j) pairs.',
    ],
    pitfalls: ['For value k in n*n matrix: i+j=k, 1<=i,j<=n. Count pairs: max(0, min(k-1,n) - max(1,k-n) + 1).'],
  },

  'swap-and-maximize': {
    intuition: 'Maximize sum of arr[i]*arr[i+1] for adjacent pairs by rearranging array.',
    algorithm: [
      'Sort array. Place in alternating pattern: large values at even positions, small at odd (or similar interleaving).',
    ],
    pitfalls: ['Sort and place: to maximize sum of adjacent products, interleave largest and second-largest alternately.'],
  },

  'swap-diagonals': {
    intuition: 'Swap the two main diagonals of a square matrix.',
    algorithm: [
      'For i in 0..n-1: swap mat[i][i] and mat[i][n-1-i].',
    ],
    pitfalls: ['Simple O(n) loop swapping primary and secondary diagonal elements.'],
  },

  'swap-kth-nodes-from-ends': {
    intuition: 'Swap values of kth node from beginning and kth node from end in linked list.',
    algorithm: [
      'Find kth from start (advance k steps). Find kth from end (two pointers). Swap their values.',
    ],
    pitfalls: ['Same as LC 1721. Two-pointer for kth from end. Just swap values, not node pointers.'],
  },

  'the-knights-tour-problem': {
    intuition: 'Find a knight tour visiting every cell exactly once on a chessboard. Backtracking with Warnsdorff heuristic.',
    algorithm: [
      'Backtrack: from each cell try all 8 knight moves. With Warnsdorff: prefer moves with fewer onward moves (accessibility).',
    ],
    pitfalls: ['Pure backtracking is O(8^(n^2)). Warnsdorff heuristic finds tour in O(n^2) in practice.'],
  },

  'the-palindrome-pattern': {
    intuition: 'Find row or column in matrix where mirroring makes entire matrix palindromic. Check each row/column.',
    algorithm: [
      'For each row: check if all columns are palindromic with this row as mirror axis. Similarly for columns.',
    ],
    pitfalls: ['O(n^3) brute force. For each axis candidate: verify palindrome property across all rows and columns.'],
  },

  'total-count': {
    intuition: 'Count elements <= p and elements that need to be replaced to keep array sorted with bounded differences.',
    algorithm: [
      'Sort and binary search for elements <= p. Count is upper_bound(p) index.',
    ],
    pitfalls: ['Depends on exact problem variant. Common: count of elements <= threshold using binary search on sorted array.'],
  },

  'trail-of-ones': {
    intuition: 'Count binary strings of length n with no two consecutive zeros. DP.',
    algorithm: [
      'dp[i][last]: strings of length i ending with digit last. dp[i][1] = dp[i-1][0] + dp[i-1][1]. dp[i][0] = dp[i-1][1].',
    ],
    pitfalls: ['No two consecutive zeros means after a 0 must come a 1. DP with last-digit state. O(n).'],
  },

  'triplet-family': {
    intuition: 'Find if three elements a, b, c exist such that a+b=c (or similar constraint). Sort + two sum.',
    algorithm: [
      'Sort. For each c (largest element): use two-pointer search for pair (a,b) with a+b=c in the prefix.',
    ],
    pitfalls: ['For each element as potential sum: two-pointer in remaining elements. O(n^2) total.'],
  },

  'two-smallests-in-every-subarray': {
    intuition: 'For every contiguous subarray of length >= 2, find the sum of the two smallest elements; return minimum such sum.',
    algorithm: [
      'Minimum sum of two smallest = minimum sum of two adjacent elements in sorted adjacent pairs.',
    ],
    pitfalls: ['Key insight: minimum of (first_min + second_min) over all subarrays equals minimum over adjacent pairs.'],
  },

  'two-swaps': {
    intuition: 'Check if array can be sorted with at most two swaps. Identify out-of-place elements and verify.',
    algorithm: [
      'Compare array with sorted version. Collect mismatched positions. If 0: done. If 2: verify swap fixes it. If 4: verify two swaps fix it. Else: impossible.',
    ],
    pitfalls: ['Count mismatches with sorted array. 0 mismatches: already sorted. 2: one swap. 4: try two swaps. Else: false.'],
  },

  'tywins-war-strategy': {
    intuition: 'Strategically win war by pairing soldiers optimally. Greedy matching.',
    algorithm: [
      'Sort both armies. Greedy: use weakest soldier that can beat opponent. Track wins.',
    ],
    pitfalls: ['Similar to task assignment problem. Sort and match greedily to maximize wins.'],
  },

  'union-of-arrays-with-duplicates': {
    intuition: 'Find union of two arrays (all unique elements from both). HashSet approach.',
    algorithm: [
      'Add all elements from both arrays to a set. Size of set is the union count.',
    ],
    pitfalls: ['O(m+n). Return count of distinct elements across both arrays. Output sorted union.'],
  },

  'union-of-two-sorted-arrays-with-distinct-elements': {
    intuition: 'Merge two sorted arrays keeping only distinct elements. Two-pointer merge.',
    algorithm: [
      'Two pointers. Pick smaller element. Skip duplicates. O(m+n).',
    ],
    pitfalls: ['Merge step of merge sort, but skip duplicates. Check both arrays and result for duplicates.'],
  },

  'unique-knumber-sum': {
    intuition: 'Find sum of unique k-length subarrays or sum of elements appearing exactly once.',
    algorithm: [
      'Count frequency of each element. Sum elements with frequency == 1.',
    ],
    pitfalls: ['Frequency map. O(n). Sum only elements that appear exactly once in the array/substring.'],
  },

  'unique-number-i': {
    intuition: 'Find element appearing odd number of times in array where all others appear even times. XOR.',
    algorithm: [
      'XOR all elements. Elements appearing even times cancel. Result is the unique element.',
    ],
    pitfalls: ['Same as LC 136. XOR of n^n = 0. Single XOR pass O(n) O(1).'],
  },

  'unique-number-ii': {
    intuition: 'Find two elements appearing odd times, all others appear even times. XOR + bit grouping.',
    algorithm: [
      'XOR all to get xor of two targets. Find a set bit. Divide into two groups by this bit. XOR each group.',
    ],
    pitfalls: ['Same as LC 260. Set bit in XOR distinguishes the two unique numbers. O(n) O(1).'],
  },

  'unique-number-iii': {
    intuition: 'Find element appearing once when all others appear three times. Bit counting modulo 3.',
    algorithm: [
      'For each bit position: count how many numbers have this bit set. If count % 3 != 0: unique number has this bit.',
    ],
    pitfalls: ['Same as LC 137. 32-bit scan, each bit modulo 3. O(32n) = O(n).'],
  },

  'urlify-a-given-string': {
    intuition: 'Replace spaces in string with "%20". Process from end to avoid extra shifting.',
    algorithm: [
      'Count spaces. Expand array. Two pointers from end: copy non-space chars, insert "%20" for spaces.',
    ],
    pitfalls: ['Classic CTCI problem. Expand in-place from end to avoid O(n^2) shifting. O(n).'],
  },

  'vertical-tree-traversal': {
    intuition: 'Print binary tree nodes column by column, top to bottom within each column.',
    algorithm: [
      'BFS/DFS with (node, col, row) tracking. Group by column. Within column sort by row, then value.',
    ],
    pitfalls: ['Same as LC 987. Use TreeMap of column -> sorted list. Sort by (row, value) within each column.'],
  },

  'vertical-width-of-a-binary-tree': {
    intuition: 'Find number of distinct column indices in vertical traversal of binary tree.',
    algorithm: [
      'DFS tracking column: left child = col-1, right child = col+1. Track min and max col. Width = max-min+1.',
    ],
    pitfalls: ['O(n) DFS. Track min and max horizontal distance from root. Width = max_col - min_col + 1.'],
  },

  'walls-coloring-ii': {
    intuition: 'Color n walls with k colors minimizing cost where adjacent walls must differ. DP.',
    algorithm: [
      'dp[i][c] = min cost to color walls 1..i with wall i colored c. Transition: min over all c != prev_c.',
    ],
    pitfalls: ['O(nk^2) naive. Optimize to O(nk) by tracking min and second-min of previous row.'],
  },

  'xor-linked-list': {
    intuition: 'Implement doubly linked list using XOR of prev and next pointers to save space.',
    algorithm: [
      'Each node stores XOR(prev, next). To traverse: next = XOR(prev, node.xorVal). Track previous pointer while traversing.',
    ],
    pitfalls: ['XOR trick: address(prev) XOR address(next) stored. Given prev, compute next = stored XOR prev. O(n) traversal.'],
  },

  'xor-pairs-less-than-k': {
    intuition: 'Count pairs (i,j) where i<j and arr[i] XOR arr[j] < k. Trie-based counting.',
    algorithm: [
      'Build trie of binary representations. For each element: count previous elements with XOR < k using trie traversal.',
    ],
    pitfalls: ['Bit by bit trie traversal. At each bit: if k-bit is 1, count subtree with same bit (guaranteed < k), then go to opposite side.'],
  },

  'two-water-jug-problem': {
    intuition: 'Measure exactly d liters using two jugs of capacity m and n. Solvable iff d <= max(m,n) and d is divisible by gcd(m,n). Simulate both strategies (fill larger first or smaller first) and return minimum steps.',
    algorithm: [
      'Check: if d > max(m,n) or d % gcd(m,n) != 0: return -1.',
      'Simulate helper(full, half, d): start with full jug full, empty jug 0. Pour from full to half, empty half when full, refill full when empty. Count steps until either jug equals d.',
      'Return min(helper(m,n,d), helper(n,m,d)) to try both starting configurations.',
    ],
    pitfalls: ['GCD divisibility is necessary and sufficient for solvability. Always try both orientations (which jug to fill first) and take minimum.'],
  },

  // --- Two Equal Sum Subarrays -----------------------------------------------
  'two-equal-sum-subarrays': {
    intuition:
      'We are looking for a cut index after which the sum on the left equals the sum on the right. Instead of computing both halves independently for each candidate cut, maintain two running accumulators: a prefix sum (growing left-to-right) and a suffix sum (shrinking left-to-right). Start with prefix=0 and suffix=total. After including each element in the prefix and excluding it from the suffix, check for equality. If the total sum is odd, no equal-half split can exist, but the loop handles this gracefully � prefix and suffix will never both be whole-number halves.',
    algorithm: [
      'Compute `suff` = sum of all elements in `arr`.',
      'Initialise `pre = 0`.',
      'For each element `x` in `arr`: `pre += x`, `suff -= x`.',
      'If `pre == suff`, return `true`.',
      'After the loop, return `false`.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 3]',
      steps: [
        'Total sum = 9. suff = 9, pre = 0.',
        'x=1: pre=1, suff=8. 1 ? 8.',
        'x=2: pre=3, suff=6. 3 ? 6.',
        'x=3: pre=6, suff=3. 6 ? 3.',
        'x=3: pre=9, suff=0. 9 ? 0.',
        'No equal split found ? return false.',
      ],
      output: 'false',
    },
    pitfalls: [
      'The split point is exclusive of the dividing element � prefix includes up to and including index i, suffix covers i+1 onward.',
      'An odd total sum makes an equal split mathematically impossible; the check `pre == suff` will simply never be true.',
      'This problem does not require the two parts to be contiguous halves of exactly N/2 elements � just that the sums match at some cut point.',
    ],
  },

  // --- Mean of range in array ------------------------------------------------
  'mean-of-range-in-array': {
    intuition:
      'Answering thousands of range-sum queries naively by re-summing the subarray each time would cost O(N) per query. Instead, precompute a prefix sum array in a single O(N) pass so that any range sum [l, r] is retrieved in O(1) as `prefixSum[r] - prefixSum[l-1]`. The mean is then the floor integer division of that sum by the number of elements `(r - l + 1)`.',
    algorithm: [
      'Build prefix sum: `sum[0] = arr[0]`. For i from 1 to N-1: `sum[i] = sum[i-1] + arr[i]`.',
      'For each query [l, r]: compute `total = sum[r] - (l > 0 ? sum[l-1] : 0)`.',
      'Compute `count = r - l + 1`.',
      'Append `total / count` (integer division) to the result list.',
      'Return the result list after processing all queries.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 4, 5], queries = [[0, 2], [1, 3], [0, 4]]',
      steps: [
        'Build prefix sum: [1, 3, 6, 10, 15].',
        'Query [0,2]: total = sum[2] = 6, count = 3 ? mean = 6/3 = 2.',
        'Query [1,3]: total = sum[3] - sum[0] = 10 - 1 = 9, count = 3 ? mean = 9/3 = 3.',
        'Query [0,4]: total = sum[4] = 15, count = 5 ? mean = 15/5 = 3.',
      ],
      output: '[2, 3, 3]',
    },
    pitfalls: [
      'When l = 0, there is no `sum[l-1]` to subtract � guard this with a conditional (use 0 instead).',
      'Java integer division already floors the result, so no explicit floor call is needed.',
      'Do not use long arithmetic unless the array values and length guarantee overflow � for typical GFG constraints int is sufficient.',
    ],
  },

  // --- Buildings with Sunlight -----------------------------------------------
  'buildings-with-sunlight': {
    intuition:
      'A building is visible from the east (left side) if and only if it is at least as tall as every building to its left. Tracking a running maximum \'ptr\' lets us decide visibility in O(1) per building: if arr[i] >= ptr the building is visible and becomes the new tallest seen so far.',
    algorithm: [
      'Initialise ptr = arr[0] and count = 0.',
      'Walk left-to-right from index 0 to n-1.',
      'If arr[i] >= ptr: the building receives sunlight � increment count and update ptr = arr[i].',
      'Return count.',
    ],
    example: {
      input: 'arr = [7, 4, 8, 2, 9]',
      steps: [
        'i=0: arr[0]=7 >= ptr=7 ? visible, count=1, ptr=7.',
        'i=1: arr[1]=4 < ptr=7 ? blocked.',
        'i=2: arr[2]=8 >= ptr=7 ? visible, count=2, ptr=8.',
        'i=3: arr[3]=2 < ptr=8 ? blocked.',
        'i=4: arr[4]=9 >= ptr=8 ? visible, count=3, ptr=9.',
      ],
      output: '3',
    },
    pitfalls: [
      'Use >= (not >) because the code treats an equal-height building as visible; confirm against the specific problem statement.',
      'Start the loop from index 0 (not 1) since the first building always sees the sun and initialises ptr.',
    ],
  },

  // --- Opposite Sign Pair Reduction ------------------------------------------
  'opposite-sign-pair-reduction': {
    intuition:
      'Use a stack to represent the already-reduced prefix. When a new value arrives, only the stack top can interact with it first if signs are opposite. Resolve that conflict by absolute values, and keep going until either the incoming value is destroyed or no more opposite-sign top exists.',
    algorithm: [
      'Initialize an empty stack.',
      'For each value x in the array, repeatedly compare with stack top while signs are opposite.',
      'If |x| > |top|, pop top and continue (x may collide again).',
      'If |x| < |top|, x is destroyed (stop processing current x).',
      'If |x| == |top|, pop top and destroy x (both removed).',
      'If x survives all collisions, push x into stack.',
      'At the end, stack content (bottom to top) is the reduced array.',
    ],
    example: {
      input: 'arr = [5, 10, -5, -20, 7]',
      steps: [
        'Push 5, push 10. Stack: [5, 10].',
        'x = -5 collides with 10. |10| > |5|, so -5 is removed. Stack unchanged.',
        'x = -20 collides with 10, then 5. Since |-20| is larger, both get popped. Push -20. Stack: [-20].',
        'x = 7 collides with -20. |-20| > |7|, so 7 is removed.',
        'Final stack is [-20].',
      ],
      output: '[-20]',
    },
    pitfalls: [
      'Do not compare non-adjacent elements directly; collision order is strictly with current stack top.',
      'Continue the while-loop after popping weaker top values; one element can trigger multiple removals.',
      'Handle equal magnitudes correctly: both elements must be removed.',
    ],
  },

  // --- Common in 3 Sorted Arrays ---------------------------------------------
  'common-in-3-sorted-arrays': {
    intuition:
      'Because all three arrays are sorted, we can move three pointers in one pass instead of checking every pair/triple. At each step, if values are not equal, only pointers at smaller values need to move (they can never catch up unless advanced). This gives linear-time intersection across all three arrays.',
    algorithm: [
      'Initialize i, j, k = 0 for arrays a, b, c.',
      'While all pointers are in range, compare a[i], b[j], c[k].',
      'If all equal, append value to answer only if it is different from the last added value (dedupe), then increment all three pointers.',
      'Otherwise compute mx = max(a[i], b[j], c[k]).',
      'Advance i while a[i] < mx, advance j while b[j] < mx, advance k while c[k] < mx.',
      'Continue until one pointer reaches the end.',
    ],
    example: {
      input: 'a=[1,5,5], b=[3,4,5,5,10], c=[5,5,10,20]',
      steps: [
        'Start: (1,3,5), mx=5. Move i to first 5 and j to first 5.',
        'Now (5,5,5) equal -> add 5, move all pointers.',
        'Again (5,5,5) equal but duplicate output; skip adding due to dedupe check.',
        'Pointers progress until one array ends. Final answer contains only unique commons.',
      ],
      output: '[5]',
    },
    pitfalls: [
      'Do not add duplicates repeatedly; check last inserted value before appending.',
      'Move only pointers with values below current maximum when values differ.',
      'This method requires sorted input arrays; it is invalid for unsorted arrays.',
    ],
  },

  // --- Smallest window containing 0, 1 and 2 --------------------------------
  'smallest-window-containing-0-1-and-2': {
    intuition:
      'We need the shortest substring that contains all three required characters. This is a classic minimum-window pattern: expand right pointer to satisfy the condition, then shrink left pointer as much as possible while still valid. Because each pointer only moves forward, total work is linear.',
    algorithm: [
      'Initialize two pointers i=0 and j=0, plus counters for 0/1/2.',
      'Move j forward; update the counter for s[j].',
      'Whenever all three counters are at least 1, update answer with current window length.',
      'Then move i forward to shrink window, decrementing counter for s[i], until condition breaks.',
      'Continue until j reaches end. If answer was never updated, return -1; otherwise return minimum length.',
    ],
    example: {
      input: 's = "10212"',
      steps: [
        'j=0..2 gives window "102" with counts (1,1,1), answer=3.',
        'Try shrinking from left: removing 1 breaks condition, so stop shrinking.',
        'Continue expanding; windows "021" and "212" also checked.',
        'Minimum valid window length remains 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Do not stop after first valid window; keep shrinking to get the minimum.',
      'Remember to decrement counts while moving left pointer.',
      'Return -1 when any required character never appears in the string.',
    ],
  },

  // --- Longest Repeating Character Replacement --------------------------------
  'longest-repeating-character-replacement': {
    intuition:
      'At any point in the sliding window, if the window size minus the count of the most-frequent character exceeds k, we cannot make that window valid with at most k replacements. So we track the highest frequency seen so far and use it to decide when the window is too large to shrink. The key insight is that we never shrink maxCount downward � we only need the window to grow.',
    algorithm: [
      'Initialize left = 0, maxCount = 0, maxLength = 0, and a freq[26] array.',
      'Expand right pointer one step at a time; increment freq[s[right] - A] and update maxCount.',
      'While (right - left + 1) - maxCount > k, the window needs more than k replacements: shrink by decrementing freq[s[left] - A] and incrementing left.',
      'Update maxLength = max(maxLength, right - left + 1).',
      'Return maxLength after the full traversal.',
    ],
    example: {
      input: 's = "AABABBA", k = 1',
      steps: [
        'Expand to "AABAB" (size=5, maxCount=3 As): replacements needed = 5-3 = 2 > k. Shrink.',
        'After shrink: "ABAB" (size=4, maxCount=2): 4-2=2 > 1. Shrink again.',
        '"BAB" (size=3, maxCount=2 Bs): 3-2=1 <= k. Valid. maxLength=3.',
        'Continue... "ABBA" (size=4, maxCount=2 Bs): valid. maxLength=4.',
        'Final answer is 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'maxCount is never decremented even as the window shrinks � this is intentional and correct. We only care about windows at least as large as past valid ones.',
      'The condition checks (windowSize - maxCount) > k, not >= k.',
      'Input characters are uppercase A-Z; use s.charAt(i) - \u0027A\u0027 as the index.',
    ],
  },

  // --- Min Swaps to Group 1s -------------------------------------------------
  'min-swaps-to-group-1s': {
    intuition:
      'If total number of ones is `ones`, then after grouping all ones together they must occupy some contiguous window of length `ones`. Inside that window, every zero must be swapped with a one from outside. So we just need the window of length `ones` that already contains the maximum number of ones.',
    algorithm: [
      'Count total ones in array.',
      'If ones == 0 return -1 (cannot group absent ones). If ones == n return 0.',
      'Compute ones count in first window of size `ones`.',
      'Slide the window by one position each step, updating count in O(1).',
      'Track maximum ones seen in any such window as `maxOnes`.',
      'Return `ones - maxOnes`.',
    ],
    example: {
      input: 'arr = [1,0,1,0,1]',
      steps: [
        'ones = 3, so check windows of length 3.',
        'Window [1,0,1] has 2 ones.',
        'Window [0,1,0] has 1 one.',
        'Window [1,0,1] has 2 ones; maxOnes = 2.',
        'Minimum swaps = 3 - 2 = 1.',
      ],
      output: '1',
    },
    pitfalls: [
      'Do not attempt adjacent-swap counting; this problem asks minimum swaps in general, not necessarily adjacent swaps.',
      'Window size is exactly total ones, not a variable length.',
      'Handle edge cases `ones = 0` and `ones = n` explicitly.',
    ],
  },

  // --- Check if an Array is Max Heap -----------------------------------------
  'check-if-an-array-is-max-heap': {
    intuition:
      'In a max heap stored as a 0-indexed array, every node at index i has its parent at (i-1)/2. The heap property requires every child to be = its parent. Scanning children (not parents) is cleaner because every non-root node has exactly one parent � no edge case for nodes with only one child.',
    algorithm: [
      'Loop i from n-1 down to 1 (all non-root indices).',
      'For each i, compute parent = (i-1)/2.',
      'If arr[i] > arr[parent], return false immediately.',
      'If the loop completes without violation, return true.',
    ],
    example: {
      input: 'arr = [90, 15, 10, 7, 12, 2]',
      steps: [
        'i=5: arr[5]=2 <= arr[2]=10 ?',
        'i=4: arr[4]=12 <= arr[1]=15 ?',
        'i=3: arr[3]=7 <= arr[1]=15 ?',
        'i=2: arr[2]=10 <= arr[0]=90 ?',
        'i=1: arr[1]=15 <= arr[0]=90 ?',
      ],
      output: 'true',
    },
    pitfalls: [
      'Do not start loop at i=0 � the root has no parent and (0-1)/2 gives an incorrect index.',
      'Use (i-1)/2 for 0-based indexing; do not use i/2.',
    ],
  },

  // --- Kth Largest in a Stream -----------------------------------------------
  'kth-largest-in-a-stream': {
    intuition:
      'After processing each element we need the k-th largest seen so far. A min-heap of exactly k elements does this in O(log k) per step: the heap always holds the k largest elements, and its minimum (the top) is exactly the k-th largest. Before k elements have been seen, no k-th largest exists, so output -1.',
    algorithm: [
      'Create a min-heap (PriorityQueue with natural order).',
      'For each element in arr: add it to the heap.',
      'If heap size exceeds k, evict the minimum (poll).',
      'If heap size equals k, append heap.peek() to result; otherwise append -1.',
      'Return the result list.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 4, 5], k = 2',
      steps: [
        'i=0: heap=[1], size<2 ? output -1.',
        'i=1: heap=[1,2], size=2 ? output peek=1.',
        'i=2: add 3 ? heap=[1,2,3], evict min ? heap=[2,3] ? output 2.',
        'i=3: add 4 ? heap=[2,3,4], evict min ? heap=[3,4] ? output 3.',
        'i=4: add 5 ? heap=[3,4,5], evict min ? heap=[4,5] ? output 4.',
      ],
      output: '[-1, 1, 2, 3, 4]',
    },
    pitfalls: [
      'Java\'s PriorityQueue is a min-heap by default � no comparator needed here.',
      'Check heap size == k (not >= k) before peeking, since after eviction size is always = k.',
      'Output -1 for early indices � do not peek when the heap has fewer than k elements.',
    ],
  },

  // --- Sum of XOR of all pairs -----------------------------------------------
  'sum-of-xor-of-all-pairs': {
    intuition:
      'XOR of two numbers at bit position i equals 1 only when the two numbers differ at that bit. So instead of checking every pair, count for each bit how many numbers have it set (count1) and how many do not (count0). Every one of the count1 � count0 pairs contributes 2^i to the total XOR sum.',
    algorithm: [
      'Initialise total = 0.',
      'For each bit position i from 0 to 31:',
      '  Count count1 = number of elements in arr with bit i set.',
      '  count0 = n - count1.',
      '  total += count1 * count0 * (1L << i).',
      'Return total.',
    ],
    example: {
      input: 'arr = [1, 2, 3]',
      steps: [
        'Bit 0 (value 1): set in 1,3 ? count1=2, count0=1 ? contribution = 2�1�1 = 2.',
        'Bit 1 (value 2): set in 2,3 ? count1=2, count0=1 ? contribution = 2�1�2 = 4.',
        'All higher bits: count1=0 ? contribution = 0.',
        'Total = 2 + 4 = 6.',
        'Verify: XOR(1,2)=3, XOR(1,3)=2, XOR(2,3)=1 ? sum = 6. ?',
      ],
      output: '6',
    },
    pitfalls: [
      'Use 1L << i (long shift) to avoid int overflow for bit positions = 31.',
      'Multiply count1 * count0 as long before multiplying by the bit value to prevent overflow.',
      'Each unordered pair is counted exactly once because count1 � count0 counts one element from each group per pair.',
    ],
  },

  // --- Size of Binary Tree ---------------------------------------------------
  'size-of-binary-tree': {
    intuition:
      'Tree size means counting how many nodes exist. For every non-null node, count 1 for itself, then recursively count nodes in its left and right subtrees. The recursive decomposition naturally mirrors the tree structure and visits each node exactly once.',
    algorithm: [
      'If root is null, return 0.',
      'Recursively compute leftSize = getSize(root.left).',
      'Recursively compute rightSize = getSize(root.right).',
      'Return leftSize + rightSize + 1 for the current node.',
    ],
    example: {
      input: 'root = [1, 2, 3, 4, 5]',
      steps: [
        'Node 4: left and right are null, so size = 0 + 0 + 1 = 1.',
        'Node 5: similarly, size = 1.',
        'Node 2: size = size(4) + size(5) + 1 = 1 + 1 + 1 = 3.',
        'Node 3: leaf, size = 1.',
        'Node 1: size = size(2) + size(3) + 1 = 3 + 1 + 1 = 5.',
      ],
      output: '5',
    },
    pitfalls: [
      'Do not forget the +1 for the current node; otherwise you only count descendants.',
      'Base case must return 0 for null, not 1.',
      'Deep skewed trees can cause recursion depth issues in constrained environments.',
    ],
  },

  'check-if-subtree': {
    intuition:
      'Two binary trees are identical if and only if their inorder traversals � with explicit null markers � match. So checking whether T2 is a subtree of T1 reduces to checking whether T2\'s inorder serialization appears as a contiguous subsequence inside T1\'s. That subsequence search is solved in linear time with KMP, turning an O(m�n) brute-force comparison into O(m+n).',
    algorithm: [
      'Run inorder(root1, list1): for each null child insert 0 as a sentinel.',
      'Run inorder(root2, list2): same null-marker convention.',
      'Build the KMP LPS (Longest Proper Prefix-Suffix) array for list2.',
      'KMP-scan list1 with list2 as the pattern; if index j reaches list2.size(), a full match was found.',
      'Return true on match, false if the scan exhausts list1.',
    ],
    example: {
      input: 'root1 = [1, 2, 3], root2 = [2]',
      steps: [
        'Inorder(root1): [0, 2, 0, 1, 0, 3, 0] (0 = null marker).',
        'Inorder(root2): [0, 2, 0].',
        'LPS for [0, 2, 0] = [0, 0, 1].',
        'KMP scan: list1[0..2] = [0,2,0] matches list2 fully at j=3.',
        'Match found � root2 is a subtree of root1.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Omitting null markers makes structurally different trees look identical � e.g., a left-only child and a right-only child with the same value produce the same inorder list without markers.',
      'Using 0 as a null sentinel collides with node values that are actually 0; a safer sentinel is a value outside the problem\'s allowed node-value range.',
      'An empty T2 (root2 == null) is always a subtree; the inorder list for null is just [0], and [0] appears in every non-empty tree\'s serialization.',
    ],
  },

  'remove-invalid-parentheses': {
    intuition:
      'We want the minimum number of removals, so we explore strings in order of increasing removals � exactly what BFS does. Level 0 is the original string (zero removals); level 1 removes one character; and so on. The first level that produces any valid string is the answer, because going deeper would require more removals.',
    algorithm: [
      'Initialise a queue with the original string s and a visited HashSet containing s.',
      'Poll a string cur from the queue.',
      'If cur passes the validity check (balanced parentheses), add it to the result and set found=true.',
      'If found is true, skip generating children � we only want results at this minimum level.',
      'Otherwise, try removing each character that is \"(\" or \")\" and enqueue unseen results.',
      'Repeat until the queue is empty; return all collected valid strings.',
    ],
    example: {
      input: 's = "()())()"',
      steps: [
        'Level 0: "()())()" � not valid (unmatched closing paren).',
        'Level 1: try removing each \"(\" or \")\" ? generates candidates like "(())()" and "()()()".',
        '"(())()" � valid. "()()()" � valid. Set found=true.',
        'Continue draining this BFS level but generate no new children.',
        'Return ["(())()", "()()()"].',
      ],
      output: '["(())()", "()()()"]',
    },
    pitfalls: [
      'Without the visited HashSet, the same string can be generated exponentially many times from different removal sequences.',
      'Non-parenthesis characters must be skipped during removal � removing letters changes meaning, not balance.',
      'Setting found=true stops new children being enqueued but does not stop the current level from being fully drained, ensuring all minimum-removal results are collected.',
    ],
  },

  'count-spanning-trees-in-a-graph': {
    intuition:
      'Kirchhoff\'s Matrix-Tree theorem states that the number of spanning trees of a graph equals the absolute value of any cofactor (e.g., the determinant of the (n-1)�(n-1) submatrix) of its Laplacian matrix. The Laplacian captures both the vertex degrees and edge weights, so computing its determinant via Gaussian elimination yields the count in O(n�).',
    algorithm: [
      'Build the Laplacian matrix L: L[u][u] = degree of u; L[u][v] = -count of edges between u and v.',
      'Extract the (n-1)�(n-1) submatrix by removing the last row and column.',
      'Compute the determinant via Gaussian elimination:',
      '  a) For each pivot column i, find the row with the largest absolute value in column i (partial pivoting).',
      '  b) Swap rows if necessary, tracking sign changes (multiply det by -1).',
      '  c) Eliminate all entries below the pivot via row operations.',
      'Multiply the diagonal entries to get the determinant.',
      'Round to the nearest integer and return.',
    ],
    example: {
      input: 'n = 3, edges = [[0,1],[0,2],[1,2]]',
      steps: [
        'Degrees: 0?2, 1?2, 2?2.',
        'Laplacian: [[2,-1,-1],[-1,2,-1],[-1,-1,2]].',
        'Submatrix (remove last row/col): [[2,-1],[-1,2]].',
        'Determinant: 2*2 - (-1)*(-1) = 4 - 1 = 3.',
        'A triangle has exactly 3 spanning trees: each subset of 2 edges.',
      ],
      output: '3',
    },
    pitfalls: [
      'The Laplacian matrix must be constructed correctly: degree on diagonal, negative adjacency off-diagonal.',
      'Determinant computation uses floating-point arithmetic; comparison against zero must use an epsilon (1e-9) to handle rounding errors.',
      'Removing the last row and column is arbitrary (any (n-1)�(n-1) cofactor works), but the code must be consistent.',
    ],
  },

  'max-profit-from-two-machines': {
    intuition:
      'Tasks should be allocated to whichever machine yields more profit for that task. The greedy insight is to process tasks in order of their profit difference |a[i] - b[i]| (largest first), so the most impactful assignments are made while both machines still have capacity. Once a machine is full, all remaining tasks go to the other.',
    algorithm: [
      'Create Task objects storing a[i], b[i], and diff = |a[i] - b[i]|.',
      'Sort tasks by diff descending (highest spread first).',
      'For each task in order:',
      '  Assign to machine A if (a[i] >= b[i] and A has capacity) or machine B is full.',
      '  Otherwise assign to machine B.',
      'Accumulate profit and increment the respective machine counter.',
      'Return total profit.',
    ],
    example: {
      input: 'x = 2, y = 2, a = [3, 1, 4, 2], b = [2, 5, 3, 6]',
      steps: [
        'Diffs: |3-2|=1, |1-5|=4, |4-3|=1, |2-6|=4.',
        'Sorted by diff desc: task(1,5,4), task(2,6,4), task(3,2,1), task(4,3,1).',
        'Task(1,5): b>a, B has cap ? assign B, profit+=5. countB=1.',
        'Task(2,6): b>a, B has cap ? assign B, profit+=6. countB=2.',
        'Task(3,2): B full ? assign A, profit+=3. countA=1.',
        'Task(4,3): B full ? assign A, profit+=4. countA=2.',
        'Total profit = 5+6+3+4 = 18.',
      ],
      output: '18',
    },
    pitfalls: [
      'Sorting by diff ensures the greedy choice is globally optimal � without sorting, a locally suboptimal assignment could waste capacity on a high-diff task.',
      'Machine B fills up before A in this formulation; check countB >= y as the overflow condition.',
      'Both machines must be checked for capacity before deciding assignment; do not assume one always fills first.',
    ],
  },

  'palindrome-pairs': {
    intuition:
      'A concatenation s + t is a palindrome when one side can be mirrored by the other, plus a center piece that is itself palindrome. So for each word, try every split into prefix and suffix. If prefix is palindrome, we need a word equal to reverse(suffix); if suffix is palindrome, we need reverse(prefix). Hash-map lookups make these checks fast.',
    algorithm: [
      'Build a hash map from reversed word to its index.',
      'For each word s at index i, iterate split position j from 0 to s.length().',
      'Let s1 = s[0..j-1], s2 = s[j..end].',
      'If prefix s1 is palindrome and map contains s2 at index != i, return true.',
      'If suffix s2 is palindrome and map contains s1 at index != i, return true.',
      'If no split works for any word, return false.',
    ],
    example: {
      input: 'arr = ["abcd", "dcba", "lls", "s", "sssll"]',
      steps: [
        'Store reversed words: "dcba"?0, "abcd"?1, "sll"?2, "s"?3, "llsss"?4.',
        'For word "abcd" (i=0), split j=0 gives s1="" (palindrome), s2="abcd".',
        'Map contains "abcd" at index 1, and 1 != 0, so pair exists.',
        'Hence "abcd" + "dcba" is a palindrome.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Always enforce i != matchedIndex; otherwise a word may incorrectly pair with itself.',
      'Handle empty prefix/suffix splits (j = 0 or j = len); they are valid and often necessary.',
      'When duplicate words are possible, storing only one index can miss combinations; a list of indices is safer in that variant.',
    ],
  },

  'range-lcm-queries': {
    intuition:
      'A segment tree is perfect for range queries and point updates when the operation is associative. LCM is associative, so merging LCM(left) and LCM(right) at parent nodes builds the tree correctly. Neutral element for LCM is 1; returning 1 for out-of-range queries ensures correctness.',
    algorithm: [
      'Build phase: recursively fill tree bottom-up. Leaf nodes = array elements. Internal nodes = LCM of two children.',
      'Query phase: if range is outside [l,r], return 1. If inside [ql,qr], return tree[idx]. Otherwise, split and merge child LCMs.',
      'Update phase: find the leaf position, set its value, then propagate LCM changes up to root.',
    ],
    example: {
      input: 'arr = [4, 6, 8], queries = [[2, 1, 2], [1, 0, 2], [2, 0, 2]]',
      steps: [
        'Build tree: leaves = 4, 6, 8. parent(4,6)=LCM(4,6)=12. parent(12,8)=LCM(12,8)=24.',
        'Query [2, 1, 2]: ask LCM of range [1,2] = LCM(6,8) = 24.',
        'Update [1, 0, 2]: set arr[0]=2. Update tree: leaf=2, parent(2,6)=6, parent(6,8)=24.',
        'Query [2, 0, 2]: ask LCM of range [0,2] with arr=[2,6,8] ? LCM=24.',
      ],
      output: '[24, 24]',
    },
    pitfalls: [
      'Returning 1 for out-of-range queries (neutral element for LCM) is essential; 0 would wrongly zero out all results.',
      'After update, make sure to propagate the change up the tree, not just update the leaf.',
      'Index mapping: segment tree uses 1-based indexing for simplicity; be consistent with 0-based array and 1-based tree indices.',
    ],
  },

  'mother-vertex': {
    intuition:
      'A mother vertex in a directed graph is one from which all other vertices are reachable. A key insight: if a mother vertex exists, it will always be the last vertex to finish in a DFS traversal (due to the structure of the graph). So we find the last-finished vertex, then verify it by checking if all vertices are reachable from it.',
    algorithm: [
      'Build the adjacency list from the edge list.',
      'Run DFS from each unvisited vertex, tracking the last vertex to finish�this is the candidate.',
      'Reset the visited array.',
      'Run DFS from the candidate vertex.',
      'If all vertices are visited, the candidate is the mother vertex; otherwise, return -1.',
    ],
    example: {
      input: 'V = 4, edges = [[0,1],[0,2],[1,3],[2,3]]',
      steps: [
        'Adjacency: 0?[1,2], 1?[3], 2?[3], 3?[].',
        'DFS traversal: visit 0, then 1, then 3 (finished 3), backtrack, visit 2 (finished 2), backtrack (finished 1), backtrack (finished 0).',
        'Last finished vertex: 0.',
        'Verify: DFS from 0 reaches 1, 2, 3. All 4 vertices reachable.',
        'Return 0 (the mother vertex).',
      ],
      output: '0',
    },
    pitfalls: [
      'Do not assume the first vertex with the highest out-degree is the mother; topology matters.',
      'The last-finished vertex in DFS is the candidate only because of the directed acyclic structure; in cyclic graphs, revisit the approach.',
      'After finding the candidate, always verify it; not all graphs have a mother vertex.',
    ],
  },

  'search-for-subarray': {
    intuition:
      'Naive search would compare the pattern at every position in the text, leading to O(n�m) complexity. The KMP algorithm avoids this by precomputing an LPS array that encodes how to skip positions after a mismatch, leveraging self-overlaps in the pattern.',
    algorithm: [
      'Build LPS array for pattern b: LPS[i] = length of longest proper prefix of b[0..i] that is also a suffix.',
      'Use two pointers: i for text a, j for pattern b.',
      'If a[i] == b[j], increment both pointers.',
      'If j == pattern.length, a match is found; record position (i - j) and set j = LPS[j-1] to find overlapping matches.',
      'If mismatch and j > 0, use j = LPS[j-1] to skip; if j == 0, increment i.',
      'Return all match positions.',
    ],
    example: {
      input: 'a = [1, 2, 3, 1, 2], b = [1, 2]',
      steps: [
        'LPS for b: [0, 0] (no proper prefix-suffix overlap).',
        'i=0, j=0: a[0]=1, b[0]=1 ? match, i++, j++.',
        'i=1, j=1: a[1]=2, b[1]=2 ? match, j=2 (pattern complete). Position 0, reset j=LPS[1]=0.',
        'i=2, j=0: a[2]=3, b[0]=1 ? mismatch, i++.',
        'i=3, j=0: a[3]=1, b[0]=1 ? match, i++, j++.',
        'i=4, j=1: a[4]=2, b[1]=2 ? match, j=2. Position 3.',
        'Result: [0, 3].',
      ],
      output: '[0, 3]',
    },
    pitfalls: [
      'The LPS array is built on the pattern, not the text; it captures internal structure only.',
      'After a match, set j = LPS[j-1] to find overlapping occurrences, not j = 0.',
      'Off-by-one errors in position recording: when j == pattern.length, the match ends at i-1, so starting position is i - j.',
    ],
  },

  'make-the-array-beautiful': {
    intuition:
      'Two adjacent numbers with opposite signs can "cancel" each other out, leaving fewer elements. A stack naturally tracks which elements remain after each cancellation, and we process left-to-right to handle cascading cancellations.',
    algorithm: [
      'Create an empty stack.',
      'For each number in the array:',
      '  If stack is empty, push the number.',
      '  If number and stack top have opposite signs (one =0, one <0), pop the stack (cancel).',
      '  Otherwise, push the number onto the stack.',
      'Pop all elements from the stack into a result list (this reverses order).',
      'Reverse the result list to restore original order.',
      'Return the result list.',
    ],
    example: {
      input: 'arr = [6, -3, 9, 7]',
      steps: [
        'Push 6. Stack: [6].',
        'Next -3: opposite sign to 6, pop 6. Stack: [].',
        'Push 9. Stack: [9].',
        'Push 7. Stack: [9, 7].',
        'Pop to result: [7, 9]. Reverse: [9, 7].',
      ],
      output: '[9, 7]',
    },
    pitfalls: [
      'Sign check must use =0 and <0, not > and <, to handle 0 correctly (0 cancels with both positive and negative).',
      'Remember to reverse the result at the end; popping from a stack inverts order.',
      'Check for empty stack before peeking; an empty stack means no cancellation applies.',
    ],
  },

  'maximum-sum-problem': {
    intuition:
      'The idea is: given a number n, you can either use it directly or "reduce" it by dividing into n/2, n/3, and n/4 (integer division). The goal is to maximize the sum. Recursively, you compute the best outcome for each sub-problem and memoize to avoid redundant calculations.',
    algorithm: [
      'Base case: if n == 0, return 0.',
      'Recursive case: return max(n, maxSum(n/2) + maxSum(n/3) + maxSum(n/4)).',
      'If memoization is available, check memo[n] before computing.',
      'Store result in memo[n] after computing.',
    ],
    example: {
      input: 'n = 10',
      steps: [
        'maxSum(10) = max(10, maxSum(5) + maxSum(3) + maxSum(2)).',
        'maxSum(5) = max(5, maxSum(2) + maxSum(1) + maxSum(1)) = max(5, 4) = 5.',
        'maxSum(3) = max(3, maxSum(1) + maxSum(1) + maxSum(0)) = max(3, 2) = 3.',
        'maxSum(2) = max(2, maxSum(1) + maxSum(0) + maxSum(0)) = max(2, 1) = 2.',
        'maxSum(1) = max(1, 0+0+0) = 1.',
        'maxSum(10) = max(10, 5 + 3 + 2) = max(10, 10) = 10.',
      ],
      output: '10',
    },
    pitfalls: [
      'Integer division in recursion: n/2, n/3, n/4 are floor divisions; for n=5, n/4=1 and n/3=1.',
      'Without memoization, the same sub-problems are recomputed exponentially (e.g., maxSum(5) called multiple times).',
      'Base case matters: ensure n=0 returns 0, not negative or undefined.',
    ],
  },

  'minimum-multiplications-to-reach-end': {
    intuition:
      'Each number from 0 to 999 can be treated as a graph node because every multiplication is taken modulo 1000. From a current node x, multiplying by any arr[i] leads to exactly one next node, so the problem becomes finding the shortest path in an unweighted graph. BFS is the right tool because every edge costs one multiplication.',
    algorithm: [
      'Handle the easy case first: if start == end, return 0.',
      'Create a distance array of size 1000 (or 1001 in this implementation) and initialise all values to infinity.',
      'Set distance[start] = 0 and push start into a queue.',
      'While the queue is not empty:',
      '  Pop the front value curr.',
      '  For every multiplier val in arr, compute next = (curr * val) % 1000.',
      '  If distance[curr] + 1 improves distance[next], update it and enqueue next.',
      '  If next == end, return distance[next] immediately because BFS found the shortest path.',
      'If BFS finishes without reaching end, return -1.',
    ],
    example: {
      input: 'arr = [2, 5, 7], start = 3, end = 30',
      steps: [
        'Start at 3 with distance 0.',
        'From 3, one move gives 6, 15, and 21.',
        'From 6, multiplying by 5 gives 30.',
        'We reached 30 in 2 multiplications: 3 -> 6 -> 30.',
      ],
      output: '2',
    },
    pitfalls: [
      'The graph is over modulo values, not over indices of the array.',
      'Without the distance/visited check, the queue can revisit the same remainder many times and blow up work.',
      'Returning as soon as end is first discovered is valid only because BFS processes states in increasing distance order.',
    ],
  },

  'product-pair': {
    intuition:
      'We need to find two numbers in the array whose product equals the target. A single-pass hash-set approach works: as we iterate, we ask "have I seen the complement of target/current?" If yes, we have a pair. The hash-set prevents revisiting the same number.',
    algorithm: [
      'Create an empty hash-set to track viewed numbers.',
      'For each number in the array:',
      '  If the number is 0: check if target is also 0 (0 * anything = 0). If yes, return true.',
      '  Otherwise: if target is divisible by this number, compute complement = target / number.',
      '  If the complement is in the set, we found a pair, return true.',
      '  Add the current number to the set for future lookups.',
      'If loop completes without finding a pair, return false.',
    ],
    example: {
      input: 'arr = [2, 4, 6, 3], target = 12',
      steps: [
        'num=2: target%2==0, complement=6. Viewed={}, add 2.',
        'num=4: target%4==0, complement=3. Viewed={2}, add 4.',
        'num=6: target%6==0, complement=2. Viewed={2,4}, 2 is in set ? found pair (6,2).',
        'Return true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Zero is a special case: 0 * x = 0 for any x, so the check target==0 must happen separately.',
      'Integer division: target/num is exact only if target%num==0; always check divisibility first.',
      'One-pass order matters: we check before adding to set, so a number does not pair with itself unless it appears twice and target is a perfect square.',
    ],
  },

  'check-subset-sum-divisible-by-k': {
    intuition:
      'We only care about subset sums modulo k, not their full values. If two prefix sums leave the same remainder, their difference is divisible by k, which immediately gives a non-empty subset. That also implies an early shortcut: if the array has at least k elements, the answer is automatically true by the pigeonhole principle.',
    algorithm: [
      'If k == 1, return true because every non-empty subset sum is divisible by 1.',
      'If n >= k, return true by the prefix-sum remainder pigeonhole argument.',
      'Otherwise maintain dp[r] = some non-empty subset has sum with remainder r modulo k.',
      'For each value x, let mod = x % k. Start a new subset with remainder mod.',
      'Also extend every previously reachable remainder r to (r + mod) % k.',
      'If remainder 0 ever becomes reachable, return true; otherwise false after all elements.',
    ],
    example: {
      input: 'arr = [3, 1, 7, 5], k = 6',
      steps: [
        'Remainders are 3, 1, 1, 5 modulo 6.',
        'After processing 7, we can make remainder 4 using subset {3,1}.',
        'When 5 arrives, extending remainder 1 gives remainder 0: subset {7,5} has sum 12.',
        'A remainder of 0 means a non-empty subset sum is divisible by 6.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Do not track full subset sums up to totalSum unless necessary; modulo states are enough and much smaller.',
      'The empty subset must not count, so dp starts all false and each element first creates its own singleton remainder.',
      'When updating remainders in-place, iterate carefully; using a temporary layer is the safest mental model.',
    ],
  },

  'ways-to-increase-lcs-by-one': {
    intuition:
      'Recomputing LCS for every insertion is too slow. Instead, precompute prefix LCS (lcsl) and suffix LCS (lcsr). When you insert character c at position i in s1 and match it with s2[p], the new LCS is lcsl[i][p−1] + 1 + lcsr[i+1][p+1]. That equals base + 1 exactly when lcsl[i][p−1] + lcsr[i+1][p+1] == base - the prefix and suffix already account for the full original LCS, and c adds one more match.',
    algorithm: [
      'Build lcsl[i][j] = LCS of s1[0..i−1] and s2[0..j−1] (1-indexed DP).',
      'Build lcsr[i][j] = LCS of s1[i−1..] and s2[j−1..] by filling the table backwards.',
      'Store 1-based positions of each letter in s2 for fast lookup.',
      'For each insertion index i (0..n1) and each letter c, scan positions p in s2 where s2[p−1] == c.',
      'If lcsl[i][p−1] + lcsr[i+1][p+1] == baseLCS, count this insertion once (break after first valid p).',
    ],
    example: {
      input: 's1 = "abab", s2 = "abc"',
      steps: [
        'baseLCS = 2 (e.g. "ab").',
        'Insert "c" at index 2 and match with p = 3 in s2.',
        'lcsl[2][2] + lcsr[3][4] = 2 + 0 = 2 = baseLCS, so LCS becomes 3.',
        'Same check succeeds for insertions at indices 3 and 4 with "c".',
      ],
      output: '3',
    },
    pitfalls: [
      'Use 1-based indices for lcsl/lcsr tables; insertion position i runs 0..n1.',
      'Break after the first valid p for each (i, c) - multiple p values must not double-count one insertion.',
      'Brute force (recompute LCS per insertion) times out on GFG; prefix/suffix DP is required.',
    ],
  },

  'check-if-all-bits-set': {
    intuition:
      'A number has all its bits set in binary if it is of the form 2^k - 1 (e.g., 7 = 0b111, 15 = 0b1111, 31 = 0b11111). The key insight is that n = 2^k - 1 if and only if n + 1 = 2^k. Since a power of 2 has exactly one bit set, we can check (n+1) & n: if n is all-bits-set, then n+1 and n have no overlapping bits, so their AND is 0.',
    algorithm: [
      'Given n, compute m = n + 1.',
      'Check each bit of m by repeatedly dividing by 2 and taking modulo 2.',
      'If m is a power of 2, all bits are 0 except the highest bit (e.g., 8 = 0b1000).',
      'Return true if all intermediate bits are 0; return false if any intermediate bit is 1.',
      'Alternatively, use the bitwise trick: (n+1) & n == 0 iff n is all-bits-set.',
    ],
    example: {
      input: 'n = 7',
      steps: [
        'n = 7 = 0b0111 (three bits set).',
        'n + 1 = 8 = 0b1000 (one bit set, a power of 2).',
        '(n+1) & n = 0b1000 & 0b0111 = 0b0000 = 0 ? ? true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Zero is not all-bits-set; the edge case n=0 should return false.',
      'The modulo-based loop checks if n+1 is a power of 2 by verifying all intermediate bits are 0; off-by-one errors can break this.',
      'Do not confuse "all bits set" with "maximum value"; all-bits-set numbers are sparse (1, 3, 7, 15, 31, ...).',
    ],
  },

  '1s-surrounded-by-0s': {
    intuition:
      'A cell with value 1 is not surrounded if it can reach the border through adjacent 1s. So instead of trying to prove each 1 is enclosed, mark all border-connected 1s first. Whatever 1s remain unmarked are exactly the ones surrounded by 0s.',
    algorithm: [
      'Create a visited matrix of the same size as the grid.',
      'Traverse the first and last column; whenever a border cell contains 1 and is not visited, run DFS from it.',
      'Traverse the first and last row and do the same DFS marking for border 1s.',
      'After all border-connected regions are marked, scan the full grid.',
      'Count every cell where grid[i][j] == 1 and visited[i][j] == false.',
      'Return that count.',
    ],
    example: {
      input: 'grid = [[0,0,0,0],[0,1,1,0],[0,1,0,0],[1,0,0,1]]',
      steps: [
        'Border 1s are at (3,0) and (3,3). DFS from them marks only those cells because they are isolated.',
        'The 1s at (1,1), (1,2), and (2,1) are never reached from the border.',
        'These three cells are enclosed by 0s on every side through their connected component.',
      ],
      output: '3',
    },
    pitfalls: [
      'Do not count border-connected 1s just because the border cell itself is 0; the whole connected component matters.',
      'A visited matrix is necessary unless you mutate the grid in place during DFS.',
      'Remember to scan both rows and columns on the border; missing one side will overcount surrounded cells.',
    ],
  },

  'transform-to-sum-tree': {
    intuition:
      'Each node in a sum tree should store the sum of values in its left and right subtrees from the original tree. This naturally suggests a postorder traversal: compute children first, then update the current node. Returning subtree totals from recursion lets each parent compute its new value in one pass.',
    algorithm: [
      'Define a recursive function solve(node) that returns the total sum of the original subtree rooted at node after transformation.',
      'Base case: if node is null, return 0.',
      'Store old = node.data (original value).',
      'Recursively compute leftSum = solve(node.left) and rightSum = solve(node.right).',
      'Set node.data = leftSum + rightSum (sum-tree requirement).',
      'Return node.data + old so parent receives total original subtree sum.',
      'Call solve(root) from toSumTree(root).',
    ],
    example: {
      input: 'Tree: 10 with left=2 and right=3',
      steps: [
        'Leaf 2: leftSum=0, rightSum=0, node becomes 0, return 0+2=2.',
        'Leaf 3: leftSum=0, rightSum=0, node becomes 0, return 0+3=3.',
        'Root 10: leftSum=2, rightSum=3, node becomes 5, return 5+10=15.',
        'Final transformed tree values: root=5, left=0, right=0.',
      ],
      output: 'Root now stores 5; each leaf stores 0',
    },
    pitfalls: [
      'Use postorder, not preorder; updating parent first would lose needed original child sums.',
      'Store old node value before overwrite, otherwise parent total becomes incorrect.',
      'Space is recursion stack O(h), not O(1), where h is tree height.',
    ],
  },

  'last-coin-in-a-game-of-alternates': {
    intuition:
      'The implementation repeatedly compares the two ends and discards one side each step. If left value is greater than or equal to right, it advances left; otherwise it decreases right. This elimination continues until only one index remains, which is returned as the last coin value.',
    algorithm: [
      'Initialise two pointers i = 0 and j = n - 1.',
      'While i < j:',
      '  If arr[i] >= arr[j], increment i.',
      '  Else decrement j.',
      'When pointers meet, return arr[i] (or arr[j], same index).',
    ],
    example: {
      input: 'arr = [5, 2, 9, 1, 7]',
      steps: [
        'i=0 (5), j=4 (7): 5<7 so j-- -> 3.',
        'i=0 (5), j=3 (1): 5>=1 so i++ -> 1.',
        'i=1 (2), j=3 (1): 2>=1 so i++ -> 2.',
        'i=2 (9), j=3 (1): 9>=1 so i++ -> 3. Pointers meet at index 3.',
      ],
      output: '1',
    },
    pitfalls: [
      'This explanation follows the current elimination logic exactly; if game rules differ, update logic and explanation together.',
      'Use while(i < j); using <= can move pointers past each other and break return index.',
      'Requires non-empty input array; otherwise pointer initialization is invalid.',
    ],
  },

  'elements-in-the-range': {
    intuition:
      'The current solution counts how many array values fall inside [start, end] after sorting. It then compares this count with the target range length (end-start+1). Under this implementation logic, matching counts are treated as complete coverage.',
    algorithm: [
      'Sort the input array in non-decreasing order.',
      'Initialise count = 0.',
      'Traverse each value x in arr:',
      '  If start <= x <= end, increment count.',
      'After traversal, return count == (end - start + 1).',
    ],
    example: {
      input: 'start = 2, end = 4, arr = [5, 2, 3, 4, 8]',
      steps: [
        'Sort arr -> [2, 3, 4, 5, 8].',
        'Values in [2,4] are 2, 3, 4, so count = 3.',
        'Range length is end-start+1 = 3, so function returns true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'This count-based check can produce false positives when duplicates exist and some value in the range is missing.',
      'Sorting is not required for counting alone; it adds O(n log n) time.',
      'Handle invalid ranges (start > end) explicitly if problem constraints allow them.',
    ],
  },

  'minimum-toggle-to-partition': {
    intuition:
      'The implementation evaluates toggle cost by using global counts and running prefix counts while scanning possible partition points. For a split, it computes cost for the pattern left=0 and right=1: flip all 1s seen on the left plus all 0s remaining on the right. The minimum across splits (and baseline uniform cases considered in code) is returned.',
    algorithm: [
      'Count total zeros (cnt_total_0) and ones (cnt_total_1) in the whole array.',
      'Initialise prefix counts till_cnt_0 and till_cnt_1 as 0.',
      'Initialise minToggles with baseline values used in implementation.',
      'Scan array from left to right, updating prefix counts at each element.',
      'For each prefix boundary, compute toggles = till_cnt_1 + (cnt_total_0 - till_cnt_0).',
      'Update minToggles with the minimum observed value.',
      'Return minToggles.',
    ],
    example: {
      input: 'arr = [1, 0, 1, 0]',
      steps: [
        'Totals: zeros=2, ones=2.',
        'After processing prefix [1], till_cnt_1=1, till_cnt_0=0 -> cost = 1 + (2-0) = 3.',
        'After prefix [1,0], till_cnt_1=1, till_cnt_0=1 -> cost = 1 + (2-1) = 2.',
        'Continue all boundaries and keep the minimum cost.',
      ],
      output: '2',
    },
    pitfalls: [
      'The formula shown is specifically for left=0, right=1 partition cost; changing target pattern needs a different expression.',
      'Be consistent with whether split is before or after current index when updating prefix counts.',
      'Duplicates and already-uniform arrays should still be handled by baseline minimum initialization.',
    ],
  },

  'wifi-range': {
    intuition:
      'Each router at position i covers a continuous interval [i-x, i+x] after clamping to the road boundaries. If the union of all router intervals covers every room from 0 to n-1 without gaps, then the WiFi range is sufficient. So this becomes an interval merge / coverage problem.',
    algorithm: [
      'Scan the string from left to right.',
      'For every router character "1" at position i, compute its coverage interval [max(0, i-x), min(n-1, i+x)].',
      'Keep a merged interval [l, r] for the coverage seen so far.',
      'If the first router is seen, initialise [l, r] with its interval.',
      'For later routers, if the new interval starts after a gap from r, return false.',
      'Otherwise extend the merged interval with min(l, lx) and max(r, ry).',
      'At the end, return true only if [l, r] spans the whole road.',
    ],
    example: {
      input: 's = "1000101", x = 1',
      steps: [
        'Router at 0 covers [0,1].',
        'Router at 4 covers [3,5]. There is a gap between 1 and 3.',
        'Because coverage is not continuous, the answer is false.',
      ],
      output: 'false',
    },
    pitfalls: [
      'Clamp every router interval to the road bounds before merging.',
      'Touching intervals count as continuous coverage; only a gap larger than 1 breaks the range.',
      'Do not return true just because the first and last routers exist; the middle must also be covered.',
    ],
  },

  'vertical-sum': {
    intuition:
      'Nodes on the same vertical line have the same horizontal distance from the root. If we assign root distance 0, then left child is -1 and right child is +1 relative to parent. A DFS can accumulate sums per distance in a map, and a sorted map naturally emits columns from left to right.',
    algorithm: [
      'Create a TreeMap<Integer, Integer> map to store column -> sum.',
      'Run DFS with parameters (node, column).',
      'At each node, do map[column] += node.data.',
      'Recurse to left child with column-1.',
      'Recurse to right child with column+1.',
      'After DFS, return the TreeMap values in key order as the vertical sums.',
    ],
    example: {
      input: 'Tree:    1 /\\ 2   3 / \\     4   5',
      steps: [
        'Column -1 has node 2, sum = 2.',
        'Column 0 has nodes 1 and 4, sum = 5.',
        'Column 1 has node 3, sum = 3.',
        'Column 2 has node 5, sum = 5.',
      ],
      output: '[2, 5, 3, 5]',
    },
    pitfalls: [
      'Use a sorted map (TreeMap) if output order must be left-to-right by column.',
      'Column updates must be consistent: left decrements, right increments.',
      'For deep trees, recursion depth can be large; iterative DFS/BFS is an alternative if stack depth is a concern.',
    ],
  },

  'count-sorted-digit-groupings': {
    intuition:
      'We split the digit string into contiguous groups such that group sums are non-decreasing. At each index, choose the next cut position, compute current group sum, and recurse only if current sum is at least the previous group sum. This creates overlapping subproblems based on (index, previousSum), so memoization is effective.',
    algorithm: [
      'Define dfs(i, prevSum) = number of valid ways to partition substring starting at i.',
      'Base case: if i == n, return 1 (a complete valid partition).',
      'Iterate j from i to n-1, accumulating currSum of s[i..j].',
      'If currSum >= prevSum, add dfs(j+1, currSum) to answer.',
      'Memoize result for key (i, prevSum) and return it.',
      'Initial call is dfs(0, -1) so the first group is always allowed.',
    ],
    example: {
      input: 's = "1119"',
      steps: [
        'Possible groupings include [1|1|1|9] with sums 1,1,1,9 and [11|19] with sums 2,10.',
        'Grouping [1|11|9] has sums 1,2,9 and is valid.',
        'Any grouping with decreasing next sum is discarded during DFS checks.',
      ],
      output: '7',
    },
    pitfalls: [
      'Memo key must include both index and previous sum; index alone is insufficient.',
      'Without memoization, recursion becomes exponential due to repeated states.',
      'Be careful with sum accumulation inside loop; reset correctly per DFS call.',
    ],
  },

  'replace-with-xor-of-adjacent': {
    intuition:
      'Each output element depends only on the current original value and the next original value, so the array can be rewritten in place from left to right as long as we preserve the previous original value in a temporary variable. That makes the transformation linear time and constant extra space.',
    algorithm: [
      'Store the original arr[0] in prev.',
      'For each i from 0 to n-2:',
      '  Save arr[i] into temp before overwriting it.',
      '  Set arr[i] = prev XOR arr[i+1].',
      '  Update prev = temp so the next step still knows the original current value.',
      'Set arr[n-1] = arr[n-1] XOR prev for the last position.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 4]',
      steps: [
        'prev = 1.',
        'i=0 -> arr[0] = 1 XOR 2 = 3, prev stays original 1 for next step.',
        'i=1 -> arr[1] = 1 XOR 3 = 2, prev becomes original 2.',
        'i=2 -> arr[2] = 2 XOR 4 = 6, then last element becomes 4 XOR 3 = 7.',
      ],
      output: '[3, 2, 6, 7]',
    },
    pitfalls: [
      'Do not read from the overwritten array values when advancing; always preserve the original current value first.',
      'The last element uses the final saved previous original value, not the updated prefix.',
      'No extra array should be allocated; the point of the task is in-place transformation.',
    ],
  },

  'express-as-consecutive-number-sum': {
    intuition:
      'A positive integer can be expressed as a sum of consecutive integers iff it is not a power of 2. This follows from number theory: if k >= 2 consecutive integers starting at a sum to n, then n = k*(2a+k-1)/2 = k*(a + (k-1)/2). For this to have an integer solution, n must not be purely a power of 2. The bitwise check n & (n-1) != 0 determines if n has more than one bit set.',
    algorithm: [
      'Use the bitwise property: a power of 2 has exactly one bit set.',
      'If n & (n-1) == 0, then n is a power of 2 (including n=1), so return false.',
      'Otherwise, n is not a power of 2, so return true.',
    ],
    example: {
      input: 'n = 15',
      steps: [
        'n = 15 = 0b1111 (four bits set).',
        'n & (n-1) = 15 & 14 = 0b1111 & 0b1110 = 0b1110 = 14 != 0.',
        'So 15 is not a power of 2, return true.',
        '15 can be expressed as 7+8 (consecutive) or 4+5+6 or 1+2+3+4+5.',
      ],
      output: 'true',
    },
    pitfalls: [
      'The number 1 is a special case: it is 2^0, so it cannot be expressed as a sum of k>=2 consecutive integers. n & (n-1) correctly returns 0 for n=1.',
      'The bitwise trick is correct only because of the mathematical relationship between powers of 2 and consecutive-sum expressibility.',
      'This solution assumes n >= 1; negative or zero inputs would need separate handling.',
    ],
  },

  'max-product-subset': {
    intuition:
      'The product is maximized by using all non-zero values except one negative when negatives are odd. If negatives are odd, excluding the negative with the smallest absolute value loses the least magnitude. Zeros are ignored unless they are needed to avoid returning a negative product in edge cases.',
    algorithm: [
      'Count positive, negative, and zero elements while tracking minimum absolute negative value.',
      'If all elements are zero, return 0.',
      'If there is exactly one negative and all others are zero, return 0.',
      'Multiply absolute values of all non-zero numbers modulo 1e9+7.',
      'If negative count is odd, skip exactly one occurrence of the minimum-absolute negative.',
      'Return the computed product.',
    ],
    example: {
      input: 'arr = [-1, -1, -2, 4, 3]',
      steps: [
        'negatives = 3 (odd), positives = 2, zeros = 0.',
        'Minimum absolute negative is 1, so skip one -1.',
        'Multiply remaining absolute values: 1 * 2 * 4 * 3 = 24.',
      ],
      output: '24',
    },
    pitfalls: [
      'Skipping a different negative than the minimum-absolute one reduces the product.',
      'Including zeros in multiplication collapses result to 0 incorrectly.',
      'Edge case with one negative and only zeros must return 0.',
    ],
  },

  'pairs-with-certain-difference': {
    intuition:
      'Since each value can be used at most once, pairing larger numbers first is beneficial when valid. After sorting, if two adjacent large numbers differ by less than k, taking that pair greedily is optimal because skipping it cannot produce a better contribution from those elements later.',
    algorithm: [
      'Sort the array in non-decreasing order.',
      'Traverse from right to left with index i = n-1.',
      'If i-1 exists and arr[i] - arr[i-1] < k, include this pair in sum and decrement i by 2.',
      'Otherwise, decrement i by 1 and continue.',
      'Return the accumulated sum of chosen pair elements.',
    ],
    example: {
      input: 'arr = [3, 5, 10, 15, 17, 12, 9], k = 4',
      steps: [
        'Sort -> [3, 5, 9, 10, 12, 15, 17].',
        'Check (17,15): diff=2<4, take sum += 32.',
        'Check (12,10): diff=2<4, take sum += 22.',
        'Check (9,5): diff=4 not <4, skip 9.',
        'Check (5,3): diff=2<4, take sum += 8.',
      ],
      output: '62',
    },
    pitfalls: [
      'Condition is strictly less than k, not less than or equal to k.',
      'Without sorting, greedy adjacency pairing is invalid.',
      'After taking a pair, move two steps left so elements are not reused.',
    ],
  },

  'subarray-frequency-count-queries': {
    intuition:
      'Each query asks how many times a value x appears in an index range [l, r]. If we store all occurrence indices of each value in sorted order, then every query becomes a count of indices within a range, which can be answered quickly using two binary searches.',
    algorithm: [
      'Build a map from value to a sorted list of its indices while scanning the array once.',
      'For each query [l, r, x], fetch x\'s index list from the map.',
      'If x does not exist in the map, answer is 0.',
      'Otherwise, find first index >= l (lower bound) and last index <= r (upper bound).',
      'Frequency is upper - lower + 1, or 0 if bounds do not overlap.',
    ],
    example: {
      input: 'arr = [1, 2, 1, 3, 1, 2], queries = [[0,5,1],[1,4,2],[2,3,1]]',
      steps: [
        'Preprocess positions: 1 -> [0,2,4], 2 -> [1,5], 3 -> [3].',
        'Query [0,5,1]: positions in range are [0,2,4] -> 3.',
        'Query [1,4,2]: positions in range are [1] -> 1.',
        'Query [2,3,1]: positions in range are [2] -> 1.',
      ],
      output: '[3, 1, 1]',
    },
    pitfalls: [
      'Range endpoints are inclusive; adjust upper-bound math carefully.',
      'A missing value key must return 0 immediately, not cause null access.',
      'Per-query linear scans over the whole array will time out for large input sizes.',
    ],
  },

  'substring-with-max-zero-one-diff': {
    intuition:
      'We need a substring maximizing zeros minus ones. If we map each character to a numeric gain (+1 for 0, -1 for 1), the problem becomes finding the maximum-sum contiguous subarray, which Kadane solves in linear time. If the string contains no 0, every substring has non-positive gain and the required result is -1.',
    algorithm: [
      'Initialize currentSum = 0, best = -1, and a flag hasZero = false.',
      'Traverse characters in the string.',
      'Map 0 to +1 (and set hasZero = true), map 1 to -1.',
      'Update currentSum += mappedValue and best = max(best, currentSum).',
      'If currentSum becomes negative, reset it to 0 (Kadane reset).',
      'If hasZero is false after traversal, return -1; otherwise return best.',
    ],
    example: {
      input: 's = "1100011"',
      steps: [
        'Mapped values: [-1, -1, +1, +1, +1, -1, -1].',
        'Best subarray is the middle block [+1, +1, +1] with sum 3.',
        'That corresponds to substring "000" where zeros-ones = 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Do not return 0 when all characters are 1; required output is -1.',
      'Reset current sum only when it is negative, not when it is zero.',
      'Character-to-value mapping must be exact: 0 -> +1 and 1 -> -1.',
    ],
  },

  'lexicographically-smallest-after-removing-k': {
    intuition:
      'To minimize lexicographic order after deletions, remove earlier larger characters whenever a smaller incoming character can replace them. A stack naturally supports this greedy behavior. The problem-specific rule first transforms k depending on whether the string length is a power of two, then exactly that many removals are applied.',
    algorithm: [
      'Compute effective removals t: if n is power of 2, t = k/2; otherwise t = 2*k.',
      'Traverse characters and maintain a stack of kept characters.',
      'While stack top is greater than current character and removals used < t, pop stack (delete).',
      'Push current character onto stack.',
      'After traversal, if removals are still left, pop from the end until exactly t deletions are used.',
      'Build final string from stack; if empty, return -1.',
    ],
    example: {
      input: 's = "cbad", k = 1 (n=4, power of 2 => t=0)',
      steps: [
        'Effective deletions t = 0, so no removals are allowed.',
        'Stack simply stores all characters in order: c, b, a, d.',
        'Result is original string "cbad".',
      ],
      output: 'cbad',
    },
    pitfalls: [
      'Use transformed deletion count t, not raw k.',
      'Greedy pops must stop once deletion budget is exhausted.',
      'If all characters are deleted, return -1 instead of empty string.',
    ],
  },

  'nonattacking-black-and-white-knights': {
    intuition:
      'We need ordered placements of a black knight and a white knight that do not attack each other. Knight attacks are symmetric, but fixing which piece is black lets us count valid white positions independently for every cell. For a black knight at (i, j), any white square must avoid the black cell itself and all in-bounds knight-move attack squares.',
    algorithm: [
      'Let totalCell = n * m.',
      'For each cell (i, j) in the board:',
      '  Enumerate the 8 standard knight offsets.',
      '  Count how many of those attack cells stay inside the board.',
      '  Add (totalCell - attackCount - 1) to the answer.',
      'Return the accumulated total.',
    ],
    example: {
      input: 'n = 2, m = 2',
      steps: [
        'Board has 4 cells. Corner cells attack 2 squares; non-corner interior behavior depends on board size.',
        'At corner (0,0): 2 valid attack cells in bounds, so white choices = 4 - 2 - 1 = 1.',
        'Repeat for all 4 cells and sum the valid white placements.',
        'Each non-attacking ordered pair is counted exactly once by the cell chosen as black.',
      ],
      output: '12',
    },
    pitfalls: [
      'Subtract 1 for the black knight cell itself in addition to its attack squares.',
      'Only count attack destinations that lie inside the n x m grid.',
      'Do not double-count unordered pairs unless the problem statement asks for ordered placements.',
    ],
  },

  'seating-arrangement': {
    intuition:
      'A new person can sit only on an empty seat whose immediate neighbors are also empty or outside the row. The greedy left-to-right strategy works because placing a person at the earliest valid seat cannot reduce a better future option: once a position is valid, choosing it only blocks its immediate next neighbor, which would also be blocked by any nearby valid placement. So we can scan the row once, seat people whenever possible, and stop as soon as k people are seated.',
    algorithm: [
      'First scan the seats and return false if the input already has two adjacent occupied seats, because that arrangement violates the rule before adding anyone.',
      'Traverse seats from left to right while k is not zero.',
      'For each empty seat, check its left neighbor if it exists and its right neighbor if it exists.',
      'If both checked neighbors are not occupied, mark the current seat occupied, decrement k, and skip the next index because it can no longer be used.',
      'Return true when k reaches 0; otherwise return false after the scan.',
      'Time Complexity: O(n), where n is seats.length, because the row is scanned a constant number of times.',
      'Space Complexity: O(1), because the seating is updated in place.',
    ],
    example: {
      input: 'k = 2, seats = [0, 0, 0, 0, 0]',
      steps: [
        'There are no adjacent occupied seats initially.',
        'Seat 0 is valid because it has no left neighbor and seat 1 is empty, so place one person there. Remaining k = 1.',
        'Skip seat 1 because it is adjacent to the newly occupied seat 0.',
        'Seat 2 is valid because seats 1 and 3 are both empty, so place the second person. Remaining k = 0.',
        'Since everyone has been seated, the scan can stop successfully.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Boundary seats have only one neighbor, so avoid reading outside the array.',
      'After placing someone, skip the next seat because adjacent seating is forbidden.',
      'If the original arrangement already contains adjacent occupied seats, no additions can make it valid.',
    ],
  },

  'binary-searchable-count': {
    intuition:
      'An element is counted if a normal binary search on the given array can actually encounter that value. The array is not necessarily sorted, so being present is not enough: the search path may move left or right based on misleading comparisons and skip the target. The implementation directly simulates that search for each value and counts the values that are found.',
    algorithm: [
      'Initialize count = 0.',
      'For every value arr[i], run a standard binary search over the whole array with target = arr[i].',
      'During the search, compute mid = l + (r-l)/2.',
      'If arr[mid] equals target, the value is binary searchable, so increment count.',
      'If arr[mid] is less than target, move l to mid + 1; otherwise move r to mid - 1.',
      'After all values are tested, return count.',
      'Time Complexity: O(n log n), because n values each run one binary search.',
      'Space Complexity: O(1), because only pointers and counters are used.',
    ],
    example: {
      input: 'arr = [2, 1, 3]',
      steps: [
        'Target 2: mid is index 1 with value 1. Since 1 < 2, search moves right to index 2 with value 3, then moves left and fails. So 2 is not counted.',
        'Target 1: the first mid is index 1 with value 1, so 1 is counted.',
        'Target 3: mid value 1 sends the search right, then index 2 has value 3, so 3 is counted.',
        'Two values are searchable by the binary-search path.',
      ],
      output: '2',
    },
    pitfalls: [
      'Do not assume every present value is searchable; binary search can fail on an unsorted array.',
      'Use l + (r-l)/2 for the midpoint to avoid overflow in general binary-search code.',
      'This implementation counts each original array value independently, even if equal values appear more than once.',
    ],
  },

  'binary-strings-with-equal-sum-of-two-halves': {
    intuition:
      'A binary string of length 2n splits into two halves of length n. Equal sum means both halves contain the same number of 1s. If the first half has k ones, choose their positions in C(n, k) ways and independently choose k ones in the second half in another C(n, k) ways. Summing C(n, k)^2 over all k yields the closed form C(2n, n).',
    algorithm: [
      'Precompute factorials fact[i] = i! modulo MOD up to 2n.',
      'Compute numerator = fact[2n].',
      'Compute denominator = fact[n] * fact[n] modulo MOD.',
      'Return numerator * denominator^(MOD - 2) modulo MOD using fast modular exponentiation.',
    ],
    example: {
      input: 'n = 1',
      steps: [
        'Binary strings of length 2 are "00", "01", "10", "11".',
        'Equal halves require the same number of 1s in each half of length 1.',
        'Valid strings are "00" and "11", so the count is 2.',
        'Formula check: C(2, 1) = 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Equal sum for binary strings means equal count of 1s, not equal numeric value of the substring.',
      'Use modular inverse via Fermat: a^(-1) = a^(MOD - 2) when MOD is prime.',
      'Precompute factorials only up to 2n, not higher.',
    ],
  },

  'equal-point-in-brackets': {
    intuition:
      'The equal point is a split position where the number of opening brackets before the split equals the number of closing brackets after the split. Instead of recomputing both sides for every index, count all closing brackets once, then move the split from left to right. When the split passes an opening bracket, the left-open count increases; when it passes a closing bracket, the right-close count decreases.',
    algorithm: [
      'Count the total number of closing brackets in the string and store it as close.',
      'Initialize open = 0.',
      'For each split index i from 0 to n inclusive, first check whether open == close.',
      'If the counts match, return i as the equal point.',
      'If i is still inside the string, consume s[i]: increment open for an opening bracket, otherwise decrement close for a closing bracket.',
      'If no split matches, return -1.',
      'Time Complexity: O(n), because the string is scanned once to count closings and once to move the split.',
      'Space Complexity: O(1), because only counters are stored.',
    ],
    example: {
      input: 's = "(()))("',
      steps: [
        'Initially open = 0 and close = 3 because the string has three closing brackets.',
        'At split 0, counts are 0 and 3, so they do not match. Pass character 0: open becomes 1.',
        'At split 1, counts are 1 and 3. Pass character 1: open becomes 2.',
        'At split 2, counts are 2 and 3. Pass character 2, which is a closing bracket, so close becomes 2.',
        'At split 3, open == close == 2, so the equal point is 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Check the split before consuming s[i]; index i represents the boundary before character i.',
      'Include split n, the position after the last character.',
      'Closing brackets on the left should be removed from the right-close count when the split passes them.',
    ],
  },

  'check-repeated-substring-with-k-replacements': {
    intuition:
      'The target structure is a string made by repeating one block of length k. If the string length is not divisible by k, such a structure is impossible. Otherwise, split the string into k-length blocks. The string is already valid when all blocks are the same, and it can be fixed with one block replacement when exactly two distinct block patterns exist and one of them occurs only once.',
    algorithm: [
      'Let n = s.length(). If n is not divisible by k, return false.',
      'Traverse s in jumps of k and count each substring s[i..i+k) in a hash map.',
      'If the map has one key, every block already matches, so return true.',
      'If the map has more than two keys, one replacement cannot make all blocks equal, so return false.',
      'For exactly two keys, return true if either frequency is 1 or totalBlocks - 1.',
      'Otherwise, return false.',
    ],
    example: {
      input: 's = "abcabcxyzabc", k = 3',
      steps: [
        'The length 12 is divisible by k = 3, so split into four blocks.',
        'Blocks are ["abc", "abc", "xyz", "abc"].',
        'There are exactly two distinct blocks: "abc" appears 3 times and "xyz" appears once.',
        'Replacing the lone "xyz" block with "abc" makes every block equal, so the answer is true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Check divisibility by k before creating fixed-size blocks.',
      'Counting character mismatches is unnecessary here; the implementation works at block level.',
      'With more than two distinct block patterns, one replacement cannot normalize the string.',
    ],
  },

  'exit-point-in-a-matrix': {
    intuition:
      'A ray starts at the top-left cell and moves through the matrix according to local cell values. A cell with 1 forces a clockwise turn after stepping in the current direction; a cell with 0 keeps the previous direction. Each 1 is cleared to 0 when visited, so the walk eventually exits the grid. The answer is the last cell still inside the matrix before the ray leaves.',
    algorithm: [
      'Start at (0, 0) with direction index i = 0 and track the last in-bounds cell.',
      'While the current position is inside the matrix, save it as the tentative exit cell.',
      'If mat[row][col] is 0, move using the previous direction (i - 1) modulo 4.',
      'If mat[row][col] is 1, set it to 0, move in direction i, then set i = (i + 1) % 4.',
      'When the next step would leave the grid, return the saved exit cell coordinates.',
    ],
    example: {
      input: 'mat = [[1,0,0,1],[0,0,1,0],[0,0,0,0]]',
      steps: [
        'Begin at (0,0), which contains 1: mark it 0, move in direction 0, then turn clockwise.',
        'On empty cells, continue straight using the previous direction until another 1 is hit.',
        'Each visited 1 is cleared, so the path cannot loop forever on the same obstacle.',
        'The last valid position before leaving the grid is recorded as the exit point.',
      ],
      output: '[1, 3]',
    },
    pitfalls: [
      'Store the exit cell before attempting the move that goes out of bounds.',
      'On a 0 cell, use the previous direction (i - 1 + 4) % 4, not the current direction i.',
      'Mark 1-cells as 0 when visited so each obstacle affects the path only once.',
    ],
  },

  'construct-list-using-xor-queries': {
    intuition:
      'Every type-1 query applies XOR to all elements currently in the list. Since XOR is associative and commutative, you can flip the perspective: process queries from right to left while maintaining a cumulative xor (xr) of all type-1 values you have seen. When you encounter a type-0 insertion of x, the value that x ends up with is x XOR xr (because xr represents the XOR operations that will be applied to it later). Finally, include the initial element 0 XOR xr and sort the results.',
    algorithm: [
      'Initialise xr = 0 and an empty results list.',
      'Traverse queries from the last query down to the first:',
      'If query type is 1 with value x, update xr ^= x.',
      'If query type is 0 with value x, append (x ^ xr) to results.',
      'After the loop, append xr to results to represent the initial element 0 XOR xr.',
      'Sort results in increasing order and return it.',
    ],
    example: {
      input: 'q = 5, queries = [[0,6],[0,3],[0,2],[1,4],[1,5]]',
      steps: [
        'Start xr = 0, results = [].',
        'Process {1,5} → xr = 0 ^ 5 = 5.',
        'Process {1,4} → xr = 5 ^ 4 = 1.',
        'Process {0,2} → add 2 ^ 1 = 3.',
        'Process {0,3} → add 3 ^ 1 = 2.',
        'Process {0,6} → add 6 ^ 1 = 7.',
        'Add initial 0 ^ xr → add 1.',
        'Sort: [3,2,7,1] → [1,2,3,7].',
      ],
      output: '1 2 3 7',
    },
    pitfalls: [
      'Traverse from right to left so you can accumulate XOR operations instead of updating every element forward.',
      'Include the initial element 0 (add xr at the end).',
      'Sort the final list before returning.',
    ],
  },

  'cut-rope-to-maximise-product': {
    intuition:
      'To maximise the product of positive integer piece lengths that sum to n, greedy works: 3 is the optimal chunk size. Use as many 3s as possible. The only awkward remainder is 1 - then borrow one 3 and make a 4 instead (2+2 beats 3+1). For n = 2 or n = 3, the answer is n - 1. Compute 3^count with fast exponentiation and multiply by 2 or 4 when a leftover remainder remains.',
    algorithm: [
      'If n is 2 or 3, return n - 1.',
      'Set cnt3 = n / 3 and rem = n % 3.',
      'If rem == 1, decrement cnt3 and set rem = 4 (use one 4 instead of 3+1).',
      'Compute product = 3^cnt3 using binary exponentiation.',
      'If rem is 2 or 4, multiply product by rem.',
      'Return product.',
    ],
    example: {
      input: 'n = 10',
      steps: [
        'n / 3 → cnt3 = 3, rem = 1.',
        'rem == 1 → cnt3 = 2, rem = 4.',
        '3^2 = 9; multiply by 4 → 36.',
        'Pieces 3 + 3 + 4 sum to 10; product 36 beats 3+3+3+1 = 27.',
      ],
      output: '36',
    },
    pitfalls: [
      'Remainder 1 needs cnt3-- and rem = 4 - do not leave a lone 1 segment.',
      'Base cases n = 2 and n = 3 return n - 1, not 1.',
      'Use long or BigInteger if n is large enough to overflow int product.',
    ],
  },

  'ways-to-express-as-sum-of-consecutives': {
    intuition:
      'Count how many ways n equals a sum of two or more consecutive positive integers (e.g. 9 = 2+3+4 = 4+5). Maintain a sliding window over 1,2,3,…: expand the right end, shrink the left while the sum is too large, and count every time the window sum hits n.',
    algorithm: [
      'Initialize sum = 0, left marker x = 1, count = 0.',
      'For right r = 1 … n: if sum == n, increment count (window [x .. r−1] is a valid consecutive run).',
      'Add r to sum.',
      'While sum > n: subtract x and increment x (shrink from the left).',
      'Return count.',
    ],
    example: {
      input: 'n = 9',
      steps: [
        'Grow the window until sum exceeds 9, then shrink.',
        'Window 2+3+4 = 9 → count once.',
        'Window 4+5 = 9 → count again.',
        'Trivial “9 alone” is never counted because the check runs before adding r and the loop stops at r = n.',
      ],
      output: '2',
    },
    pitfalls: [
      'Require at least two terms - the sliding-window check before adding r naturally skips the single-term representation.',
      'Shrink with while (sum > n), not a single if - one shrink may not be enough.',
      'O(√n) math alternative: count odd divisors of n minus 1; the window solution is O(n) and matches this code.',
    ],
  },

  'longest-possible-route-in-a-matrix-with-hurdles': {
    intuition:
      'Find the longest simple path from (xs,ys) to (xd,yd) on a binary grid (1 = free, 0 = hurdle). Shortest-path BFS is wrong here - we want the maximum number of edges among all simple paths. Exhaustive DFS with backtracking explores every route, marking cells visited so a path never revisits a cell, then unmarking so other routes can use it.',
    algorithm: [
      'If start or destination is a hurdle (0), return −1. If start equals destination on a free cell, return 0.',
      'DFS from (x,y) with currentNodes = path length in cells so far.',
      'When (x,y) is the destination, update maxEdges = max(maxEdges, currentNodes − 1).',
      'Otherwise mark visited[x][y], recurse to four neighbors that are in-bounds, free, and unvisited, then unmark (backtrack).',
      'Return maxEdges, or −1 if the destination was never reached.',
    ],
    example: {
      input: 'mat with free cells and hurdles, source (0,0), dest (1,2)',
      steps: [
        'From the source, try up/down/left/right on cells with value 1.',
        'Mark each cell visited along the current path so you cannot loop.',
        'Whenever the destination is hit, record edges = nodes − 1 and keep the maximum.',
        'Backtrack (unmark) so a longer detour that still reaches the destination can be tried.',
      ],
      output: 'length of the longest simple path in edges, or -1',
    },
    pitfalls: [
      'Return edge count (nodes − 1), not the number of cells visited.',
      'Must backtrack - without unmarking visited, you only explore one path tree.',
      'Unlike maze shortest path, do not stop at the first time you reach the destination.',
      'Exponential time is expected; grids for this problem are small.',
    ],
  },

  'max-amount-by-selling-k-tickets': {
    intuition:
      'Each row’s ticket price equals how many seats are still vacant in that row. To maximize revenue over k sales, always sell from the currently fullest row, then that row’s vacancy (and next price) drops by one. A max-heap keeps the richest row on top in O(log n) per sale.',
    algorithm: [
      'Push every arr[i] (vacant seats per row) into a max-heap.',
      'Repeat k times while the heap is non-empty: poll the largest value x, add x to the answer (mod 10^9+7).',
      'If x − 1 > 0, push x − 1 back (one seat sold from that row).',
      'Return the accumulated profit as an int.',
    ],
    example: {
      input: 'arr = [2, 3], k = 3',
      steps: [
        'Heap starts as {3, 2}.',
        'Sale 1: take 3 → ans = 3; push 2 → heap {2, 2}.',
        'Sale 2: take 2 → ans = 5; push 1 → heap {2, 1}.',
        'Sale 3: take 2 → ans = 7; push 1 → heap {1, 1}.',
      ],
      output: '7',
    },
    pitfalls: [
      'Use a max-heap (reverseOrder), not a min-heap.',
      'Do not push 0 back - empty rows contribute nothing further.',
      'Accumulate in long and mod 1e9+7; k sales can overflow int mid-way.',
      'Stopping when the heap is empty handles selling more tickets than total seats.',
    ],
  },

  'rearrange-the-array': {
    intuition:
      'Array b is a 1-based permutation: each operation replaces every position i with b[i]. Applying the map repeatedly walks disjoint cycles. The configuration returns to the start exactly when every cycle has completed an integer number of laps - that first common time is the LCM of all cycle lengths (taken modulo 10^9+7 for large answers).',
    algorithm: [
      'Walk each unvisited index as a cycle: follow cur → b[cur]−1 until you loop, recording the cycle length.',
      'For each cycle length, factorize it and keep the maximum exponent of every prime across all cycles (this builds LCM).',
      'Multiply primes raised to those max exponents into the answer, taking mod 10^9+7 after each multiply.',
      'Return the modular LCM.',
    ],
    example: {
      input: 'b = [2, 3, 1, 5, 4]',
      steps: [
        'Cycle 1→2→3→1 has length 3; cycle 4→5→4 has length 2.',
        'LCM(3, 2) = 6.',
        'After 6 operations every element is back to its original place.',
      ],
      output: '6',
    },
    pitfalls: [
      'Indices in b are 1-based - convert with b[cur] − 1.',
      'Do not compute LCM as (a*b)/gcd under a modulus; use prime-exponent max instead.',
      'Include length-1 cycles (fixed points); LCM with 1 does not change the answer.',
      'Use long for the running product before casting back to int.',
    ],
  },

  'smallest-non-zero-number': {
    intuition:
      'Find the smallest starting value x such that processing arr left-to-right with x := 2*x − arr[i] never goes negative. Invert the recurrence from the end: if the next value must be at least t, the previous value must be at least ceil((t + arr[i]) / 2). Starting from a required final value of 0 and walking right-to-left yields the minimum valid start in one pass.',
    algorithm: [
      'Initialize x = 0 (minimum acceptable value after the last update).',
      'For i = n−1 … 0: set x = (x + arr[i] + 1) / 2 - integer form of ceil((x + arr[i]) / 2).',
      'Return x as an int (use long while updating to avoid overflow on large sums).',
    ],
    example: {
      input: 'arr = [1, 2, 3]',
      steps: [
        'Start from the right with x = 0.',
        'i=2, arr[2]=3: x = (0+3+1)/2 = 2.',
        'i=1, arr[1]=2: x = (2+2+1)/2 = 2.',
        'i=0, arr[0]=1: x = (2+1+1)/2 = 2.',
        'Forward check from 2: 2→3→4→5, all non-negative.',
      ],
      output: '2',
    },
    pitfalls: [
      'Must scan from right to left - left-to-right with the same formula solves a different problem.',
      'Use (x + arr[i] + 1) / 2 for ceiling division of non-negative ints, not (x + arr[i]) / 2.',
      'Keep x in a 64-bit type while iterating; cast to int only when returning.',
      'Starting from 0 (not 1) allows a final value of 0; that matches the non-negative constraint.',
    ],
  },

  'longest-bitonic-subarray': {
    intuition:
      'A bitonic subarray rises (non-decreasing) then falls (non-increasing), possibly with only one of the two phases. Scan once: grow an ascent, then a descent, record the window length, and advance the start to the last peak so overlapping bitonic shapes share that peak instead of restarting from scratch.',
    algorithm: [
      'If n ≤ 1, return n.',
      'Maintain start of the current window, j as the right edge, and nextStart for the following window.',
      'While j < n−1: advance j while arr[j] ≤ arr[j+1] (ascent).',
      'Then advance j while arr[j] ≥ arr[j+1] (descent); on each strict drop arr[j] > arr[j+1], set nextStart = j+1.',
      'Update maxLen with j − start + 1; set start = nextStart and continue.',
      'Return maxLen.',
    ],
    example: {
      input: 'arr = [12, 4, 78, 90, 45, 23]',
      steps: [
        'From 12 down to 4 (descent-only), then climb 4→78→90 and fall 90→45→23.',
        'Window [4, 78, 90, 45, 23] has length 5.',
        'nextStart lands after the peak so a later window can reuse index of 90 if needed.',
        'Answer is 5 (the longest bitonic contiguous segment).',
      ],
      output: '5',
    },
    pitfalls: [
      'This is a contiguous subarray, not a subsequence - do not skip elements.',
      'Equals are allowed on both the rising and falling sides (≤ and ≥), so plateaus still count.',
      'Remember nextStart on strict decreases so adjacent bitonic parts that share a peak are not missed.',
      'Purely increasing or purely decreasing arrays are valid bitonic of length n.',
    ],
  },

  'numbers-with-given-digit-sum': {
    intuition:
      'Count n-digit numbers whose digits sum to sum (no leading zero). That is classic digit DP: ways(n, rem) = number of ways to place n more digits so their values add to rem. Digits are filled from least-significant toward the most-significant; when only one digit remains it is the leading digit, so 0 is forbidden.',
    algorithm: [
      'Memoize helper(n, rem) over remaining digits and remaining sum.',
      'Base: n == 0 → return 1 if rem == 0 else 0; rem < 0 → 0.',
      'Otherwise try digit j = 0 … 9: if n == 1 and j == 0 skip (leading zero); else add helper(n−1, rem−j).',
      'Cache the result in dp[n][rem].',
      'Return helper(n, sum), or −1 when the count is 0.',
    ],
    example: {
      input: 'n = 2, sum = 3',
      steps: [
        'Need two-digit numbers with digit sum 3 and no leading zero.',
        'Pairs (MSD, LSD): (1,2) → 12, (2,1) → 21, (3,0) → 30.',
        '(0,3) would be “03”, rejected when the last remaining digit (MSD) tries 0.',
        'Total ways = 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Skip 0 only when n == 1 (MSD), not for every digit - inner digits may be zero.',
      'Return −1 when there are zero ways, not 0 (problem convention).',
      'Memoize with −1 sentinel; otherwise overlapping subproblems recompute exponentially.',
      'If sum > 9*n or sum < 1 (for n≥1 with no leading zero), answer is often −1 - DP handles this naturally.',
    ],
  },

  'max-absolute-diff-of-two-subarrays': {
    intuition:
      'Two chosen subarrays must not overlap, so place a split between them. For a fixed split, the largest absolute difference must use opposite extremes: either the maximum subarray sum on the left minus the minimum on the right, or the minimum on the left minus the maximum on the right. Kadane’s algorithm can maintain all four extremes across every split in linear time.',
    algorithm: [
      'Run Kadane’s algorithm from right to left to build maxRight[i], the maximum subarray sum wholly inside suffix i…n−1.',
      'In the same reverse pass, use the minimum-sum form of Kadane to build minRight[i].',
      'Scan split positions i from left to right, maintaining maxLeftSoFar and minLeftSoFar for prefix 0…i.',
      'At each split, evaluate |maxLeftSoFar − minRight[i+1]| and |minLeftSoFar − maxRight[i+1]|.',
      'Return the largest difference seen across all n−1 valid splits.',
    ],
    example: {
      input: 'arr = [1, 2, -3, 4, 5]',
      steps: [
        'Consider the split between -3 and 4. In the left prefix, the minimum-sum subarray is [-3] with sum -3.',
        'In the right suffix, the maximum-sum subarray is [4,5] with sum 9.',
        'Their absolute difference is |-3−9| = 12.',
        'Checking every split with the precomputed suffix extrema finds no larger value, so the answer is 12.',
      ],
      output: '12',
    },
    pitfalls: [
      'The two subarrays must be non-empty and non-overlapping; only split at i where i+1 exists.',
      'Track both maximum and minimum subarray sums - comparing only two maxima misses large positive-versus-negative gaps.',
      'Use Kadane states for contiguous subarrays, not prefix sums for arbitrary subsequences.',
      'Initialize states from actual array elements rather than 0 so all-negative and all-positive arrays work correctly.',
      'The implementation returns 0 for n < 2 because two non-empty disjoint subarrays cannot be formed.',
    ],
  },

  'cut-matrix': {
    intuition:
      'Cut a binary matrix into k pieces with k−1 hard cuts (always giving away the top strip or left strip) so every piece contains at least one 1. After each cut the remaining bottom-right rectangle is itself a cutting problem with one fewer piece. Suffix sums of filled cells make “does this rectangle still have a 1?” O(1), and binary search finds the earliest cut that actually peels off a 1 so we never enumerate empty cuts.',
    algorithm: [
      'Build suff[i][j] = number of 1s in the submatrix from (i,j) to the bottom-right corner.',
      'dp[1][r][c] = 1 if suff[r][c] > 0 else 0 - one piece needs only a non-empty filled suffix.',
      'For rem = 2 … k, first build row- and column-wise suffix sums of dp[rem−1] so any bottom-right rectangle of answers can be queried in O(1).',
      'For each top-left (r,c) with suff[r][c] > 0, binary-search the first next_r where suff[next_r][c] < suff[r][c] (horizontal cut peels ≥1 filled cell) and add dpSumRow[next_r][c].',
      'Likewise binary-search next_c for a vertical cut and add dpSumCol[r][next_c]. Store the sum modulo 10⁹+7 in dp[rem][r][c].',
      'Answer is dp[k][0][0].',
    ],
    example: {
      input: 'matrix = [[1,0,0],[1,1,1],[0,0,0]], k = 3',
      steps: [
        'Suffix at (0,0) has four 1s; base cases mark every cell whose suffix still contains a 1.',
        'First cut must peel at least one 1 from the top or left of the full matrix.',
        'Valid sequences of two cuts that leave three non-empty pieces total 3 ways (same as the classic pizza-cutting example).',
        'dp[3][0][0] = 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'A cut is invalid if the given-away strip has zero filled cells - that is why next_r / next_c require a strict drop in suffix sum.',
      'Always cut from the current top-left; you never cut previously given-away regions.',
      'Modulo after every addition; ways grow quickly with k.',
      'Skip states with suff[r][c] == 0 early - an empty remaining pizza cannot form rem ≥ 1 valid pieces.',
      'Binary search must return the first index where the suffix becomes strictly smaller, not merely ≤.',
    ],
  },

  'mountain-subarray-queries': {
    intuition:
      'A range [l, r] is a mountain if values first go non-decreasing, then non-increasing (either phase alone is allowed). From any index the ascending run and descending run each have a farthest reachable end, and those ends can be precomputed once. A query then only checks whether the ascent from l and the descent from that peak together cover r.',
    algorithm: [
      'Build up[i]: scan right-to-left; if arr[i] ≤ arr[i+1] set up[i] = up[i+1], else up[i] = i. This is the end of the non-decreasing run starting at i.',
      'Build down[i] the same way for non-increasing runs (arr[i] ≥ arr[i+1]).',
      'For each query [l, r], let peak = up[l].',
      'Answer true if peak ≥ r (the whole range is non-decreasing) or down[peak] ≥ r (after the peak the descent reaches r); otherwise false.',
    ],
    example: {
      input: 'arr = [1, 3, 5, 4, 2], queries = [[0, 4], [1, 3], [3, 4]]',
      steps: [
        'up = [2, 2, 2, 3, 4] and down = [0, 1, 4, 4, 4].',
        'Query [0,4]: peak = up[0] = 2, down[2] = 4 ≥ 4 → true (1,3,5 then 4,2).',
        'Query [1,3]: peak = up[1] = 2, down[2] = 4 ≥ 3 → true.',
        'Query [3,4]: peak = up[3] = 3, but 3 < 4; down[3] = 4 ≥ 4 → true (pure descent).',
      ],
      output: '[true, true, true]',
    },
    pitfalls: [
      'Plateaus count: use ≤ on the ascent and ≥ on the descent, not strict inequalities.',
      'A pure ascent or pure descent is a valid mountain for this problem - do not require both slopes.',
      'peak = up[l] is the first place the ascent from l stops; do not search for a local maximum inside [l, r] separately.',
      'Indices in queries are 0-based; compare peak and down[peak] against r inclusively.',
    ],
  },

  'shortest-unique-prefix-for-every-word': {
    intuition:
      'The shortest unique prefix of a word is the shortest string that starts that word and does not start any other word. Counting how often each prefix appears across the whole dictionary answers that immediately: walk each word left to right and stop at the first prefix whose global count is 1.',
    algorithm: [
      'First pass: for every word, for every prefix, pack characters into a rolling integer key with encode(prev, ch) = (prev << 5) + ch and increment prefixCount[key].',
      'Second pass: for each word, rebuild the same keys while appending characters to a StringBuilder.',
      'Stop when prefixCount[key] == 1 (unique) or when the last character is reached, then add that prefix to the result.',
      'Return the list of prefixes in the same order as the input words.',
    ],
    example: {
      input: 'arr = ["zebra", "dog", "duck", "dove"]',
      steps: [
        'Shared prefixes: "d" appears in dog/duck/dove (count 3); "do" appears in dog/dove (count 2); "du" only in duck (count 1).',
        'zebra → "z" is unique → "z".',
        'dog → "d" and "do" are shared; "dog" is unique → "dog".',
        'duck → "du" is unique → "du". dove → "dov" is the first unique prefix → "dov".',
      ],
      output: '["z", "dog", "du", "dov"]',
    },
    pitfalls: [
      'Always emit at least the full word when no shorter prefix is unique (duplicate words fall into this case).',
      'Count every proper prefix of every word in the first pass - skipping the last character leaves full-word uniqueness untracked.',
      'Result order must match input order, not sorted-dictionary order.',
      'This is the same idea as a frequency trie; the rolling key is only a compact map key for those trie paths.',
    ],
  },

  'maximum-reachable-index-difference': {
    intuition:
      'You may start only at an index containing a. Each jump moves right to the immediate next letter in the alphabet (a→b→c…). The goal is the largest endingIndex − startingIndex over any valid jump chain. While scanning left to right, keep the earliest start index that can reach each letter - when you see c, the best start for that chain is the same as for b one step earlier.',
    algorithm: [
      'Maintain minStart[26], filled with ∞, where minStart[c] is the smallest index that can start a valid chain ending at letter c.',
      'For each index i with character ch at position idx = ch − a:',
      '  • If idx == 0: set minStart[0] = min(minStart[0], i) (only a can start).',
      '  • Else if minStart[idx − 1] is known: set minStart[idx] = min(minStart[idx], minStart[idx − 1]) and update ans = max(ans, i − minStart[idx]).',
      'Return ans (stays −1 if no chain longer than a single a exists).',
    ],
    example: {
      input: 's = "abzc"',
      steps: [
        'i=0, a: minStart[a]=0, ans=0.',
        'i=1, b: minStart[b]=0, ans=max(0,1−0)=1.',
        'i=2, z: needs y - minStart[y] is unknown, skip.',
        'i=3, c: minStart[c]=0, ans=max(1,3−0)=3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Starting index must be a - do not treat every character as a valid start.',
      'Jumps require the exact next letter; skipping letters (a then c) is invalid.',
      'Propagate minStart[idx] from minStart[idx−1], not from the previous index in the string.',
      'Return −1 when no valid chain exists (e.g. string has no a).',
    ],
  },

  'minimum-deletions-to-make-sorted': {
    intuition:
      'To make the array sorted with the fewest deletions, keep the longest subsequence that is already non-decreasing and delete the rest. Minimum deletions = n − LIS length. Patience sorting builds that LIS length in O(n log n) by maintaining the smallest possible tail for every subsequence length.',
    algorithm: [
      'Maintain a list lis of tails: lis[len−1] is the smallest ending value of any non-decreasing subsequence of length len.',
      'For each num, binary-search the first position where lis[pos] ≥ num (strictly, first ≥ for non-decreasing).',
      'If pos is inside the list, replace lis[pos] = num; otherwise append num (new longest length).',
      'Return arr.length − lis.size().',
    ],
    example: {
      input: 'arr = [5, 3, 4, 2, 6]',
      steps: [
        '5 → lis = [5].',
        '3 → replace → [3].',
        '4 → append → [3, 4].',
        '2 → replace first → [2, 4]; 6 → append → [2, 4, 6].',
        'LIS length = 3 (e.g. 3,4,6); deletions = 5 − 3 = 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Use lower_bound (≥), not upper_bound (>), when equals are allowed in a non-decreasing sort.',
      'The tails array is not itself an LIS - only its length equals the LIS length.',
      'Empty array → 0 deletions.',
      'Already sorted → LIS = n → answer 0; strictly decreasing → LIS = 1 → answer n − 1.',
    ],
  },

  'check-preorder-of-bst': {
    intuition:
      'In BST preorder you go root → left → right. Once you leave a subtree for a right child, every later value must stay above that subtree’s root (the new lower bound). A decreasing stack of ancestors plus that lower bound detects any value that would illegally re-enter a finished left region.',
    algorithm: [
      'Initialize an empty stack and last = −∞ (lower bound for the next node).',
      'For each ele in the candidate preorder:',
      '  • While the stack top is < ele, pop it and set last to the popped value (leaving a left subtree).',
      '  • If ele < last, return false - value sits below the allowed lower bound.',
      '  • Push ele onto the stack.',
      'If the scan finishes without violations, return true.',
    ],
    example: {
      input: 'arr = [40, 30, 35, 80, 100]',
      steps: [
        'Push 40, then 30 (left of 40).',
        '35 > 30: pop 30, last = 30; push 35 (right of 30, still left of 40).',
        '80 > 35: pop 35 then 40, last = 40; push 80 (right of 40).',
        '100 > 80: pop 80, last = 80; push 100. No value fell below last → true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Update the lower bound only when popping smaller ancestors - that is when you move to a right subtree.',
      'A value smaller than last after those pops always means an invalid preorder.',
      'This assumes distinct keys (standard for this GFG statement).',
      'Empty or single-element arrays are valid BSTs.',
    ],
  },

  'construct-a-full-binary-tree': {
    intuition:
      'A general binary tree is not unique from preorder alone, but a full binary tree (0 or 2 children) is uniquely fixed by its preorder together with the preorder of its mirror. Mirror preorder visits root, then original right, then original left - so the next value in original pre (start of the left subtree) appears later in preMirror and splits that range into left and right subtrees.',
    algorithm: [
      'Map every preMirror value to its index for O(1) lookups.',
      'Recursively build with a shared preIndex into pre and a current [l, r] window in preMirror.',
      'Create the root from pre[preIndex++]. If the window is a single node (or pre is exhausted), return the leaf.',
      'Let idx = map[pre[preIndex]] - position of the upcoming left-subtree root inside preMirror.',
      'Build left on [idx, r] and right on [l+1, idx−1] (sides swapped relative to mirror order).',
      'Return the constructed root.',
    ],
    example: {
      input: 'pre = [1, 2, 4, 5, 3, 6, 7], preMirror = [1, 3, 7, 6, 2, 5, 4]',
      steps: [
        'Root = 1. Next pre value is 2, found at index 4 in preMirror.',
        'Left of 1 uses preMirror[4..6] = [2,5,4]; right uses preMirror[1..3] = [3,7,6].',
        'Recursing yields left subtree 2→(4,5) and right subtree 3→(6,7).',
      ],
      output: 'tree with root 1, left 2 (children 4,5), right 3 (children 6,7)',
    },
    pitfalls: [
      'Left/right ranges from preMirror are swapped versus original order - that is intentional for the mirror.',
      'preIndex must be shared across recursive calls (instance field or by-reference), not reset per call.',
      'Works only because the tree is full; a general binary tree would be ambiguous.',
      'Values are unique; the HashMap index lookup assumes no duplicates.',
    ],
  },

  'shortest-path-in-1-2-graph': {
    intuition:
      'Find the minimum-weight path from src to dest on an undirected graph whose edges weigh only 1 or 2. Non-negative weights make Dijkstra correct: always expand the unsettled node with the smallest known distance, and stop early when dest is dequeued.',
    algorithm: [
      'Build an undirected adjacency list from edges, storing (weight, neighbor) pairs.',
      'Initialize dist[src] = 0 and all other dist values to infinity; push (0, src) into a min-heap.',
      'While the heap is not empty, pop (d, u). If u is dest, return d.',
      'For each neighbor v with edge weight w, if d + w < dist[v], set dist[v] = d + w and push (dist[v], v).',
      'If the heap empties without reaching dest, return -1.',
    ],
    example: {
      input: 'V = 4, src = 0, dest = 3, edges = [[0,1,1],[0,2,2],[1,3,2],[2,3,1]]',
      steps: [
        'From 0, reach 1 at distance 1 and 2 at distance 2.',
        'Path 0 -> 1 -> 3 costs 1 + 2 = 3; path 0 -> 2 -> 3 costs 2 + 1 = 3.',
        'Dijkstra reports shortest distance 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Add both directions for undirected edges.',
      'Return -1 when dest is unreachable, not infinity.',
      'Early-return when dest is first polled - later heap entries cannot improve it with non-negative weights.',
      'Weights are only 1 or 2, so a 0-1 BFS / edge-split BFS can be O(V + E); Dijkstra is still correct and simpler.',
    ],
  },

  'split-array-into-minimum-subsets': {
    intuition:
      'Partition distinct positives into the fewest subsets where each subset is a run of consecutive integers. After sorting, consecutive numbers that belong together sit side by side, so each gap where arr[i] != arr[i-1] + 1 starts a new subset. The answer equals the number of such contiguous runs.',
    algorithm: [
      'Sort arr in non-decreasing order.',
      'Initialize count = 1 (at least one subset if the array is non-empty).',
      'For i from 1 to n-1: if arr[i] != arr[i-1] + 1, increment count.',
      'Return count.',
    ],
    example: {
      input: 'arr = [100, 56, 5, 6, 102, 58, 101, 57, 7, 103, 59]',
      steps: [
        'Sorted: [5,6,7,56,57,58,59,100,101,102,103].',
        'Breaks after 7 and after 59 (next is not previous + 1).',
        'Three runs: [5,6,7], [56..59], [100..103] -> answer 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Elements are distinct in the usual statement - duplicates would need a different rule.',
      'This counts subsets of consecutive values, not arbitrary subsequences with other constraints.',
      'Empty array edge case: the loop never runs; handle n = 0 if required by the judge.',
      'A hash-set approach also works in expected O(n): count values x where x-1 is absent.',
    ],
  },

  'maximum-subset-xor': {
    intuition:
      'The maximum XOR over any subset equals the maximum value obtainable from the linear XOR-span of the array. Gaussian elimination from the highest bit builds a basis: each bit that can still be introduced gets one pivot vector, and all other numbers lose that bit. Then greedily fold basis vectors into the answer whenever XOR increases it.',
    algorithm: [
      'Set index = 0. For bit = 31 down to 0:',
      '  Find the first arr[i] (i >= index) with that bit set; if none, continue.',
      '  Swap it into position index.',
      '  XOR arr[index] into every other element that still has that bit set.',
      '  Increment index (basis size).',
      'Initialize ans = 0. For each basis vector, set ans = max(ans, ans XOR vector).',
      'Return ans.',
    ],
    example: {
      input: 'arr = [2, 4, 5]',
      steps: [
        'Binary: 010, 100, 101.',
        'After elimination the basis can represent combinations whose XOR reaches 7 (2 XOR 5).',
        'Greedy pass yields ans = 7.',
      ],
      output: '7',
    },
    pitfalls: [
      'Process bits from high to low so the basis prioritizes higher bits.',
      'Empty subset XOR is 0, but the greedy max with non-empty options still covers the best non-empty subset when positives help.',
      'In-place XORs modify arr - that is intended for the basis construction.',
      'Do not confuse with maximum XOR of two numbers (that is a different trie problem).',
    ],
  },

  'subsets-with-products-of-distinct-primes': {
    intuition:
      'Count subsets whose product is square-free (a product of distinct primes), modulo 1e9+7. Values are only 1..30, so there are 10 primes and every valid number is a small bit mask of those primes. Numbers with a squared factor (4, 8, 9, 12, ...) cannot appear. Ones are free multipliers: each 1 may be taken or not without changing the product.',
    algorithm: [
      'Count frequency of each value in 1..30.',
      'For i = 2..30, factor using the 10 primes; if any prime repeats, mark invalid; else store the prime bit mask.',
      'dp[mask] = ways to form a non-empty prime usage mask (dp[0] = 1 for empty).',
      'For each valid i with freq[i] > 0: for every state m disjoint from mask[i], add dp[m] * freq[i] into next[m | mask[i]].',
      'Sum dp[1..1023], then multiply by 2^freq[1] for optional ones. Return modulo 1e9+7.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 4]',
      steps: [
        '4 is invalid (2^2). Valid numbers: 2 (mask bit0), 3 (bit1).',
        'Good subsets of {2,3}: {2}, {3}, {2,3}.',
        'Each can optionally include the single 1, doubling the count: 3 * 2 = 6.',
      ],
      output: '6',
    },
    pitfalls: [
      'Skip non-square-free numbers; their mask stays 0 and they must not enter DP.',
      'Ones are handled after DP - do not put 1 into the mask DP.',
      'Clone/update carefully so the same number type is not applied twice on overlapping states in one pass.',
      'Subtract or omit the empty subset; only non-empty good subsets count.',
      'Answer can be large - always take modulo 1e9+7.',
    ],
  },

  'max-after-m-range-increments': {
    intuition:
      'Start with an array of n zeros and apply m updates that add k[i] on every index in [a[i], b[i]]. Touching each range naively is too slow. A difference array marks +k at the start and -k just after the end so one prefix-sum pass materializes all final values and the maximum among them.',
    algorithm: [
      'Allocate diff of size n+1 initialized to 0.',
      'For each operation i: diff[a[i]] += k[i]; diff[b[i]+1] -= k[i].',
      'Scan i = 0..n-1: curr += diff[i]; track res = max(res, curr).',
      'Return res.',
    ],
    example: {
      input: 'n = 5, a = [0, 1], b = [2, 4], k = [100, 100]',
      steps: [
        'After marks: +100 at 0, -100 at 3; +100 at 1, -100 at 5.',
        'Prefix: 100, 200, 200, 100, 100.',
        'Maximum is 200.',
      ],
      output: '200',
    },
    pitfalls: [
      'Need size n+1 so the end+1 decrement is in bounds when b[i] = n-1.',
      'Only walk the first n positions when taking the prefix max - index n is a sentinel.',
      'Indices a[i], b[i] are 0-based inclusive ranges.',
      'Do not loop each range element-by-element - that is O(m*n) and will TLE.',
    ],
  },

  'sequences-where-adjacent-divide': {
    intuition:
      'Count sequences of length n with each value in 1..m such that every adjacent pair has one dividing the other. Build position by position: the state is how many slots are filled and what the previous value was. From a previous value, every compatible next choice extends a valid prefix; from sentinel 0 any first value is allowed.',
    algorithm: [
      'Memoize solve(len, last): number of ways to finish a sequence after placing len elements ending with last.',
      'Base: if len == n return 1 (one completed sequence).',
      'Otherwise try each i in 1..m; accept if last == 0 or i % last == 0 or last % i == 0.',
      'Sum recursive results and store in dp[len][last]. Call solve(0, 0) for the full answer.',
    ],
    example: {
      input: 'n = 3, m = 2',
      steps: [
        'Valid pairs among {1,2}: (1,1), (1,2), (2,1), (2,2) - all adjacent pairs divide.',
        'Every length-3 sequence over {1,2} works: 2^3 = 8.',
        'DP reaches the same count by extending prefixes under the divisibility rule.',
      ],
      output: '8',
    },
    pitfalls: [
      'Use last = 0 only as a start sentinel - it is not a real array value.',
      'Initialize the memo table to -1 so 0 ways are distinguishable from uncomputed.',
      'Check both directions: i divides last or last divides i.',
      'Naive m^n search without memo times out; state space is O(n*m) with O(m) work each.',
    ],
  },

  'max-sum-subarray-of-size-at-least-k': {
    intuition:
      'Find the maximum sum among contiguous subarrays whose length is at least k. Every candidate ending at i must include the last k elements ending at i. Prefill Kadane best-ending sums, then slide a window of size k and optionally glue on the best sum that ends just before the window when that helps.',
    algorithm: [
      'Build maxSum[i] = maximum subarray sum ending at i via Kadane.',
      'sum = arr[0..k-1]; ans = sum.',
      'For i = k..n-1: slide sum by +arr[i] - arr[i-k]; ans = max(ans, sum, sum + maxSum[i-k]).',
      'Return ans.',
    ],
    example: {
      input: 'arr = [1, -2, 2, -3], k = 2',
      steps: [
        'Exact windows of length 2: [1,-2]=-1, [-2,2]=0, [2,-3]=-1.',
        'Extend with Kadane prefixes where helpful: [1,-2,2] sums to 1.',
        'Best among length >= 2 is 1.',
      ],
      output: '1',
    },
    pitfalls: [
      'Plain Kadane alone is wrong - it can return a subarray shorter than k.',
      'Always compare both exact-k window and window plus maxSum[i-k].',
      'If maxSum[i-k] is negative, the exact-k candidate wins automatically.',
      'Array length is guaranteed >= k; still initialize ans from the first window.',
    ],
  },

  'pairs-with-less-than-k-diff': {
    intuition:
      'Count pairs of indices whose values differ by strictly less than k. After sorting, larger values sit to the right, so for each right endpoint the valid left partners form a contiguous prefix of the window ending at right. Maintain the leftmost index still within distance k-1 of arr[right] and add how many indices sit between left and right.',
    algorithm: [
      'If n < 2 return 0. Sort arr ascending.',
      'left = 0. For right = 1..n-1:',
      '  while arr[right] - arr[left] >= k: left++.',
      '  count += right - left.',
      'Return count.',
    ],
    example: {
      input: 'arr = [1, 10, 4, 2], k = 3',
      steps: [
        'Sorted: [1, 2, 4, 10].',
        'Pairs with diff < 3: (1,2) and (2,4). (1,4)=3 is not less than 3.',
        'Two-pointer total is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Difference must be strictly less than k - equality does not count.',
      'left only moves forward, so the scan after sorting is O(n).',
      'Count index pairs; after sorting this is value pairs at distinct positions.',
      'Return 0 immediately when fewer than two elements exist.',
    ],
  },

  'subarrays-with-sum-in-range': {
    intuition:
      'Count subarrays whose sum sits in [l, r]. With non-negative elements, sums <= X can be counted with a sliding window: for each right end, shrink the left until the window sum is at most X, then every start in [left, right] is valid. Inclusive range then equals count(sums <= r) minus count(sums <= l-1).',
    algorithm: [
      'Return solve(arr, r) - solve(arr, l - 1).',
      'solve(arr, x): if x < 0 return 0. Two pointers i,j with running sum s.',
      'For j = 0..n-1: add arr[j]; while s > x shrink from i; add (j - i + 1) to the answer.',
    ],
    example: {
      input: 'arr = [1, 2, 3], l = 2, r = 4',
      steps: [
        'sums <= 4: [1],[1,2],[2],[3],[1,2,3]? 6>4 so not - valid count is 4 ([1],[2],[3],[1,2]).',
        'sums <= 1: only [1] -> 1.',
        'Difference 4 - 1 = 3 covers [2],[1,2],[3].',
      ],
      output: '3',
    },
    pitfalls: [
      'This window assumes non-negative array values; negatives break monotonicity.',
      'Handle x < 0 in solve so l = 0 does not under-shrink.',
      'Add j - i + 1 before advancing j - count after an early j++ is an off-by-one.',
      'Empty or all-too-large cases correctly contribute 0 when the window collapses past j.',
    ],
  },

  'minimum-increment-or-double-operations-to-convert': {
    intuition:
      'Start from an all-zero array. You may add 1 to a single index or double every index at once. Doubles are shared across the array, so the needed double count is governed by the largest value, while each 1-bit in every number still needs its own increment. That yields sum(popcount(arr[i])) + floor(log2(max)).',
    algorithm: [
      'Scan the array: add Integer.bitCount(a) into incs; track maxi = max(arr).',
      'If maxi == 0 return 0.',
      'Return incs + 31 - Integer.numberOfLeadingZeros(maxi) (bit length of maxi equals floor(log2(maxi))+1; the formula matches the shared-double total).',
    ],
    example: {
      input: 'arr = [2, 3]',
      steps: [
        'popcount(2)+popcount(3) = 1+2 = 3 increments needed across bits.',
        'maxi = 3 -> floor(log2(3)) = 1 shared double.',
        'Total 4. Reverse check: [2,3] -1 -> [2,2]; /2 -> [1,1]; -1,-1 -> [0,0].',
      ],
      output: '4',
    },
    pitfalls: [
      'Double applies to the whole array - do not sum per-element double costs.',
      'Guard maxi == 0; numberOfLeadingZeros(0) is 32 and would undercount/overflow the formula.',
      'bitCount counts increments; leading-zero math encodes the shared doubles.',
      'Thinking only forward simulation also works but the closed form is O(n).',
    ],
  },

  'friends-pairing-problem': {
    intuition:
      'n friends can stay alone or pair up. Fix friend n: either alone, leaving f(n-1) ways for the others, or pair with one of the other n-1 friends, leaving f(n-2) ways for each choice. That recurrence builds every valid matching of singles and disjoint pairs.',
    algorithm: [
      'Base: f(0) = f(1) = 1 (empty or one person alone).',
      'For i = 2..n: f(i) = f(i-1) + (i-1) * f(i-2).',
      'Keep only prev = f(i-2) and curr = f(i-1); update in place and return curr.',
    ],
    example: {
      input: 'n = 3',
      steps: [
        'f(2) = f(1) + 1*f(0) = 1 + 1 = 2 (both alone, or the pair).',
        'f(3) = f(2) + 2*f(1) = 2 + 2 = 4.',
        'The four matchings: all single; pair (1,2); pair (1,3); pair (2,3).',
      ],
      output: '4',
    },
    pitfalls: [
      'Multiply by (i-1), not by i - friend i cannot pair with themselves.',
      'Some GFG variants ask for answer modulo 1e9+7; this form assumes the raw count fits the return type.',
      'f(0)=1 is the empty pairing convention needed by the recurrence.',
      'O(n) DP is enough; no need to memoize a tree of recursive calls.',
    ],
  },

  'min-edge-movements-to-connect-a-graph': {
    intuition:
      'Moving an edge removes it from one place and adds it between two components. Connecting c components needs c-1 bridges. If the graph has fewer than n-1 edges altogether, you cannot build a spanning tree no matter how you rearrange, so the answer is -1. Otherwise DFS (or Union-Find) counts components and returns components - 1.',
    algorithm: [
      'If edges.length < n - 1 return -1.',
      'Build an undirected adjacency list from edges.',
      'DFS/BFS from every unvisited node; each start increments the component count.',
      'Return componentCount - 1.',
    ],
    example: {
      input: 'n = 4, edges = [[0,1],[0,2],[1,2]]',
      steps: [
        '3 edges >= 4-1, so rearranging is possible.',
        'Components: {0,1,2} and {3} -> 2 components.',
        'Need 2 - 1 = 1 move to attach node 3.',
      ],
      output: '1',
    },
    pitfalls: [
      'Check the n-1 edge budget before counting components.',
      'Extra edges inside a component are the ones you "move" - you do not need to model the moves explicitly.',
      'Treat the graph as undirected when building adjacency.',
      'Isolated nodes each count as their own component.',
    ],
  },

  'largest-zigzag-sequence': {
    intuition:
      'In an n x n matrix, pick exactly one cell per row from top to bottom so consecutive picks never share a column, and maximize the sum. Ending a row in column j costs mat[i][j] plus the best previous-row total among all columns except j. Tracking the top two previous-row totals (and which column holds the best) turns each row into an O(n) update.',
    algorithm: [
      'dp[0][j] = mat[0][j] for every column j.',
      'For each row i = 1..n-1: scan dp[i-1] to find max1, max2, and col1 (column of max1).',
      'For each j: dp[i][j] = mat[i][j] + (j != col1 ? max1 : max2).',
      'Answer is the maximum value in dp[n-1].',
    ],
    example: {
      input: 'mat = [[4, 2, 1], [3, 9, 6], [1, 0, 5]]',
      steps: [
        'Row 0 seeds: 4, 2, 1.',
        'Row 1: best prior is 4 at col 0, second is 2 - so col 0 gets 3+2=5, col 1 gets 9+4=13, col 2 gets 6+4=10.',
        'Row 2: max prior 13 at col 1 - best path ends at 5 + 13 = 18 (columns 0 -> 1 -> 2: 4+9+5).',
      ],
      output: '18',
    },
    pitfalls: [
      'Adjacent rows cannot reuse the same column - that is the zigzag constraint.',
      'When the best previous column equals j, fall back to the second-best previous total.',
      'Naive per-cell scan of the previous row is O(n^3); top-two tracking keeps it O(n^2).',
      'Initialize max1/max2 carefully when all values could be zero or negative if constraints allow.',
    ],
  },

  'high-effort-vs-low-effort': {
    intuition:
      'Each day you may rest, do a low-effort task, or do a high-effort task. High effort is allowed only when the previous day was rest. Maximize total points over n days by remembering, for every day, the best future total after ending that day in rest, low, or high.',
    algorithm: [
      'dp[i][0] = best from day i onward if you rest on day i.',
      'dp[i][1] = best if you take low[i] on day i; dp[i][2] = best if you take high[i].',
      'Base on day n-1: rest = 0, low = low[n-1], high = high[n-1].',
      'For i = n-2..0: rest takes max of all next states; low/high take low[i]/high[i] plus max of next rest or low (next high is illegal).',
      'Answer is max(dp[0][0], dp[0][1], dp[0][2]).',
    ],
    example: {
      input: 'high = [3, 6, 8], low = [2, 3, 4]',
      steps: [
        'Day 2 base: rest 0, low 4, high 8.',
        'Day 1: high 6 + max(0,4) = 10; low 3 + max(0,4) = 7; rest 8.',
        'Day 0: high 3 + max(rest,low next) = 3+8 = 11; other options are not better.',
      ],
      output: '11',
    },
    pitfalls: [
      'High needs a rest day immediately before it - after low or high, the next day cannot be high.',
      'Rest is useful because it unlocks high the following day.',
      'Fill from the end; each state only depends on day i+1.',
      'Space can roll to O(1) with three previous variables if desired.',
    ],
  },

  'largest-odd-squares-with-limited-1s': {
    intuition:
      'Each query asks for the largest odd side-length square centered at (r, c) whose number of 1s is at most k. Odd side means equal radius left/right/up/down. Ones only grow as the radius grows, so the feasible radii form a prefix - binary search the largest radius that still stays within k after O(1) range sums from a 2D prefix table.',
    algorithm: [
      'Build psum where psum[i+1][j+1] stores the sum of mat[0..i][0..j].',
      'For each query (row, col): if mat[row][col] > k answer -1.',
      'Binary search radius mid in 0..maxFit; accept mid when squareOnes(row,col,mid) <= k.',
      'Return 2*bestRadius+1 for that query.',
    ],
    example: {
      input: 'mat = [[0,1,0],[1,1,1],[0,1,0]], queries = [[1,1]], k = 4',
      steps: [
        'Center (1,1) is 1 and <= 4, so side at least 1.',
        'Radius 1 covers the full 3x3 with five 1s > 4 - too big.',
        'Best radius 0 -> side 1.',
      ],
      output: '[1]',
    },
    pitfalls: [
      'Side length must stay odd and fully inside the matrix around the center.',
      'Binary search needs monotonicity - here mat is 0/1 so expanding never drops ones.',
      'Inclusive 2D prefix: use psum[r2+1][c2+1] - psum[r1][c2+1] - psum[r2+1][c1] + psum[r1][c1].',
      'Return -1 only when the 1x1 center itself exceeds k.',
    ],
  },

  'adventure-in-a-maze': {
    intuition:
      'From each cell you may move right (value 1), down (value 2), or either (value 3). Work backward from the exit: paths and best adventure for a cell depend only on the allowed neighbors that already know how to reach the destination. Rolling one previous row keeps O(n) memory while still filling every cell in O(n^2).',
    algorithm: [
      'paths[j] / best[j] mean ways and max path-sum from the cell below (then from the current row) to the exit.',
      'Seed the bottom-right: paths = 1, best = grid[n-1][n-1]. Fill the bottom row right-to-left using only right moves when allowed and the neighbor is reachable.',
      'For each row i from n-2 down to 0, build nextPaths / nextBest right-to-left.',
      'If value is 1 or 3 and the right cell has paths > 0: take its ways and add g to its best sum.',
      'If value is 2 or 3 and the down cell (old paths[j]) has paths > 0: add those ways (mod 1e9+7) and take max with g + down best.',
      'Swap to the new row arrays. Answer is [paths[0] % MOD, best[0]] from the start cell.',
    ],
    example: {
      input: 'grid = [[3, 2], [3, 1]]',
      steps: [
        'Exit (1,1) has 1 way and sum 1.',
        'Cell (1,0)=3 can go right: 1 way, sum 3+1=4. Cell (0,1)=2 can go down: 1 way, sum 2+1=3.',
        'Start (0,0)=3: right gives sum 3+3=6; down gives sum 3+4=7. Two ways, max adventure 7.',
      ],
      output: '[2, 7]',
    },
    pitfalls: [
      'A neighbor with 0 paths is unreachable - do not add its sum even if the move type allows it.',
      'Path count must use modulo 1e9+7; the adventure sum is not modded.',
      'Process right-to-left within a row so the right neighbor already holds the new-row values.',
      'Bottom-right is always reachable from itself (1 way) even if its value would not allow a further move.',
    ],
  },

  'longest-path-in-a-directed-acyclic-graph': {
    intuition:
      'Longest paths are NP-hard on general graphs, but a DAG has a topological order. Process vertices in that order and relax each outgoing edge by maximizing distance - the same idea as shortest paths on a DAG, with max instead of min. Unreachable nodes stay at INT_MIN (shown as INF by the driver).',
    algorithm: [
      'Build an adjacency list of (neighbor, weight) and in-degrees from edges.',
      'Kahn topological sort: queue all in-degree 0 nodes, peel edges, record order.',
      'dist[i] = INT_MIN for all i; dist[src] = 0.',
      'For each u in topo order with dist[u] reachable: for each edge u -> v with weight w, set dist[v] = max(dist[v], dist[u] + w).',
      'Return dist.',
    ],
    example: {
      input: 'V = 5, src = 1, edges = [[0,1,1],[0,2,2],[1,4,4],[3,2,-1],[4,2,3],[4,3,6]]',
      steps: [
        'dist starts as [INF, 0, INF, INF, INF].',
        'From 1 relax 1->4: dist[4]=4. From 4: dist[2]=7, dist[3]=10.',
        'From 3 relax 3->2: dist[2]=max(7, 10+(-1))=9. Vertex 0 stays INF.',
      ],
      output: '[INF, 0, 9, 10, 4]',
    },
    pitfalls: [
      'Do not run Dijkstra for longest paths - it assumes minimizing and positive weights.',
      'Only relax from nodes with a finite dist; otherwise you invent paths from nowhere.',
      'INT_MIN is the unreachable sentinel - the platform prints it as INF.',
      'Negative edge weights are fine on a DAG with this topo + relax method.',
    ],
  },

  'subset-sum-on-generated-sequence': {
    intuition:
      'Start with s on the paper; each next number is (current total) + arr[i]. That makes every new value at least the sum of all earlier ones, so the sequence is superincreasing-style and subset sum reduces to greedy from largest to smallest. Numbers grow exponentially, so only O(log x) terms matter. You can rebuild those terms from the final total while scanning arr backward instead of storing a list.',
    algorithm: [
      'If x == 0 return true (empty subset). If x == s return true. If x < s return false.',
      'total = s; for each a in arr, next = total + a; stop when next would exceed x; else total += next and count it.',
      'target = x. For i from last generated index down to 0: last = (total + arr[i]) / 2.',
      'If last <= target, subtract it from target (return true if target hits 0). Set total = (total - arr[i]) / 2.',
      'Finally return whether the remaining target equals s (take the initial number).',
    ],
    example: {
      input: 'arr = [1, 2], s = 3, x = 7',
      steps: [
        'Sequence: 3, then 3+1=4 (total 7), then 7+2=9 > 7 so stop. Numbers used: [3, 4].',
        'Greedy on 7: take 4, left 3; take 3, left 0.',
        'Possible.',
      ],
      output: 'true',
    },
    pitfalls: [
      'x == 0 must be true - do not reject it with an x < s check.',
      'Use long for totals; values roughly double each step and can overflow int.',
      'Stop generating when the next value would exceed x - later values only get larger.',
      'When reconstructing, last = (total + arr[i]) / 2 always divides evenly because total = 2*prev + arr[i].',
    ],
  },

  'numbers-without-d-as-digit': {
    intuition:
      'Count integers in 1..n whose decimal form never uses digit d. Brute force over n is too slow when n is large, so build the answer digit by digit (digit DP). States remember the position, whether we are still glued to the upper bound n (tight), and whether we have started the number yet so leading zeros are not treated as forbidden digit d until a real digit is placed.',
    algorithm: [
      'If n == 0 return 0. Convert n to a digit string and clear a memo[pos][tight][started].',
      'DFS(pos, tight, started): if pos reaches the end, return 1 if started else 0.',
      'Limit the current digit to digits[pos] when tight, else 9.',
      'For each digit 0..limit: if not started and digit is 0, continue with started=false (leading zero). Else if digit != d, continue with started=true.',
      'Memoize and return the count.',
    ],
    example: {
      input: 'n = 13, d = 1',
      steps: [
        'Valid numbers in 1..13 with no digit 1: 2,3,4,5,6,7,8,9.',
        '10,11,12,13 each contain digit 1 and are skipped.',
        'Answer is 8.',
      ],
      output: '8',
    },
    pitfalls: [
      'Leading zeros must not count as using digit d - keep a started flag.',
      'Reset memo for every query; states depend on the digit string of n.',
      'When digit == d and the number has started, skip that branch entirely.',
      'n == 0 is an empty range - return 0, not 1.',
    ],
  },

  'min-product-subset': {
    intuition:
      'A negative product is always smaller than a positive one, so use as many negatives as needed to make the sign negative while multiplying large magnitudes. That means: take the product of all non-zero elements when the negative count is odd; when it is even, drop the negative closest to zero (divide it out) so the sign flips. With no negatives, the minimum element wins (0 if a zero exists).',
    algorithm: [
      'Scan once: multiply all non-zeros into completeProduct, count negatives, track maxNeg (least-magnitude negative) and the overall min.',
      'If neg is odd, return completeProduct.',
      'If neg is 0, return min.',
      'Otherwise return completeProduct / maxNeg.',
    ],
    example: {
      input: 'arr = [4, -2, 5]',
      steps: [
        'One negative, non-zero product = 4*(-2)*5 = -40.',
        'Odd negatives -> answer is -40.',
      ],
      output: '-40',
    },
    pitfalls: [
      'Never multiply zeros into the running product - they only matter when no negative product is possible.',
      'For even negatives, remove maxNeg (closest to zero), not the most negative value.',
      'All-positive arrays: answer is the smallest element, not the full product.',
      'Single-element arrays are already the answer.',
    ],
  },

  'snake-and-ladder-problem': {
    intuition:
      'Each dice throw costs one move and can advance 1..6 cells, optionally followed by an instant snake or ladder jump. That is an unweighted shortest-path graph on cells 1..n^2, so BFS from 1 yields the minimum throws to reach n^2 (or -1 if unreachable).',
    algorithm: [
      'Build jump[1..n^2] from ladder/snake pairs (lad and sn store start,end alternating).',
      'BFS from cell 1 with a visited array; each queue layer is one dice throw.',
      'From curr, try curr+1..curr+6 within the board; if jump[next] is set, go to jump[next].',
      'When N = n*n is dequeued, return the current throw count.',
      'If the queue empties first, return -1.',
    ],
    example: {
      input: 'n = 6, ladders include 5->8 and 11->35, snakes include 17->4 (illustrative 6x6)',
      steps: [
        'One optimal path: 1 -dice4-> 5 -ladder-> 8 -dice3-> 11 -ladder-> 35 -dice1-> 36.',
        'BFS first reaches 36 after 3 throws.',
      ],
      output: '3',
    },
    pitfalls: [
      'Mark visited on the destination after applying the jump, not on the pre-jump cell alone.',
      'Do not move past n^2 - discard dice results that overshoot.',
      'Snakes and ladders are applied immediately; you do not roll again in the same throw.',
      'Return -1 when the last cell is unreachable (e.g. blocked by snakes).',
    ],
  },

  'secret-cipher': {
    intuition:
      'A * doubles the string decoded so far, so it can only replace a second copy of the current prefix. That is possible exactly when a prefix has even length and consists of an even number of copies of its smallest period. KMP LPS finds that period in linear time. Walking right-to-left greedily takes every such star (covering the largest repeating prefixes first) and yields the shortest encoding.',
    algorithm: [
      'Build the LPS array: lps[i] is the longest proper prefix that is also a suffix of s[0..i].',
      'Walk i from n-1 down to 1. Let len = i+1.',
      'If len is even, period = len - lps[i], and lps[i]*2 >= len, len % period == 0, and (len/period) is even: append * and jump to the first half (i = len/2 - 1).',
      'Otherwise append s[i] and decrement i.',
      'Append s[0], reverse the builder, and return it.',
    ],
    example: {
      input: 's = "ababcababcd"',
      steps: [
        'Prefix "ababcababc" (len 10) is two copies of "ababc", so replace the second half with *.',
        'Prefix "abab" is two copies of "ab", so another *.',
        'Remaining letters give ab*c*d, which decompresses back to the original.',
      ],
      output: 'ab*c*d',
    },
    pitfalls: [
      'Odd-length prefixes cannot split into two equal halves, so they never get a star at that index.',
      'lps[i]*2 >= len is not enough - the smallest period must also divide len with an even copy count.',
      'Process from the right so nested stars (as in z*z*z for zzzzzzz) stay shortest.',
      '* is cheaper than writing the second copy of letters, so take every valid star.',
    ],
  },

  'triplets-with-sum-in-range': {
    intuition:
      'The count in [l, r] is (triplets with sum <= r) minus (triplets with sum <= l-1). After sorting, fix arr[i] and scan the rest with two pointers: when arr[i]+arr[lo]+arr[hi] is small enough, every hi between lo+1 and the current hi also works, so add hi-lo at once. Two shrinking right pointers in one pass cover both bounds.',
    algorithm: [
      'Sort arr. atMostR = atMostLm1 = 0, lim = l-1.',
      'For i from 0 to n-3: if arr[i]+arr[i+1]+arr[i+2] > r, break (later mins only grow).',
      'hiR = hiL = n-1. For lo from i+1 to n-2: shrink hiR while the sum with arr[hiR] > r, shrink hiL while > lim.',
      'If hiR > lo, add hiR-lo to atMostR. Same for hiL and atMostLm1.',
      'Return atMostR - atMostLm1.',
    ],
    example: {
      input: 'arr = [8, 3, 5, 2], l = 7, r = 11',
      steps: [
        'Sorted: [2, 3, 5, 8].',
        'Only triplet with sum in [7, 11] is 2+3+5 = 10.',
        '2+3+8 = 13 and 3+5+8 = 16 are above 11.',
      ],
      output: '1',
    },
    pitfalls: [
      'Use long for three-way sums - values can be large enough to overflow int.',
      'The formula is <= r minus <= l-1, not < r minus < l.',
      'After sorting, arr[i]+arr[i+1]+arr[i+2] is non-decreasing in i, so you can stop once that min exceeds r.',
      'Count unordered index triples i < j < k, not permutations of the same three values.',
    ],
  },

  'node-and-ancestor-max-diff': {
    intuition:
      'You want the largest value of (ancestor.data - descendant.data) where the ancestor is above the descendant on the tree. For a fixed node, the best ancestor is the maximum value on the path from root to that node. Carry that max down in a pre-order DFS and update the answer at every non-root node.',
    algorithm: [
      'DFS(node, maxAnc): if node is null, return.',
      'If maxAnc is set, ans = max(ans, maxAnc - node.data).',
      'maxAnc = max(maxAnc, node.data).',
      'Recurse on left and right with the updated maxAnc.',
      'Start from root with no ancestor (sentinel) and return ans.',
    ],
    example: {
      input: 'root = 8, left=3 (1,6 with 4,7), right=10 (14 with 13)',
      steps: [
        'At node 1 the path max ancestor is 8, so 8-1=7.',
        'Other pairs like 8-3=5 or 3-7=-4 are smaller.',
        'Maximum ancestor minus descendant is 7.',
      ],
      output: '7',
    },
    pitfalls: [
      'GFG subtracts descendant from ancestor, not absolute difference - negative diffs are allowed but you take the max.',
      'The root has no ancestor, so skip updating ans there.',
      'Ancestor means any node on the path from root down, not only the parent.',
      'A single-node tree has no valid pair; handle if the platform allows it.',
    ],
  },

  'transform-string': {
    intuition:
      'You may only pick a character in s1 and move it to the front. That means any suffix of s2 that already appears in order as a subsequence of s1 can stay put - everything else has to be moved. First confirm the two strings are anagrams (otherwise impossible). Then walk both from the right: whenever s1 does not match the next needed s2 char, that s1 char will need a move later, so bump the cost and keep scanning left in s1 until the match lines up again.',
    algorithm: [
      'If lengths differ, return -1.',
      'Build a 256-slot frequency table: +1 for s1, -1 for s2. Any leftover non-zero means not anagrams -> -1.',
      'Set i = j = n-1 and ops = 0.',
      'While i >= 0: while s1[i] != s2[j], ops++, i--. When they match, step both left.',
      'Return ops.',
    ],
    example: {
      input: 's1 = "ABCD", s2 = "CBAD"',
      steps: [
        'Frequencies match, so a transform exists.',
        'From the right, D matches D. Then C vs A mismatch - skip C and B in s1 (2 moves) until A matches A.',
        'B matches B. Cost is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Always check anagrams first - unequal letter bags can never become each other under this operation.',
      'Scan from the right; a left-to-right greedy misses how move-to-front reshapes prefixes.',
      'Only count mismatches in s1 while hunting for s2[j] - do not move j until you have a match.',
      'Same length alone is not enough; character multisets must match too.',
    ],
  },

  'number-of-turns-in-binary-tree': {
    intuition:
      'A turn is a left-then-right (or right-then-left) change on the unique path between two nodes. That path always goes up to the LCA and then down. Count direction changes on each leg from the LCA. If the two nodes sit in different subtrees you also pay one extra turn at the LCA itself. If they line up with no change of direction, the platform wants -1 rather than 0.',
    algorithm: [
      'If first equals second, return -1.',
      'Find the LCA of first and second.',
      'DFS from the LCA: dir 0 at the start, 1 after a left edge, 2 after a right edge. When dir flips, bump the turn count for that walk.',
      'Record how many turns sit on the path to each target.',
      'If the LCA is one of the targets, return the other path\'s turns, or -1 when that value is 0. Otherwise return turnsP + turnsQ + 1.',
    ],
    example: {
      input: 'tree with LCA at 1, first = 2 on a left-left path, second = 3 on a right child',
      steps: [
        'Neither target is the LCA, so the path crosses from the left subtree to the right.',
        'The left leg may be straight (0 turns). The right leg is a single edge (0 turns).',
        'The switch at the LCA adds 1, so the answer is 1.',
      ],
      output: '1',
    },
    pitfalls: [
      'Do not count the first edge leaving the LCA as a turn - there is no previous direction yet.',
      'When one node is an ancestor of the other, the LCA is that ancestor; there is no extra +1 at the LCA.',
      'A path that never changes direction should return -1, not 0.',
      'Building two full L/R strings from the root works but uses extra memory; counting from the LCA is enough.',
    ],
  },

  'geek-in-a-maze': {
    intuition:
      'Geek may move up, down, left, or right, but only down and up are budgeted. A shortest path in "number of downs" lets you recover ups from geometry: net row change is downs minus ups, so ups = downs + (startRow - row). Left and right never cost a vertical move, so they should be processed before a down. That is 0-1 BFS: free edges to the front of the deque, down edges to the back.',
    algorithm: [
      'If the start cell is blocked, return 0.',
      'dist[i][j] = fewest downs to (i, j), start at 0, others infinity.',
      '0-1 BFS from (r, c). Neighbors that go down have cost 1; up, left, and right have cost 0.',
      'Relax a neighbor when dist[cur] + cost is strictly smaller. Push front on cost 0, back on cost 1.',
      'Count unblocked cells with dist != infinity, downs <= d, and downs + (r - i) <= u.',
    ],
    example: {
      input: 'start (0, 0), u = 1, d = 1, open 2x2 grid',
      steps: [
        '(0, 0) has downs = 0, ups = 0. Both budgets allow it.',
        'Right to (0, 1) is free: downs = 0, ups = 0.',
        'Down to (1, 0) costs 1: downs = 1, ups = 1 + 0 - 1 = 0.',
        'If d and u are at least 1, every open cell is reachable.',
      ],
      output: '4',
    },
    pitfalls: [
      'Do not run a normal queue BFS. A down-first path can mark a cell with too many downs before a free path arrives.',
      'Up is not free in the budget even though it is free in the BFS cost. Convert with ups = downs + r - i after the search.',
      'Blocked cells (\'#\') are never counted, including the start.',
      'Relax only on a strictly better downs count. Equal dist should not re-enqueue.',
    ],
  },

  'count-prefix-balanced-binary-strings': {
    intuition:
      'A prefix-balanced binary string with n zeros and n ones is a Dyck word: in every prefix the running balance never goes negative, and the whole string ends at zero. Those strings are counted by the Catalan number C_n = C(2n, n) / (n + 1). Work modulo 1e9+7 by multiplying (n+1) through (2n) in the numerator and (n+1)! in the denominator, then one modular inverse.',
    algorithm: [
      'Set numerator = 1 and denominator = n + 1.',
      'For i from 1 to n: numerator *= (n + i), denominator *= i, both mod 1e9+7.',
      'Return numerator * inv(denominator) mod 1e9+7, where inv is Fermat (p-2).',
    ],
    example: {
      input: 'n = 2',
      steps: [
        'C_2 = C(4, 2) / 3 = 6 / 3 = 2.',
        'The two strings are 0011 and 0101 in 0/1 form (or the matching bracket pairs).',
      ],
      output: '2',
    },
    pitfalls: [
      'Invert once: fold 1/(n+1) into (n+1)! instead of two separate Fermat calls.',
      'Multiply modulo the prime at every step so intermediate products stay in range of 64-bit.',
      'n = 0 is C_0 = 1 (empty product, denominator 1).',
      'This is not 2^n. Unrestricted binary strings overcount strings that go negative in prefix.',
    ],
  },

  'minimum-moves-to-sort-permutation': {
    intuition:
      'You may pick any value and move it somewhere else. The values you should leave alone are a longest stretch of consecutive numbers that already appear in increasing order in the array, such as 3 then 4 then 5 later on. Anything not on that stretch has to be moved, so the answer is n minus that length. Because arr is a permutation of 1..n, the stretch ending at x is just one more than the stretch ending at x-1 when x-1 showed up earlier.',
    algorithm: [
      'Let run[0..n] start at 0. best = 0.',
      'For each x in arr: run[x] = run[x-1] + 1. Update best if run[x] is larger.',
      'Return n - best.',
    ],
    example: {
      input: 'arr = [4, 1, 2, 5, 3]',
      steps: [
        '4 starts a run of 1. 1 starts a run of 1. 2 continues 1, run = 2.',
        '5 continues 4, run = 2. 3 continues 2, run = 3.',
        'Longest consecutive increasing run is 1, 2, 3. Moves = 5 - 3 = 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'This is not LIS of any increasing sequence. 1, 3, 5 is increasing but not consecutive, so it does not form one run.',
      'A HashMap is unnecessary. Indices 1..n fit in an int array.',
      'If x-1 has not been seen, run[x-1] is 0 and the run restarts at 1.',
      'Already sorted 1..n has best = n and needs 0 moves.',
    ],
  },

  'negative-weight-cycle': {
    intuition:
      'Dijkstra cannot handle negative edges. Bellman-Ford can: if you relax every edge V-1 times and one more relax still improves a distance, some path got shorter by looping, which means a negative cycle. Starting every distance at 0 is the same as adding a virtual source with weight-0 edges into all vertices, so every component is checked in one run.',
    algorithm: [
      'Allocate dist[0..V-1] = 0.',
      'For up to V-1 rounds: for each edge (u, v, w), if dist[u] + w < dist[v], set dist[v] = dist[u] + w. If a round changes nothing, stop early.',
      'Scan every edge once more. If any edge can still relax, return true.',
      'Otherwise return false.',
    ],
    example: {
      input: 'V = 3, edges = [[0,1,-1],[1,2,-2],[2,0,-3]]',
      steps: [
        'Round 1 can pull distances down along the triangle.',
        'After V-1 rounds, the same edges still improve a distance because the cycle weight is -6.',
        'The final scan reports a negative cycle.',
      ],
      output: 'true',
    },
    pitfalls: [
      'A DFS that checks path weight from the DFS root is not the cycle weight and misses finished components.',
      'Initialize all dist to 0 (or use an explicit super-source). Starting from one vertex alone misses cycles in other components.',
      'You need the extra V-th pass (or equivalent check). Stopping after V-1 rounds only is not enough to detect the cycle.',
      'Early exit when a round is idle is optional but correct; it does not replace the final negative-cycle check if updates happened.',
    ],
  },

  'largest-rectangle-with-column-swaps': {
    intuition:
      'You may reorder columns freely, so a solid rectangle of 1s is limited only by how many columns share a given streak of consecutive 1s ending at the current row. Treat each row as the bottom of a histogram: height[j] is the run of 1s in column j. For every possible minimum height h, the usable width is the number of columns with height at least h. The area is h times that width; take the maximum over rows and heights.',
    algorithm: [
      'Keep heights[0..m-1] for consecutive 1s ending at the current row.',
      'For each row i: set heights[j] = heights[j]+1 if mat[i][j] is 1, else 0.',
      'Count frequencies of heights in 0..n.',
      'Walk h from n down to 1, adding freq[h] into width (columns with height >= h). Update answer with h * width.',
      'Return the maximum area seen.',
    ],
    example: {
      input: 'mat = [[0,1,1],[1,1,0],[1,1,1]]',
      steps: [
        'After row 0, heights = [0,1,1]. Width for h=1 is 2, area = 2.',
        'After row 1, heights = [1,2,0]. Width for h=1 is 2, area = 2; for h=2 width = 1, area = 2.',
        'After row 2, heights = [2,3,1]. For h=1 width = 3 area = 3; h=2 width = 2 area = 4; h=3 width = 1 area = 3.',
        'Best area is 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Do not run the classic largest-rectangle-in-histogram stack on unsorted heights. Column swaps make any order legal, so sorting (or counting) is required.',
      'Heights reset to 0 on a 0 cell; they do not carry across zeros.',
      'Counting sort over 0..n is enough. A full comparison sort is slower and unnecessary.',
      'width after scanning down to h counts columns with height >= h, not only height exactly h.',
    ],
  },

  'minimum-cost-selection': {
    intuition:
      'Each row has three options and you cannot pick the same option as the previous row. That is the classic paint-house recurrence: the cheapest way to end row i on color j is mat[i][j] plus the better of the two costs from the other colors on row i-1. Only the previous row matters, so keep three rolling values.',
    algorithm: [
      'Set prev0, prev1, prev2 from the first row.',
      'For each later row i: curr0 = mat[i][0] + min(prev1, prev2), curr1 = mat[i][1] + min(prev0, prev2), curr2 = mat[i][2] + min(prev0, prev1).',
      'Shift curr into prev.',
      'Return min(prev0, prev1, prev2).',
    ],
    example: {
      input: 'mat = [[1,5,3],[2,9,4],[3,6,2]]',
      steps: [
        'Row 0 costs are 1, 5, 3.',
        'Row 1: color 0 costs 2+3=5, color 1 costs 9+1=10, color 2 costs 4+1=5.',
        'Row 2: best ends on color 0 with 3+4=7.',
      ],
      output: '7',
    },
    pitfalls: [
      'Each new color must differ from the previous row, not from its neighbors in the same row.',
      'Initialize from row 0 directly; there is no row -1.',
      'The answer is the minimum of the three final states, not any single column sum.',
      'Use long only if costs can overflow int; typical GFG constraints fit in int.',
    ],
  },

  'count-subsequences-divisible-by-n': {
    intuition:
      'Track how many non-empty subsequences form a number congruent to each residue mod n. Appending a digit d to a subsequence with residue r produces residue (10*r + d) mod n. You also always keep the option of not taking the digit, and of starting a brand-new one-digit subsequence. The answer is the count of residue 0.',
    algorithm: [
      'Let dp[r] be the number of subsequences with value ≡ r (mod n). Start with all zeros.',
      'For each digit d in s: copy dp into next (skip case).',
      'For every residue r with dp[r] > 0, add those ways to next[(10*r + d) % n].',
      'Add 1 to next[d % n] for the singleton subsequence made of this digit alone.',
      'Swap next into dp. After the last digit, return dp[0] mod 1e9+7.',
    ],
    example: {
      input: 's = "123", n = 3',
      steps: [
        'Digit 1: singleton residue 1. dp = [0,1,0].',
        'Digit 2: keep old, extend 1 to 12 ≡ 0, add singleton 2. dp = [1,1,1].',
        'Digit 3: extend each residue, add singleton 3 ≡ 0. Residue 0 ends with 3 ways: "12", "3", "123".',
      ],
      output: '3',
    },
    pitfalls: [
      'Do not count the empty subsequence. Start dp at zeros and only increment when a digit is taken.',
      'Use (10L * r + d) % n to avoid int overflow when multiplying residues.',
      'Copy the previous dp before extending; updating in place would reuse the same digit twice in one pass.',
      'Reuse two arrays and swap instead of cloning a fresh array on every character.',
    ],
  },

  'marks-from-ranks': {
    intuition:
      'The intervals are sorted and disjoint, so the valid marks form one increasing sequence without listing them. Interval i contributes r[i] - l[i] + 1 consecutive ranks. A prefix of those sizes tells you, for any rank, which interval it lands in. Once you have that interval, the mark is just an offset from the right (or left) endpoint.',
    algorithm: [
      'Build prefix[i] = total number of marks in intervals 0..i.',
      'For each query rank q, binary search the first i with prefix[i] >= q.',
      'The mark is r[i] - (prefix[i] - q), which is the q-th mark counted from the left of the merged sequence.',
      'Collect those marks in query order and return the list.',
    ],
    example: {
      input: 'l = [1, 8], r = [3, 10], rank = [1, 5, 4]',
      steps: [
        'Intervals [1,3] and [8,10] give 3 + 3 = 6 marks. prefix = [3, 6].',
        'Rank 1 sits in interval 0: mark = 3 - (3-1) = 1.',
        'Rank 5 sits in interval 1: mark = 10 - (6-5) = 9. Rank 4: mark = 10 - (6-4) = 8.',
      ],
      output: '[1, 9, 8]',
    },
    pitfalls: [
      'Do not expand every integer in each interval. Wide ranges make that time and memory blow up.',
      'Ranks are 1-based. Compare prefix against q, not q-1, when locating the interval.',
      'Use a long prefix if interval lengths can overflow int when summed.',
      'The leftover-list merge in the naive code is wrong when l and r are parallel interval endpoints, not two sorted streams.',
    ],
  },

  'minimum-cost-for-n-characters': {
    intuition:
      'You start from zero characters and want exactly n copies of the same letter. Each step you may insert one character for cost i, delete the last character for cost d, or copy everything on screen for cost c (doubling the length). The cheapest way to reach length x is either grow one by one from x-1, or build half (or nearly half) and copy, paying extra insert or delete when the copy overshoots on odd lengths.',
    algorithm: [
      'Let dp[0] = 0 and dp[x] = infinity for x > 0.',
      'For x from 1 to n: set dp[x] = dp[x-1] + i.',
      'If x is even: also try dp[x/2] + c.',
      'If x is odd: also try dp[x/2] + c + i (copy floor half then insert one) and dp[x/2 + 1] + c + d (copy ceil half then delete one).',
      'Return dp[n].',
    ],
    example: {
      input: 'n = 9, insert = 1, delete = 2, copy = 1',
      steps: [
        'Build 4 with cost 4, copy to 8 with +1, insert once to reach 9.',
        'That beats inserting all nine characters one by one.',
      ],
      output: '5',
    },
    pitfalls: [
      'Copy doubles the current string length. You cannot copy from a non-integer half without building it first.',
      'Odd lengths need both floor-half plus insert and ceil-half plus delete options.',
      'Deleting costs d, not i. Do not model delete as another insert.',
      'dp needs size n+1 because transitions read dp[x/2] and dp[x/2 + 1].',
    ],
  },

  'count-palindromic-strings-with-constraints': {
    intuition:
      'Count palindromic strings of every length from 1 through n that use only distinct letters, drawn from an alphabet of size k. A palindrome is fixed by its first half (and the middle letter when length is odd). Pick m distinct symbols for the mirrored pairs in order: that is P(k, m). For odd length 2m+1, the center must be a new symbol, giving k minus m choices.',
    algorithm: [
      'Let perm track P(k, m), starting at 1 for m = 0.',
      'For m from 0 while 2m <= n and m <= k: update perm when m > 0.',
      'If 2m+1 <= n, add perm * (k - m) for odd lengths.',
      'If m > 0 and 2m <= n, add perm for even lengths.',
      'Return the sum modulo 1e9+7.',
    ],
    example: {
      input: 'n = 3, k = 3',
      steps: [
        'm = 0: length 1 palindromes, 3 choices.',
        'm = 1: length 2 gives P(3,1) = 3; length 3 gives 3 * 2 = 6.',
        'Total 3 + 3 + 6 = 12.',
      ],
      output: '12',
    },
    pitfalls: [
      'Stop when m > k. Further terms are zero because you cannot pick m distinct symbols.',
      'Even length 2m uses perm at m, not perm at m-1.',
      'The center factor for odd length is (k - m), not k.',
      'Sum all valid lengths up to n, not only palindromes of length exactly n.',
    ],
  },

  'unoccupied-computers': {
    intuition:
      'Each uppercase letter appears exactly twice: first arrival, then departure. There are n computers. On first sight of a customer, seat them if a machine is free; otherwise they walk away. On second sight, they leave and free a seat only if they were seated. Count how many first visits happen when no computer is available.',
    algorithm: [
      'Keep state per letter: 0 absent, 1 inside without seat, 2 seated.',
      'Scan the string left to right.',
      'First visit: if a computer is free, take one and mark seated; else increment walkaways and mark waiting.',
      'Second visit: if seated, release a computer; reset state to absent.',
      'Return the walkaway count.',
    ],
    example: {
      input: 'n = 2, s = "ABACBE"',
      steps: [
        'A arrives and takes a seat (1 free left).',
        'B arrives and takes the last seat.',
        'C arrives with no seats and walks away.',
        'Later departures free machines for following arrivals.',
      ],
      output: '1',
    },
    pitfalls: [
      'Only decrement available computers when the departing customer was seated.',
      'Walkaways still need a second letter in the log; their state is waiting, not absent until leave.',
      'Use a byte or int state array, not ad hoc char markers that confuse arrival and departure.',
      'n is the computer count, not the string length.',
    ],
  },

  'max-adjacent-diffs-sum-with-1-replacements': {
    intuition:
      'Any entry may stay as written or become 1. The score is the sum of absolute gaps between neighbors. At each index only two ending values matter: the original number or 1. Remember the best score for each ending choice and extend both options from the previous index.',
    algorithm: [
      'If length is at most 1, return 0.',
      'Let dp0 be the best sum ending with arr[i] kept, and dp1 the best ending with 1.',
      'For each i from 1 to n-1, compute new dp0 from both previous states using |arr[i] - prev|.',
      'Compute new dp1 from previous kept using |1 - arr[i-1]|, and from previous 1 using 0.',
      'Return the max of the final dp0 and dp1.',
    ],
    example: {
      input: 'arr = [3, 2, 1, 4, 5]',
      steps: [
        'Replace some values with 1 to stretch large neighbors, for example [3, 1, 1, 4, 1].',
        'Gaps become 2 + 0 + 3 + 3 = 8.',
        'Rolling DP reaches the same maximum without enumerating every mask.',
      ],
      output: '8',
    },
    pitfalls: [
      'You may change any number of positions to 1, not only one position.',
      'Keep only the previous two scores. A full n by 2 table wastes space.',
      'When both ends are 1 the gap is 0, so the replace state carries dp1 forward unchanged.',
      'n = 1 has no adjacent pair, so answer 0.',
    ],
  },

  'bird-and-max-fruit-gathering': {
    intuition:
      'Trees sit in a circle and the bird walks m steps along neighbors. Each visit adds that tree value again, so m steps equal floor(m/n) full laps plus a leftover arc of length m % n. Full laps contribute the circle sum that many times. The leftover is the maximum sum of any contiguous circular window of that length.',
    algorithm: [
      'Build prefix sums of the fruit array.',
      'Add (m / n) * totalSum as the base from complete laps.',
      'Let rem = m % n. If rem is 0, return the base.',
      'For every start i, score the next rem trees, wrapping with prefix[n] - prefix[i] + prefix[extra] when needed.',
      'Return base plus the best rem window.',
    ],
    example: {
      input: 'arr = [7, 2, 1, 3, 4], m = 2',
      steps: [
        'No full lap. Check every length-2 arc.',
        'Linear arcs top out at 9. The wrap 4 + 7 = 11 is best.',
      ],
      output: '11',
    },
    pitfalls: [
      'Add the leftover window to the full-lap base. Taking max(base, window) drops fruits from complete circles.',
      'When rem = 0, do not invent an empty window; the answer is exactly the lap total.',
      'Wrapping arcs need the suffix from i plus a prefix of length rem - (n - i).',
      'If m is large, reduce with m / n and m % n instead of simulating every step.',
    ],
  },

  'longest-subsequence-with-adjacent-diff-as-1': {
    intuition:
      'Pick elements in input order, not by sorting. The last chosen value decides what can follow: only x-1 or x+1. Track the longest chain ending at each value. When you see x again, extend from the best neighbor length already stored.',
    algorithm: [
      'Let dp[v] be the longest valid subsequence that ends with value v.',
      'Scan the array left to right.',
      'For each x, set dp[x] = 1 + max(dp[x-1], dp[x+1]).',
      'Keep the global maximum length seen.',
      'Return that maximum.',
    ],
    example: {
      input: 'arr = [10, 9, 4, 5, 4, 8, 6]',
      steps: [
        'Chains grow at 10, 9, then around 4 and 5.',
        'Best length-3 paths include {10,9,8}, {4,5,4}, and {4,5,6}.',
        'No chain of length 4 is possible.',
      ],
      output: '3',
    },
    pitfalls: [
      'Subsequence order follows the array. You cannot reorder values freely.',
      'A value may appear many times; each visit can extend a longer neighbor chain.',
      'A direct table by value is faster than a hash map when values are dense.',
      'Guard x-1 and x+1 at the ends of the value range if 0 or the max can appear.',
    ],
  },

  'sum-of-pairwise-ands': {
    intuition:
      'Summing AND over all pairs looks quadratic, but each bit position contributes independently. Bit b appears in the final sum only when both numbers in a pair have that bit set. Count how many array values have bit b, then every pair among them adds 2^b.',
    algorithm: [
      'Initialize ans = 0.',
      'For each bit b from 0 to 30, count elements with that bit set.',
      'Pairs with both bits set: count * (count - 1) / 2.',
      'Add pairs * (1L << b) to ans.',
      'Return ans.',
    ],
    example: {
      input: 'arr = [5, 10, 15]',
      steps: [
        'Pairs: 5&10=0, 5&15=5, 10&15=10.',
        'Bit 0: two numbers set, one pair, adds 1.',
        'Bit 2 and bit 3 each add one pair worth 4 and 8.',
        'Total 0 + 5 + 10 = 15.',
      ],
      output: '15',
    },
    pitfalls: [
      'Use long for counts and the answer; pair products grow quickly.',
      'Check 31 bit positions for typical GFG int inputs.',
      'Do not enumerate all n choose 2 pairs when bit counting is enough.',
      'Each unordered pair i < j is counted once in the bit formula.',
    ],
  },

  'minimum-elements-outside-subsequences': {
    intuition:
      'Each array value may join a strictly increasing chain, a strictly decreasing chain, or stay unused. An element cannot sit in both chains. Track the last index placed on each chain and decide per position whether to skip or extend one chain while preserving strict order.',
    algorithm: [
      'DP state: minimum skipped count from idx with given incLast and decLast.',
      'Base at idx = n is 0 skipped.',
      'From idx backward: skip costs 1 + next[inc][dec].',
      'If arr[idx] beats the inc tail, try placing on inc with new tail idx.',
      'If arr[idx] is below the dec tail, try placing on dec similarly.',
      'Use two (n+1) by (n+1) layers and roll after each idx.',
    ],
    example: {
      input: 'arr = [1, 4, 2, 3, 3, 2, 4]',
      steps: [
        'One inc chain can be 1, 2, 3, 4 in order.',
        'One dec chain can be 4, 3, 2 using later values.',
        'Every element fits, so zero are left outside.',
      ],
      output: '0',
    },
    pitfalls: [
      'Strict inequalities: equal values cannot extend the same chain.',
      'Store last indices, not values, so transitions compare arr[idx] to arr[last].',
      'Shift -1 tails to index 0 in the table with last + 1.',
      'Time is O(n^3); rolling layers cut space from O(n^3) to O(n^2).',
    ],
  },

  'word-in-grid-all-occurrences': {
    intuition:
      'The word must appear in a straight line across 8 directions. Every grid cell can start a search, but only when it matches the first letter. From there, march with fixed row and column deltas until the word ends or a mismatch hits.',
    algorithm: [
      'Define 8 direction offset pairs.',
      'Scan every cell (i, j). Skip unless mat[i][j] equals word[0].',
      'For each direction, walk k steps comparing mat to word[k].',
      'On full match, append [i, j] and stop other directions for that cell.',
      'Return all starting coordinates found.',
    ],
    example: {
      input: 'grid with row abc, word = "abc"',
      steps: [
        'Cell (0,0) is a, matching the first letter.',
        'Direction right reads a, then b, then c.',
        'Add [0,0] once even if other dirs were possible.',
      ],
      output: '[[0,0]]',
    },
    pitfalls: [
      'Lines are straight; zig-zag paths are not allowed.',
      'List each starting coordinate once even if several directions work.',
      'Check bounds on every step, not only the first cell.',
      'Prune with the first character before trying all eight directions.',
    ],
  },

  'max-digit-sum-number-in-1-to-n': {
    intuition:
      'Digit sum grows when low digits become 9s. From n, the useful rivals are formed by cutting one digit by one and filling every digit to its right with 9. Compare those few candidates with n; take the largest digit sum, and on a tie take the bigger number.',
    algorithm: [
      'Start with result = n and maxSum = digitSum(n).',
      'Set temp = n and multiplier = 1.',
      'While temp is positive, build candidate = (temp - 1) * multiplier + (multiplier - 1).',
      'If its digit sum is better, or equal with a larger value, update result.',
      'Divide temp by 10 and multiply the multiplier by 10.',
      'Return result.',
    ],
    example: {
      input: 'n = 521',
      steps: [
        'Candidates include 521, 520, 519, and 499.',
        'Digit sums are 8, 7, 15, and 22.',
        '499 wins with the maximum digit sum.',
      ],
      output: '499',
    },
    pitfalls: [
      'Do not scan all of 1..n; only the digit-flip candidates matter.',
      'On equal digit sums, prefer the larger integer.',
      'Single-digit n is already optimal; return it immediately.',
      'The formula (temp - 1) * 10^k + (10^k - 1) writes all 9s on the right.',
    ],
  },

  'pairs-with-given-gcd-and-lcm': {
    intuition:
      'If gcd is x and lcm is y, then a*b = x*y and both a and b are multiples of x. Write a = x*v and b = x*w. Then v*w = y/x and gcd(v, w) must be 1. Counting ordered pairs (a, b) becomes counting ordered coprime factor pairs of n = y/x.',
    algorithm: [
      'If y is not divisible by x, return 0.',
      'Set n = y / x.',
      'For each factor i up to sqrt(n), let j = n / i.',
      'If gcd(i, j) is 1, add 2 for the ordered pair, or 1 when i equals j.',
      'Return the total.',
    ],
    example: {
      input: 'x = 2, y = 12',
      steps: [
        'n = 6. Coprime factor pairs are (1,6) and (2,3).',
        'They map to (2,12), (12,2), (4,6), and (6,4).',
        'Total ordered pairs: 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'LCM must be a multiple of GCD; otherwise the answer is 0.',
      'Count ordered pairs, so (a, b) and (b, a) both count when a differs from b.',
      'Only keep factor pairs that are coprime.',
      'Avoid scanning all values up to y; work on factors of y/x only.',
    ],
  },

  'values-with-equal-array-remainders': {
    intuition:
      'A modulus k gives the same remainder for every array value exactly when k divides every pairwise difference. Those differences are captured by the gcd of each value minus the minimum. Every positive divisor of that gcd is a valid k.',
    algorithm: [
      'Find the minimum value in the array.',
      'Compute g = gcd of all (arr[i] - min).',
      'If g is 0, every element is equal, so return -1.',
      'Count the positive divisors of g and return that count.',
    ],
    example: {
      input: 'arr = [2, 4, 6]',
      steps: [
        'min = 2, so differences are 0, 2, 4 and g = 2.',
        'Divisors of 2 are 1 and 2.',
        'Both leave remainder 0 for every element.',
      ],
      output: '2',
    },
    pitfalls: [
      'All equal elements mean infinitely many k; the problem asks for -1.',
      'Do not scan k up to max(arr); only divisors of g matter.',
      'g = 0 is the all-equal case, not a divisor to count.',
      'Use long when checking i * i <= g to avoid overflow.',
    ],
  },

  'max-product-subsequence-of-size-k': {
    intuition:
      'After sorting, the best size-k product comes from extremes: large positives on the right and large-magnitude negatives on the left. For even counts, greedily take the better end pair each time. Odd k needs one extra positive (or the least-bad negatives if everything is non-positive).',
    algorithm: [
      'Sort the array ascending.',
      'If k equals n, multiply everything.',
      'If the max is non-positive and k is odd, multiply the k rightmost values.',
      'If k is odd otherwise, take the largest value and reduce k by one.',
      'While k remains, compare the product of the two leftmost vs two rightmost and keep the larger pair.',
    ],
    example: {
      input: 'arr = [-4, -2, 3, 5], k = 3',
      steps: [
        'Odd k: take 5 first, then need two more.',
        'Left pair (-4)*(-2)=8 beats right pair of what remains.',
        'Product is 5 * 8 = 40.',
      ],
      output: '40',
    },
    pitfalls: [
      'Two negatives can beat two positives; always compare pair products.',
      'All-negative odd k must stay negative, so prefer smaller absolute values.',
      'Use long for intermediate products before casting back.',
      'Sorting is required; order in the original array does not matter for subsequences here.',
    ],
  },

  'party-in-town': {
    intuition:
      'Pick one house so the farthest other house is as close as possible. On a tree that value is the radius, which equals ceil(diameter / 2). Find the diameter with two BFS passes from a farthest-node endpoint.',
    algorithm: [
      'BFS from house 0 to find a farthest node A.',
      'BFS from A to find the farthest distance; that length is the diameter.',
      'Return (diameter + 1) / 2.',
    ],
    example: {
      input: 'tree path of 4 edges (diameter 4)',
      steps: [
        'First BFS reaches one end of the path.',
        'Second BFS measures diameter 4.',
        'Best party house sits near the middle with max distance 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Adjacency entries may be 1-based house numbers; convert before indexing.',
      'Do not BFS from every house; two passes already give the diameter.',
      'Use integer (d + 1) / 2 for ceil(d / 2).',
      'The graph is a tree, so distances are unique paths.',
    ],
  },

  'shortest-safe-route-in-grid': {
    intuition:
      'Cross from the left column to the right while avoiding landmines and any cell next to a mine. Mark unsafe cells first, then multi-source BFS from every safe left-edge cell. The first time the right edge is reached is the shortest path length.',
    algorithm: [
      'Initialize every cell as safe.',
      'For each landmine, mark it and its four neighbors unsafe.',
      'Enqueue all safe cells in column 0 and mark them visited.',
      'BFS in four directions through safe unvisited cells.',
      'When a cell in the last column is dequeued, return the current distance.',
      'If the queue empties first, return -1.',
    ],
    example: {
      input: 'grid with a clear corridor from left to right around mines',
      steps: [
        'Mine neighbors become blocked.',
        'BFS expands from every open left cell.',
        'First hit on the right column gives the minimum steps.',
      ],
      output: 'path length or -1',
    },
    pitfalls: [
      'Adjacent to a mine is unsafe even if the cell itself is not a mine.',
      'Diagonal moves are not allowed.',
      'Distance usually counts cells on the path, starting at 1 on the left column.',
      'Mark visited on enqueue to avoid duplicate queue entries.',
    ],
  },

  'visit-leaves-with-budget': {
    intuition:
      'Visiting a leaf costs its level, with the root at level 1. To maximize how many leaves you can afford, always buy the cheapest ones first. Level order traversal already meets leaves in nondecreasing cost order, so a BFS can take them greedily without sorting.',
    algorithm: [
      'If the tree is empty, return 0.',
      'BFS from the root, tracking the current level.',
      'When a leaf appears, if its level exceeds the remaining budget, stop and return the count so far.',
      'Otherwise subtract the level from the budget and increment the count.',
      'Enqueue children of non-leaf nodes and advance the level after each wave.',
      'Return the count when the queue is empty or the budget is spent.',
    ],
    example: {
      input: 'budget 8, leaves at levels 3, 3, and 4',
      steps: [
        'BFS reaches the two level-3 leaves first and spends 6.',
        'The next leaf costs 4, which is more than the remaining 2, so stop.',
        'Two leaves were taken.',
      ],
      output: '2',
    },
    pitfalls: [
      'Root level must be 1, not 0.',
      'Internal nodes have no visit cost; only leaves do.',
      'Stop as soon as the next leaf is too expensive; deeper leaves only cost more.',
      'Same-level leaves share one cost, so order among them does not matter.',
    ],
  },

  'dominant-pairs': {
    intuition:
      'A dominant pair mixes one value from the left half with one from the right half so the left value is at least five times the right. After sorting each half, larger left values only unlock more right partners, so a single advancing pointer counts them all.',
    algorithm: [
      'Let mid = n / 2 and sort arr[0..mid) and arr[mid..n) ascending.',
      'Start right at mid.',
      'For each left index from 0 to mid-1, advance right while arr[left] >= 5 * arr[right].',
      'Add (right - mid) to the answer; those right positions all work with the current left.',
      'Return the total count.',
    ],
    example: {
      input: 'arr = [10, 5, 2, 1] so halves [10,5] and [2,1]',
      steps: [
        'After sorting halves stay [5,10] and [1,2].',
        'left = 5 reaches both rights because 5 >= 5*1 and 5 >= 5*2 is false only for 2 after 1 counts.',
        'left = 10 covers both rights, adding the running total of valid partners.',
      ],
      output: '3',
    },
    pitfalls: [
      'Only cross-half pairs count; indices must keep i < n/2 and j >= n/2.',
      'Multiply with 64-bit values so 5 * arr[j] does not overflow.',
      'Sorting each half separately is fine because relative order inside a half does not matter for the count.',
      'The right pointer never moves backward; restarting it would waste work.',
    ],
  },

  'min-edge-reversals-for-path': {
    intuition:
      'To go from src to dst you may keep an edge as written or flip it. Keeping costs nothing and flipping costs one, so the fewest flips is a shortest path on a graph whose edges only weigh 0 or 1.',
    algorithm: [
      'For every original directed edge u to v, add u to v with weight 0 and v to u with weight 1.',
      'Run 0-1 BFS from src using a deque.',
      'When relaxing a neighbor with weight 0, push it to the front; with weight 1, push it to the back.',
      'If dst is reached, return its distance.',
      'If the deque empties first, return -1.',
    ],
    example: {
      input: 'edges force one reverse on the only route from src to dst',
      steps: [
        'Forward edges stay free to traverse.',
        'The missing forward hop is taken as a reverse of cost 1.',
        '0-1 BFS reports distance 1.',
      ],
      output: '1',
    },
    pitfalls: [
      'Do not use a general Dijkstra heap; 0-1 BFS is enough and faster.',
      'Nodes may be 1-indexed up to n; size arrays accordingly.',
      'Unreachable destinations must return -1, not a sentinel distance.',
      'Pushing the wrong end of the deque breaks the nondecreasing distance order.',
    ],
  },

  'minimum-absolute-difference-in-bst': {
    intuition:
      'Inorder traversal of a BST visits values in sorted order. The smallest absolute gap in a sorted list always sits between two neighbors, so you only need consecutive inorder values.',
    algorithm: [
      'Walk the tree inorder with a recursive DFS.',
      'Keep the previously visited value, initially unset.',
      'At each node after the left subtree, if a previous value exists, update the answer with node.data minus previous.',
      'Set previous to the current node value and recurse on the right subtree.',
      'Return the running minimum after the traversal finishes.',
    ],
    example: {
      input: 'BST inorder sequence 1, 3, 6',
      steps: [
        'Gap 3-1 equals 2.',
        'Gap 6-3 equals 3.',
        'The minimum is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Do not compare non-adjacent values; sorted order makes that unnecessary.',
      'Skip the first node when updating because it has no previous neighbor.',
      'Storing the full inorder list wastes space; one previous integer is enough.',
      'Because inorder is nondecreasing, subtraction without abs is safe for the gap.',
    ],
  },

  'min-cost-to-make-two-strings-identical': {
    intuition:
      'You may only delete characters, each with a fixed cost per string. Characters that stay must form a common subsequence, so the cheapest plan keeps a longest common subsequence and deletes everything else.',
    algorithm: [
      'If needed, swap the strings so the shorter one sizes the DP row.',
      'Compute LCS length with two rolling arrays using the standard match or max skip recurrence.',
      'Let L be the LCS length after the DP finishes.',
      'Return (n - L) * costS1 + (m - L) * costS2.',
    ],
    example: {
      input: 's1 = "abcd", s2 = "acdb", costS1 = 10, costS2 = 20',
      steps: [
        'An LCS such as "acd" has length 3.',
        'Delete one character from s1 and one from s2.',
        'Cost is 10 + 20 = 30.',
      ],
      output: '30',
    },
    pitfalls: [
      'You cannot insert or substitute; only deletions are allowed.',
      'Keeping any common subsequence works correctly, but a longest one minimizes deletions.',
      'Swap costs when you swap strings so each cost stays attached to its string.',
      'Rolling-row DP must not reuse a cell before the previous-row diagonal value is read.',
    ],
  },

  'largest-subsquare-surrounded-by-x': {
    intuition:
      'Only the border of the square must be X. Precompute how far consecutive X runs stretch left and up into each cell, then for every bottom-right corner test shrinking side lengths until the left and top borders also qualify.',
    algorithm: [
      'Build hor[i][j] as consecutive X ending at (i, j) from the left.',
      'Build ver[i][j] as consecutive X ending at (i, j) from above.',
      'Scan cells from bottom-right toward top-left.',
      'Let size start at min(hor[i][j], ver[i][j]) and decrease while larger than the best answer.',
      'Accept size when ver[i][j-size+1] and hor[i-size+1][j] are both at least size.',
      'Return the best accepted side length.',
    ],
    example: {
      input: 'matrix with an X-bordered 2x2 square and a larger open region',
      steps: [
        'Prefix counts show solid bottom and right borders at a candidate corner.',
        'Checking the opposite borders confirms side length 2.',
        'Larger candidates fail a border check, so the answer stays 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'This is not the filled maximal-square DP; interior cells may be O.',
      'Stop shrinking once size is not better than the current best.',
      'Reset consecutive counts when an O breaks a run.',
      'Indices j-size+1 and i-size+1 must stay inside the matrix, which follows from size <= hor/ver.',
    ],
  },

  'check-level-anagrams-in-binary-trees': {
    intuition:
      'Two trees are level-anagrams when every corresponding level holds the same multiset of values. Breadth-first search visits levels in order; comparing frequency maps per level is enough and avoids sorting.',
    algorithm: [
      'Return true if both roots are null, false if exactly one is null.',
      'BFS both trees with queues of equal starting size.',
      'For each level, if queue sizes differ, return false.',
      'Poll paired nodes: add +1 for tree1 values and -1 for tree2 values in one map.',
      'Enqueue children from both nodes.',
      'If any frequency is nonzero after the level, return false.',
      'After the first queue empties, return whether the second queue is also empty.',
    ],
    example: {
      input: 'same values per level, possibly different child order',
      steps: [
        'Level 0 values match.',
        'Level 1 multisets match after counting.',
        'All later levels agree, so the answer is true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Structure can differ; only the multiset per level matters.',
      'Unequal level widths mean the trees are not level-anagrams.',
      'Sorting each level works but is slower than counting.',
      'Empty trees are anagrams of each other; one empty and one nonempty is not.',
    ],
  },

  'longest-matching-in-dictionary-with-removals': {
    intuition:
      'A dictionary word survives deletions from s exactly when it is a subsequence. Among those, you want the longest word, and if several share that length, the lexicographically smallest. Precomputing where each letter sits in s lets every character of a word jump to its next match with binary search.',
    algorithm: [
      'Build 26 lists of indices, one per lowercase letter, by scanning s once.',
      'Walk the dictionary while remembering the best word so far.',
      'Skip a word shorter than the best, or the same length and not strictly smaller in dictionary order.',
      'Match the word left to right: binary search the next index strictly after the previous match.',
      'If every character finds such an index, replace the best word.',
      'Return the best word, or an empty string when nothing matched.',
    ],
    example: {
      input: 's = "abpcplea", dictionary = ["ale","apple","monkey","plea"]',
      steps: [
        'ale matches at positions of a, l, and e.',
        'apple is longer and also matches, so it replaces ale.',
        'monkey fails because m never appears, and plea is shorter than apple.',
      ],
      output: '"apple"',
    },
    pitfalls: [
      'Order of characters must be preserved; this is a subsequence, not an anagram.',
      'Equal lengths must compare the whole word, not only the first letter.',
      'The next match index must be strictly greater than the previous one.',
      'Words that cannot beat the current best should be skipped before searching.',
    ],
  },

  'pyramid-array-with-reduce-operations': {
    intuition:
      'You may only decrease stone heights. A pyramid of height h uses the stones 1, 2, ..., h, ..., 2, 1, which sum to h times h. Paying for every removed unit is the same as maximizing the stones you keep, so the cheapest pyramid is the tallest one the row can support.',
    algorithm: [
      'Scan from the right. The tallest rise ending at i is min(arr[i], the next rise plus 1), and the last cell is at most 1.',
      'Scan from the left with a running height that follows the same rule.',
      'At each index the feasible peak is the minimum of the left height and the right height.',
      'Track the maximum of peak times peak while summing the original array.',
      'Return the array sum minus that maximum kept sum.',
    ],
    example: {
      input: 'arr = [1, 5, 1]',
      steps: [
        'The middle can rise to 2 from both sides, and the ends stay at 1.',
        'A height-2 pyramid keeps 4 stones.',
        'The original sum is 7, so 3 units are reduced.',
      ],
      output: '3',
    },
    pitfalls: [
      'Heights can only decrease, never increase past arr[i].',
      'A peak of height h needs h cells on each side, counting the peak once, which the plus-one growth already enforces.',
      'The kept sum of a valid pyramid is h times h, not the triangular number h(h+1)/2.',
      'Use 64-bit arithmetic for the array sum and for h times h.',
    ],
  },

  'maximum-height-disc-stack': {
    intuition:
      'A disc can sit on another only when both its radius and its height are strictly smaller. Sorting by radius turns the radius rule into the scan order, and sorting equal radii by descending height keeps those discs from stacking on each other. What remains is a weighted increasing subsequence on height.',
    algorithm: [
      'Pair each radius with its height.',
      'Sort by radius ascending, and by height descending when radii are equal.',
      'Compress the distinct heights into ranks for a Fenwick tree of maximums.',
      'For each disc in sorted order, query the best stack among strictly smaller heights.',
      'The candidate height is that best stack plus the current height.',
      'Write the candidate back at this height rank and keep the global maximum.',
    ],
    example: {
      input: 'r = [5,7,3], h = [6,5,4]',
      steps: [
        'Sorted by radius, the discs are (3,4), then (5,6), then (7,5).',
        '(5,6) extends (3,4) because both dimensions grow, for a total of 10.',
        '(7,5) cannot extend that stack because its height is not larger than 6.',
      ],
      output: '10',
    },
    pitfalls: [
      'Both radius and height must be strictly smaller, not merely one of them.',
      'Equal radii must be ordered by descending height so they do not chain.',
      'Query one rank below the current height so equal heights do not stack.',
      'Compress heights before indexing the tree; raw heights may be far larger than n.',
    ],
  },

  'box-stacking': {
    intuition:
      'Any side of a box can be its height, and a box may sit on another only when both base sides are strictly smaller. Generating the three rotations and sorting them by base length turns the search into a weighted increasing subsequence: each rotation extends the best earlier rotation that can support it.',
    algorithm: [
      'For each box, create three rotations and store the base so width is at most length.',
      'Sort rotations by length descending.',
      'Let dp[i] start as the height of rotation i.',
      'For every earlier rotation j, if both of its base sides are strictly larger, set dp[i] to the max of dp[i] and dp[j] plus the height of i.',
      'Return the largest dp value.',
    ],
    example: {
      input: 'height = [4,1,4,10], width = [6,2,5,12], length = [7,3,6,32]',
      steps: [
        'Each box contributes three possible bases.',
        'A decreasing chain of bases can place several rotations in one stack.',
        'The tallest such chain has height 60.',
      ],
      output: '60',
    },
    pitfalls: [
      'Both base sides must be strictly smaller. A larger area is not enough.',
      'Equal bases cannot stack, so one copy of a rotation is enough.',
      'Sort by one base side so a valid support always appears earlier in the list.',
      'The answer is the tallest dp value, not the sum of every rotation.',
    ],
  },

  'minimum-cost-pizza-selection': {
    intuition:
      'You may buy any number of small, medium, and large pizzas, and you only need the total area to reach x. That is an unbounded knapsack: the cheapest way to make each exact area is the cheapest way to make a smaller area plus one more pizza. Extra area past x never helps, because every price is positive.',
    algorithm: [
      'Drop a pizza when another one has at least as much area and a better price.',
      'Let dp[i] be the minimum cost of exactly area i, with dp[0] = 0.',
      'The table runs through x + maxSize - 1, the farthest one last pizza can overshoot.',
      'From each reachable area below x, try each remaining pizza and relax the next area.',
      'When an area is at least x, record its cost and do not buy anything more from there.',
      'Return the smallest recorded cost.',
    ],
    example: {
      input: 'x = 5, areas 2, 3, 4 with costs 3, 4, 5',
      steps: [
        'One medium pizza and one small pizza cover area 5 for cost 7.',
        'Two medium pizzas cover area 6 for cost 8.',
        'One large pizza is only area 4, so it still needs another pizza.',
      ],
      output: '7',
    },
    pitfalls: [
      'The target is at least x, so a little extra area can be cheaper than an exact fit.',
      'Do not keep buying after the area already reaches x.',
      'Skip unreachable areas instead of adding a cost onto an infinite sentinel.',
      'A larger pizza with a lower or equal price makes the smaller one useless.',
    ],
  },

  'longest-colored-path': {
    intuition:
      'The tree nodes are colored red or blue, and a valid path is either one color the whole way or a single red stretch joined to a single blue stretch. Nodes of the same color that stay connected through that color form a tree of their own. Inside a tree, two breadth first searches from the ends of a diameter give every node its longest same color distance. A red blue edge can then attach those two arms. The answer is the number of nodes on the best path.',
    algorithm: [
      'Build the undirected tree. Edge endpoints in the input are 1 indexed, so subtract one before linking them.',
      'Explore each same color component on its own. A search from any node finds one end of that component, and a second search from that end finds the other end together with the distances to it.',
      'A third search from the opposite end fills the remaining distances. Each node keeps the larger of the two, which is how far it can reach while staying on its own color.',
      'The one color answer for the component is one more than the distance between the two ends, because the score counts nodes.',
      'For every edge whose endpoints have different colors, add the two same color reaches and then add two for the endpoints of that edge. Keep the maximum.',
    ],
    example: {
      input: 's = "RBBRR", edges = [[1,2],[2,3],[2,4],[4,5]]',
      steps: [
        'Node 1 is red. Nodes 2 and 3 are blue. Nodes 4 and 5 are red.',
        'The longest blue path is nodes 3 and 2. The longest all red path is nodes 4 and 5.',
        'The edge between 2 and 4 joins those arms into the path 3, 2, 4, 5.',
      ],
      output: '4',
    },
    pitfalls: [
      'The score counts nodes. An edge distance of d covers d + 1 nodes.',
      'A path may change color only once. Red, then blue, then red is two changes and is not allowed.',
      'Same color nodes in different parts of the tree are separate components when no same color edge connects them.',
      'Edges are 1 indexed. Using them as array indexes without subtracting one walks off the color string.',
    ],
  },

  'range-gcd-queries': {
    intuition:
      'Each query either replaces one array value or asks for the GCD of a contiguous segment. A segment tree keeps the GCD of every half of the array, so a point change touches only the nodes above that index and a range read merges a few of those nodes. The GCD of a number with 0 is the number itself, which makes 0 a safe empty result. The moment a running GCD becomes 1, the rest of the range cannot change it.',
    algorithm: [
      'Place the array in the leaves of a tree of size 2n and fill every parent with the GCD of its two children.',
      'On an update, write the new value into the leaf. Walk toward the root and stop when a parent GCD stays the same, because every ancestor above it stays the same too.',
      'On a range query, cover the inclusive segment with a logarithmic number of nodes and combine their GCDs.',
      'If the running GCD becomes 1, return 1 immediately.',
      'Append each query answer and return the list.',
    ],
    example: {
      input: 'arr = [2,4,6,8], queries = [[0,0,3],[1,2,9],[0,1,3],[0,0,1]]',
      steps: [
        'The GCD of the whole array is 2.',
        'Index 2 changes from 6 to 9, so the array is 2, 4, 9, 8.',
        'The GCD from index 1 through 3 is 1.',
        'The GCD of the first two values is still 2.',
      ],
      output: '[2, 1, 2]',
    },
    pitfalls: [
      'A prefix structure can keep sums because subtraction reverses them. GCD has no such inverse, so a range that is not a prefix needs a segment tree.',
      'Query type 0 reads a range. Query type 1 writes one index.',
      'The query bounds are inclusive. A half open loop must add one to the right end before it starts.',
      'An update that does not change a parent GCD can stop. Ancestors above an unchanged node cannot change either.',
    ],
  },

  'min-steps-by-knight': {
    intuition:
      'Every knight move costs the same, so the fewest moves is a shortest path in an unweighted graph whose nodes are the board squares. A breadth first search from the knight reaches squares in order of distance, one level per move. The first time a move lands on the target, that level is the answer. The board edges and corners change distances, so a formula for an unbounded board does not work here.',
    algorithm: [
      'Convert both positions from 1 indexed to 0 indexed. If they are the same square, return 0.',
      'Store each square as one number, row times n plus column, in a flat array queue. Mark the starting square as seen.',
      'Process the queue one level at a time. For each square, try the eight knight moves and skip any that leave the board.',
      'If a move lands on the target, return the current level. Otherwise queue unseen squares and mark them as seen.',
      'If the queue empties first, the target cannot be reached, so return -1.',
    ],
    example: {
      input: 'knightPos = [4,5], targetPos = [1,1], n = 6',
      steps: [
        'The first move reaches squares such as (2,4).',
        'The second move reaches (3,2) from (2,4).',
        'The third move goes from (3,2) to (1,1), which is the target.',
      ],
      output: '3',
    },
    pitfalls: [
      'The input positions are 1 indexed. Subtract one before using them as indexes.',
      'Some squares on tiny boards are unreachable, such as the center of a 3 by 3 board. The search must return -1 there.',
      'Mark squares as seen when they are queued. Marking them only when they are removed can add the same square many times.',
      'Creating a new object for every square slows the search. One number per square in an array is enough.',
    ],
  },

  'ways-to-reach-origin': {
    intuition:
      'From (x, y) each move reduces x by one or y by one, and the walk ends at the origin. Every route therefore uses exactly x moves of one kind and y moves of the other, just in a different order. Counting routes is the same as choosing which of the x + y moves are the x moves, which is the binomial coefficient C(x + y, x). Computing that one number replaces filling a whole table.',
    algorithm: [
      'Let n = x + y and k = min(x, y), since C(n, x) equals C(n, y) and the smaller side needs fewer steps.',
      'Multiply the k numerator terms n minus k plus 1 up to n, reducing modulo 1e9+7 after each step.',
      'Multiply 1 through k into a denominator the same way.',
      'The modulus is prime, so the denominator inverse is its power MOD minus 2 by fast exponentiation.',
      'Return the numerator times that inverse, reduced modulo 1e9+7.',
    ],
    example: {
      input: 'x = 3, y = 6',
      steps: [
        'There are 9 moves in total and 3 of them reduce x.',
        'The numerator is 7 times 8 times 9, which is 504. The denominator is 1 times 2 times 3, which is 6.',
        '504 divided by 6 gives 84 routes.',
      ],
      output: '84',
    },
    pitfalls: [
      'Division does not work directly under a modulus. Multiply by the modular inverse instead.',
      'Take the remainder after every multiplication, or the product overflows a long.',
      'When x or y is 0 there is exactly one route, and the loop runs zero times to give 1.',
      'Filling an x by y table also works but costs quadratic time and memory for the same number.',
    ],
  },

  'minimum-time-to-finish-project': {
    intuition:
      'Tasks run in parallel unless a dependency forces an order, so the project takes as long as the slowest chain of dependent tasks. A task can start only after all its prerequisites finish, which means its finish time is its own duration plus the latest finish among those prerequisites. Processing tasks in topological order guarantees every prerequisite is final before it is used. If the dependencies form a cycle, some tasks never become free and the project cannot finish.',
    algorithm: [
      'Count the indegree of each task and group outgoing edges into flat arrays so each task lists the tasks that wait on it.',
      'Set each finish time to the task duration and queue every task with indegree 0.',
      'Pop a task and update the answer with its finish time.',
      'For each waiting task, set its finish time to the larger of its current value and this finish plus its own duration. Lower its indegree and queue it when that reaches 0.',
      'If fewer than n tasks were processed, return -1. Otherwise return the largest finish time.',
    ],
    example: {
      input: 'duration = [3,2,5], dependencies = [[0,2],[1,2]]',
      steps: [
        'Tasks 0 and 1 have no prerequisites, so they finish at 3 and 2.',
        'Task 2 waits for both, so it starts at 3 and finishes at 3 + 5 = 8.',
        'Every task was processed, so there is no cycle.',
      ],
      output: '8',
    },
    pitfalls: [
      'Independent tasks overlap. Adding every duration together overstates the time.',
      'A task finish time must use the maximum over all prerequisites, not just the last one processed.',
      'A cycle leaves some tasks with indegree above 0 forever. Check the processed count before returning.',
      'A list of boxed integers for every task is slower than one shared edge array indexed by start offsets.',
    ],
  },

  'lexicographically-smallest-rotation': {
    intuition:
      'Checking every rotation against every other takes quadratic time. Instead, keep two candidate starting positions and compare the rotations that begin there one character at a time. When they first differ after k equal characters, the candidate with the larger character loses, and so does every start up to k positions after it, because each of those rotations would lose the same comparison. Every comparison either extends a match or discards at least one start, so the whole search is linear.',
    algorithm: [
      'Copy the string into a character array and set i = 0, j = 1, k = 0.',
      'While i, j, and k are all below n, compare the characters at i + k and j + k, wrapping past the end by subtracting n.',
      'If they are equal, increase k.',
      'If the character at i is larger, move i forward by k + 1. Otherwise move j forward by k + 1. If the two starts collide, move j one more step. Reset k to 0.',
      'The smaller of i and j is the start of the smallest rotation. Copy the suffix from there, then the prefix before it.',
    ],
    example: {
      input: 's = "bca"',
      steps: [
        'Start 0 reads b and start 1 reads c. b is smaller, so j moves to 2.',
        'Start 0 reads b and start 2 reads a. a is smaller, so i moves to 1.',
        'Start 1 reads c and start 2 reads a. i moves to 2, collides with j, and j moves to 3, which ends the loop.',
      ],
      output: '"abc"',
    },
    pitfalls: [
      'After a mismatch, skip k + 1 positions, not just one. That jump is what keeps the algorithm linear.',
      'If both pointers land on the same start, separate them, or every later comparison matches itself.',
      'A string of repeated characters lets k reach n. The loop must stop there and still return the rotation at start 0.',
      'Wrap indices with one subtraction. Each index is below 2n, so a modulo on every step is unnecessary.',
    ],
  },

  'coils-in-matrix': {
    intuition:
      'The matrix is filled in row order, so the value at row r and column c is r times 4n plus c plus 1, and nothing has to be built. Every ring splits into two halves: down the left column then along the bottom, and up the right column then back along the top. The coils take those halves in turns from ring to ring. The second half of each ring is the first half rotated 180 degrees, which means the second coil is simply 16n squared plus 1 minus each entry of the first.',
    algorithm: [
      'Let size be 4n and walk the rings from the outside in.',
      'On an even ring, coil 1 goes down the left column, then right along the bottom row, stopping before the corner.',
      'On an odd ring, coil 1 goes up the right column, then left along the top row, stopping before the corner.',
      'Compute each value from its row and column instead of reading a stored matrix.',
      'Build coil 2 by replacing every value v of coil 1 with 16n squared plus 1 minus v.',
    ],
    example: {
      input: 'n = 1',
      steps: [
        'The outer ring is even, so coil 1 reads 1, 5, 9, 13 down the left and then 14, 15 along the bottom.',
        'The inner ring is odd, so coil 1 reads 11 and then 7 up its right column.',
        'Coil 2 subtracts each value from 17, giving 16, 12, 8, 4, 3, 2, 6, 10.',
      ],
      output: '[[1,5,9,13,14,15,11,7],[16,12,8,4,3,2,6,10]]',
    },
    pitfalls: [
      'Each half ring stops one cell before the next corner, or the two coils share a corner cell.',
      'The coils swap which half they take on every ring, so check the ring parity.',
      'Building the full 4n by 4n matrix uses 16n squared extra cells that the row and column formula makes unnecessary.',
      'Walking both coils separately doubles the work. The 180 degree symmetry gives the second coil from the first.',
    ],
  },

  'perimeter-of-shapes-in-binary-matrix': {
    intuition:
      'Each 1-cell on its own has four sides. When two 1-cells touch along a side, that side is inside the shape, so it disappears from both cells and the total drops by two. The answer is four times the number of 1-cells minus two times the number of touching pairs. Counting only the neighbor above and the neighbor to the left visits every touching pair exactly once, so one scan of the grid is enough and no flood fill is needed.',
    algorithm: [
      'Start the perimeter at 0 and scan every cell row by row.',
      'Skip any cell that is not 1.',
      'For a 1-cell, add 4.',
      'If the cell above is also 1, subtract 2. If the cell to the left is also 1, subtract 2.',
      'Return the total after the scan.',
    ],
    example: {
      input: 'mat = [[0,1,0,0,0],[1,1,1,0,0],[1,0,0,0,0]]',
      steps: [
        'There are five 1-cells, which gives 20 sides.',
        'The cells touch in four places: the top cell with the center below it, the center with its left and right neighbors, and the left cell with the one below it.',
        'Each touching pair removes 2, so the perimeter is 20 minus 8.',
      ],
      output: '12',
    },
    pitfalls: [
      'Check only up and left. Checking all four directions counts each shared side twice.',
      'Separate shapes do not need separate handling, because the formula adds up every shape at once.',
      'A recursive flood fill can overflow the stack on a large connected shape.',
      'Marking visited cells by overwriting the input changes the caller matrix. The counting pass leaves it alone.',
    ],
  },

  'your-social-network': {
    intuition:
      'Each user from 2 to n points to one friend with a smaller number, so the links form a tree rooted at user 1. The users reachable from i are exactly the friends along the chain from i down to 1, and the distance is the number of links taken. Because every link goes to a smaller number, the chain is already in decreasing order. Writing it from the back of a small array gives increasing order with no sort, and the total work matches the size of the output.',
    algorithm: [
      'Compute the depth of every user in one pass. User 1 has depth 0, and user i has the depth of its friend plus one.',
      'The sum of all depths is the number of output rows, so presize the result list to it.',
      'For each user i, follow the friend links depth[i] times, writing each reached user into a scratch array from the last slot toward the first.',
      'Read the scratch array from the front. The user at position k is at distance depth[i] minus k, so append the row [i, user, distance].',
      'Box every number from 0 to n once and reuse those objects for every row.',
    ],
    example: {
      input: 'arr = [1,1,2]',
      steps: [
        'User 2 follows user 1 and user 3 follows user 1, so each gives one row with distance 1.',
        'User 4 follows user 2, which follows user 1. The chain is 2 then 1.',
        'Reversed, user 4 reaches 1 at distance 2 and 2 at distance 1.',
      ],
      output: '[[2,1,1],[3,1,1],[4,1,2],[4,2,1]]',
    },
    pitfalls: [
      'Rows for one user must list the reached users in increasing order. Reversing the chain gives that without sorting.',
      'The friend of user i is arr[i minus 2], because the array starts at user 2.',
      'A long single chain produces about n squared over 2 rows. That is the output size, so no method can avoid it.',
      'Boxing the same small range of numbers for every row creates many objects. A shared array of boxed values avoids that.',
    ],
  },

  'longest-increasing-path-in-matrix': {
    intuition:
      'Draw an arrow from each cell to every neighbor with a strictly larger value. Values only go up along arrows, so the arrows can never loop back, and the grid becomes a directed acyclic graph. The longest increasing path is the longest chain of arrows. Peeling that graph in layers finds it without recursion: cells with no smaller neighbor form the first layer, removing them frees the next layer, and the number of layers is the answer.',
    algorithm: [
      'For each cell, count how many neighbors are strictly smaller. Queue every cell whose count is 0.',
      'Process the queue one layer at a time and count the layers.',
      'For each cell removed, look at every strictly larger neighbor and lower its count.',
      'When a count reaches 0, every smaller neighbor has been removed, so queue that cell for the next layer.',
      'Return the number of layers processed.',
    ],
    example: {
      input: 'matrix = [[1,2,9],[5,3,8],[4,6,7]]',
      steps: [
        'Cells 1 and 4 have no smaller neighbor, so they form the first layer.',
        'Along the longest chain, each later layer frees the next value: 2, then 3, then 6, then 7, then 8, then 9.',
        'The path 1, 2, 3, 6, 7, 8, 9 spans seven layers.',
      ],
      output: '7',
    },
    pitfalls: [
      'Use strictly larger values. Equal neighbors do not extend an increasing path.',
      'A recursive search with memoization is also linear, but a long snake shaped path can overflow the stack.',
      'Count layers, not cells. Many cells can share a layer.',
      'Searching from every cell without memoization repeats the same work and can take exponential time.',
    ],
  },

  'max-path-sum-between-two-leaves': {
    intuition:
      'Any path between two leaves turns around at exactly one node, and that node must have both a left and a right child. So for every node it is enough to know the best sum of a path going down from it to a leaf. A node with two children joins its best left and best right downward paths into a leaf to leaf candidate. A node with one child is not a leaf, so its downward path must continue through that child even when the sum gets worse.',
    algorithm: [
      'Return -1 for an empty tree.',
      'List the nodes in level order and remember each child position. Every parent appears before its children.',
      'Walk that list backwards. A leaf has a downward sum equal to its value.',
      'A node with two children updates the answer with its value plus both children sums, and its downward sum is its value plus the larger child sum.',
      'A node with one child has a downward sum of its value plus that child sum.',
      'If no node had two children, there are fewer than two leaves, so return -1. Otherwise return the best candidate.',
    ],
    example: {
      input: 'root = [3,4,5,-10,4]',
      steps: [
        'The leaves -10, 4, and 5 return their own values.',
        'Node 4 joins -10 and 4 for a candidate of -2, and passes up 4 + 4 = 8.',
        'Node 3 joins 8 and 5 for a candidate of 16, which is the best leaf to leaf path 4, 4, 3, 5.',
      ],
      output: '16',
    },
    pitfalls: [
      'A root with only one child is not a leaf. Treating it as one allows paths that the problem does not count.',
      'A node with one child must pass through it. Taking 0 for the missing side would end a path at a node that is not a leaf.',
      'Values can be negative, so start the best candidate at the smallest integer rather than 0.',
      'A recursive post order walk can overflow the stack on a skewed tree. Walking the level order list backwards avoids recursion.',
    ],
  },

  'maximum-frequency-with-k-increments': {
    intuition:
      'Increments only raise values, so the target value should be one that already exists, and the cheapest numbers to raise are the ones just below it. After sorting, those numbers form a window that ends at the target. Making the whole window equal to its right end costs the right value times the window size minus the window sum. A sliding window keeps that cost within k, and because only the best size matters, the window never needs to shrink.',
    algorithm: [
      'Sort the array.',
      'Move the right end forward one element at a time and add it to the window sum.',
      'If the right value times the window size minus the sum is more than k, drop the leftmost element so the window slides forward without shrinking.',
      'Use a long for the cost, because the product can exceed the int range.',
      'Return the array length minus the final left index, which is the largest window that ever fit.',
    ],
    example: {
      input: 'arr = [1,4,8,13], k = 5',
      steps: [
        'Raising 4 to 8 costs 4, so the window 4, 8 fits with size 2.',
        'Adding 13 would cost 13 times 3 minus 25, which is 14, too much.',
        'The window 8, 13 costs 5 and also has size 2, and no window of size 3 fits.',
      ],
      output: '2',
    },
    pitfalls: [
      'Only increments are allowed, so raise smaller numbers toward the largest one in the window.',
      'Compute the cost with a long. A large value times a large window can overflow an int.',
      'The window size never goes down, so the final size is the answer and no separate maximum is needed.',
      'Sorting dominates the running time. The window itself takes linear time.',
    ],
  },

  'minimum-operations-to-reach-n': {
    intuition:
      'Starting from 0, the allowed moves are adding 1 or doubling. Thinking backwards from n is easier: an odd number can only come from adding 1, and an even number is best reached by doubling half of it. Each set bit of n therefore costs one addition, and each step from the top bit down costs one doubling. The answer is the number of set bits plus the bit length minus one, and both counts are single instructions in Java.',
    algorithm: [
      'If n is 0, no operations are needed.',
      'Count the set bits of n with Integer.bitCount.',
      'Find the bit length minus one as 31 minus the number of leading zeros.',
      'Return the sum of those two values.',
    ],
    example: {
      input: 'n = 7',
      steps: [
        'In binary, 7 is 111, which has three set bits and a length of three.',
        'The moves are 0 to 1, double to 2, add to 3, double to 6, and add to 7.',
        'That is three additions plus two doublings, for five operations.',
      ],
      output: '5',
    },
    pitfalls: [
      'The first move from 0 must be an addition, because doubling 0 stays at 0.',
      'Subtracting when n is odd and halving when it is even is the same greedy rule, but it loops once per bit.',
      'A power of two needs one addition and then only doublings.',
      'Use the built in bit functions instead of a loop to get constant time.',
    ],
  },

  'balancing-with-distinct-powers': {
    intuition:
      'Each weight a to the power i can be left out, put on the pan opposite b, or put on the same pan as b. So b must be a sum of powers of a with coefficients of minus one, zero, or one. Reading b in base a from the lowest digit decides each power in turn. A remainder of 0 leaves that power unused, a remainder of 1 places it opposite b, and a remainder of a minus 1 places it beside b and carries one into the next power. Any other remainder cannot be fixed.',
    algorithm: [
      'Copy b into a long so the carry step cannot overflow.',
      'While the value is positive, take its remainder modulo a.',
      'For remainder 0, divide by a. For remainder 1, subtract 1 and divide.',
      'For remainder a minus 1, add 1 and divide. That weight sits on the same pan as b.',
      'For any other remainder, return false. When the value reaches 0, return true.',
    ],
    example: {
      input: 'a = 3, b = 7',
      steps: [
        '7 leaves remainder 1, so weight 1 goes opposite b and the value becomes 2.',
        '2 leaves remainder 2, which is a minus 1, so weight 3 goes beside b and the value becomes 1.',
        '1 leaves remainder 1, so weight 9 goes opposite b. That balances because 7 plus 3 equals 9 plus 1.',
      ],
      output: 'true',
    },
    pitfalls: [
      'A remainder of 1 and a remainder of a minus 1 coincide when a is 2. Either branch works there.',
      'The carry adds 1 before dividing. With an int, b equal to the largest int wraps negative and gives a wrong answer.',
      'Each power may be used only once, so a remainder between 2 and a minus 2 makes the answer false.',
      'The loop runs once per base a digit, so it takes logarithmic time.',
    ],
  },

  'sort-two-parts-sorted': {
    intuition:
      'The array is made of two parts that are each already sorted, so sorting from scratch throws that order away. The first place where a value is smaller than the one before it marks where the second part begins. From there, this is the merge step of merge sort. Only one part needs a spare copy, so copying the shorter one keeps the extra memory small. The direction of the merge decides which part must be copied: filling from the front is safe when the left part is in the buffer, and filling from the back is safe when the right part is.',
    algorithm: [
      'Scan forward while each value is at least the one before it. The index where this stops is mid, the start of the second part.',
      'If the scan reached the end, the array is already sorted, so return.',
      'If the left part is no longer than the right, copy it into a buffer. Merge the buffer with the right part from the front, writing at index 0 upward, and finish by copying any leftover buffer values.',
      'Otherwise copy the right part into a buffer. Merge the left part with the buffer from the back, writing at the last index downward, and finish by copying any leftover buffer values.',
      'Leftover values still sitting in the array are already in their final places, so they need no copy.',
    ],
    example: {
      input: 'arr = [2,3,8,-1,7,10]',
      steps: [
        'The order drops between 8 and -1, so the parts are 2, 3, 8 and -1, 7, 10.',
        'Both parts have length 3, so the left part goes into the buffer and the merge runs from the front.',
        'Picking the smaller head each time writes -1, 2, 3, 7, and 8. The value 10 is already in the last slot.',
      ],
      output: '[-1,2,3,7,8,10]',
    },
    pitfalls: [
      'Calling a full sort ignores the two sorted parts and costs n log n time instead of linear time.',
      'Merging from the front with the right part in the buffer can overwrite left values before they are read. Match the merge direction to the copied part.',
      'Use a strict drop to find the split. Equal neighbors belong to the same sorted part.',
      'If there is no drop at all, return early rather than merging an empty part.',
    ],
  },

  'minimum-squares-with-full-cuts': {
    intuition:
      'Every cut must run straight across the whole current piece, from one edge to the opposite edge. On an n by m rectangle with n at most m, the only cut that frees a square takes an n by n square off the long side. Doing that as often as it fits removes m / n squares and leaves an n by (m mod n) rectangle. That is one step of the Euclidean algorithm for the GCD, so the total number of squares is the sum of the quotients it produces.',
    algorithm: [
      'Start the count at 0.',
      'While both sides are positive, swap them if needed so n is the shorter side.',
      'Add m / n to the count, since that many n by n squares come off the long side.',
      'Replace m with m mod n, the strip left over after those cuts.',
      'When one side reaches 0, the rectangle is fully cut. Return the count.',
    ],
    example: {
      input: 'n = 4, m = 11',
      steps: [
        '11 / 4 gives two 4 by 4 squares, leaving a 4 by 3 rectangle.',
        '4 / 3 gives one 3 by 3 square, leaving a 3 by 1 rectangle.',
        '3 / 1 gives three 1 by 1 squares and the rectangle is gone.',
        'The total is 2 + 1 + 3.',
      ],
      output: '6',
    },
    pitfalls: [
      'Subtracting one square per loop is the same idea, but it takes m / n steps instead of one division.',
      'Make sure the shorter side is the divisor on every step, or the quotient becomes 0 and nothing is cut.',
      'Full cuts mean you cannot carve a large square out of the middle, so the general tiling answer does not apply.',
      'The count never exceeds the longer side, so an int is enough.',
    ],
  },

  'adding-ones': {
    intuition:
      'The array starts as n zeros, and each update k adds 1 to every position from k to the end. Applying every update directly could touch almost the whole array each time. Instead, each update only records where its range starts. The final value at a position is the number of updates whose start is at or before it, which is a prefix sum of those marks. Because that running count can only grow, neighboring positions often share the same value, and the same boxed number can be reused for all of them.',
    algorithm: [
      'Create a count array of size n. For each update k, increment index k - 1.',
      'Presize the result list to n.',
      'Walk the positions from left to right, adding each mark to a running count.',
      'When the count changes, box the new value once. Append the current boxed value at every position.',
      'Return the list.',
    ],
    example: {
      input: 'n = 4, updates = [1,1,2,3]',
      steps: [
        'The marks are 2 at index 0, 1 at index 1, and 1 at index 2.',
        'The running count becomes 2, then 3, then 4.',
        'The last position adds nothing new and keeps 4.',
      ],
      output: '[2, 3, 4, 4]',
    },
    pitfalls: [
      'Updates are 1 based, so update k marks index k - 1.',
      'Adding 1 to every position for every update takes n times q time and is too slow for large inputs.',
      'The range always runs to the end of the array, so no end marker is needed.',
      'Boxed Integer values above 127 are new objects each time, so reusing one for a run of equal counts saves allocations.',
    ],
  },

  'roll-characters-of-string': {
    intuition:
      'A roll of r moves each of the first r characters one letter forward, with z wrapping around to a. Doing each roll directly could touch most of the string every time. The key question for one character is only how many rolls reach it. Character i is reached by every roll with r larger than i, so the count is a suffix sum. Mark each roll at its last index, sweep from the right while adding the marks, and that running total is exactly the shift for each character.',
    algorithm: [
      'Create a count array of size n. For each roll r above 0, increment index r - 1.',
      'Copy the string into a character array and set a running total to 0.',
      'Walk from the last index to the first, adding the count at each index to the running total.',
      'Replace the character with the letter that is running total steps later, taking the result modulo 26.',
      'Return a new string from the character array.',
    ],
    example: {
      input: 's = "bca", roll = [1,2,3]',
      steps: [
        'The marks are one each at indices 0, 1, and 2.',
        'From the right, index 2 has total 1, so a becomes b.',
        'Index 1 has total 2, so c becomes e. Index 0 has total 3, so b becomes e.',
      ],
      output: '"eeb"',
    },
    pitfalls: [
      'A roll of r covers indices 0 through r - 1, so the mark goes at r - 1.',
      'A roll of 0 shifts nothing. Skip it so it does not index position -1.',
      'Wrap with modulo 26 after adding the total, or letters past z become symbols.',
      'Applying each roll directly takes n times q time, which is too slow for long inputs.',
    ],
  },

  'maximum-without-3-consecutive-set-bits': {
    intuition:
      'The only allowed change is turning a 1 into a 0, and the result must not contain three 1s in a row. A bit is worth more than all the bits below it put together, so the best answer keeps every high bit it possibly can. Reading from the most significant bit down, a set bit only has to go when the two bits just above it are both kept 1s. Clearing it breaks the run, and nothing lower down can make up for losing a higher bit instead.',
    algorithm: [
      'Start a run counter at 0 and walk the bits from position 30 down to 0.',
      'If the bit is 0, reset the run to 0.',
      'If the bit is 1 and the run is already 2, clear that bit in n and reset the run to 0.',
      'Otherwise the bit is 1 and is kept, so increase the run.',
      'Return n after the last bit.',
    ],
    example: {
      input: 'n = 15, which is 1111 in binary',
      steps: [
        'Bits 3 and 2 are kept, so the run reaches 2.',
        'Bit 1 would make three in a row, so it is cleared and the run resets.',
        'Bit 0 is kept, giving 1101 in binary.',
      ],
      output: '13',
    },
    pitfalls: [
      'Clear the lowest bit of a run of three, not the highest. Dropping a higher bit loses more value.',
      'After clearing a bit, the run starts over, so a long run of 1s keeps two and drops one repeatedly.',
      'Only bits can be cleared. Setting a 0 to 1 is not allowed, even if it would give a larger value.',
      'An input of 0 or one with no three 1s in a row is returned unchanged.',
    ],
  },

  'successful-binary-searches-irrespective-of-pivot': {
    intuition:
      'Ordinary binary search depends on which mid is chosen when several indices are valid. Here the question is which values are found no matter how that choice is made. If every value to the left of arr[i] is smaller and every value to the right is larger, then a mid on the left always moves right and a mid on the right always moves left, so the search is forced onto i. That is exactly the positions that are a left-to-right maximum and sit strictly below the minimum of the suffix to their right.',
    algorithm: [
      'Build an array suf where suf[i] is the minimum of arr[i] through arr[n - 1], scanning from the right.',
      'Walk from left to right while tracking the maximum seen so far.',
      'For each index before the last, if arr[i] is greater than that maximum and strictly less than suf[i + 1], count it.',
      'Update the running maximum whenever arr[i] is larger.',
      'After the loop, count the last index if it is greater than the running maximum, because it has no right side to check.',
    ],
    example: {
      input: 'arr = [1, 3, 2]',
      steps: [
        'The suffix minima are 1, 2, 2.',
        'Index 0 holds 1, which is a new maximum and is less than the suffix minimum 2 on its right, so it counts.',
        'Index 1 holds 3, which beats the left maximum 1, but 3 is not less than the right minimum 2, so it does not count.',
        'Index 2 holds 2, which is not greater than the left maximum 3.',
      ],
      output: '1',
    },
    pitfalls: [
      'The right side test is strict. Equal values on the right can send the search the wrong way.',
      'Only left-to-right maxima can qualify, so positions that lose to an earlier larger value are skipped.',
      'The last index has an empty right side, so it only needs to beat the left maximum.',
      'Building the suffix minima takes linear extra memory. Recomputing the right minimum for every index would be quadratic.',
    ],
  },

  'convert-one-string-to-another-with-constraints': {
    intuition:
      'Both strings use A, B, and empty slots marked #. Letters keep their relative order: A can only slide left into empties, and B can only slide right. So after dropping the empties the two letter sequences must match, and each matched letter must be able to travel from its index in s1 to its index in s2 under those one-way moves. That means an A may not need to move right, and a B may not need to move left.',
    algorithm: [
      'Return false immediately when the lengths differ.',
      'Advance two pointers, skipping # in each string, so they land on the next letters.',
      'If one pointer runs out before the other, the letter counts differ, so return false.',
      'If the letters differ, return false.',
      'For A, reject when the s1 index is less than the s2 index. For B, reject when the s1 index is greater than the s2 index.',
      'Advance both pointers and repeat until both strings are exhausted.',
    ],
    example: {
      input: 's1 = "#A#B#", s2 = "A##B#"',
      steps: [
        'Skipping empties, the first letters are both A at indices 1 and 0. A moves left, which is allowed.',
        'The next letters are both B at indices 3 and 3, already in place.',
        'Both pointers finish together, so the conversion is possible.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Letters cannot pass each other. Matching only the multisets of A and B is not enough.',
      'An A that sits left of its target would have to move right, which is forbidden.',
      'A B that sits right of its target would have to move left, which is forbidden.',
      'Empty slots are free to fill from either side; only the letter indices matter for the move checks.',
    ],
  },

  'shortest-path-from-source-to-destination': {
    intuition:
      'Among all paths from src to dest, we want a shortest one, and when several share that weight we want the lexicographically smallest vertex sequence. Dijkstra from the destination labels every vertex with its shortest remaining distance to dest. An edge u to v then lies on some shortest path exactly when dist[u] equals dist[v] plus the edge weight. Walking from src and always taking the smallest numbered neighbor that satisfies that equality builds the lex smallest shortest path, because every prefix of that walk is itself the lex smallest way to stay on an optimal route. A second Dijkstra from the source is unnecessary once those destination distances exist.',
    algorithm: [
      'If src equals dest, return a one element list containing src.',
      'Run Dijkstra from dest and store dist[v] as the shortest distance from v to dest.',
      'If dist[src] is still infinite, return [-1].',
      'Start at src. While the current vertex is not dest, scan its neighbors and keep the smallest neighbor v with dist[current] == dist[v] + weight.',
      'Append that neighbor and continue until dest is reached, then return the collected path.',
    ],
    example: {
      input: 'edges = [[1,2,1],[1,3,1],[2,4,1],[3,4,1],[4,6,1]], src = 1, dest = 6',
      steps: [
        'Dijkstra from 6 gives equal shortest length 3 for both 1-2-4-6 and 1-3-4-6.',
        'From 1 the eligible next vertices are 2 and 3. The smaller one is 2.',
        'From 2 the only shortest continuation is 4, then 6, so the path is [1,2,4,6].',
      ],
      output: '[1, 2, 4, 6]',
    },
    pitfalls: [
      'Running Dijkstra only from the source is not enough when several shortest paths exist. Distances to the destination are what certify each next hop.',
      'Always pick the smallest eligible neighbor. Any larger choice can lose the lexicographic order even if the total weight stays optimal.',
      'Vertices are one indexed in this stub. Remember adj.get(node - 1) when reading the adjacency list.',
      'Handle src == dest before the walk. Otherwise the loop never starts and the answer should still be [src].',
    ],
  },

  'shortest-path-from-1-to-n': {
    intuition:
      'Starting at 1, each move either adds 1 or multiplies by 3. Filling a DP table up to n works but is linear in n. The same distances appear by walking backward from n: subtract 1, or divide by 3 whenever n is a multiple of 3. Taking the divide whenever it is available is optimal, because each forward multiply covers a long stretch that would otherwise need many additions.',
    algorithm: [
      'Start steps at 0.',
      'While n is greater than 1, if n is divisible by 3 replace it with n / 3, otherwise replace it with n - 1.',
      'Increase steps by one after each change.',
      'When n reaches 1, return steps.',
    ],
    example: {
      input: 'n = 10',
      steps: [
        '10 is not a multiple of 3, so subtract to 9.',
        '9 divides by 3 to give 3, then 3 divides by 3 to give 1.',
        'Three backward moves match the forward path 1 to 3 to 9 to 10.',
      ],
      output: '3',
    },
    pitfalls: [
      'n = 1 needs zero steps. Return 0 without entering the loop.',
      'Do not multiply by 2; the only jump move is multiply by 3.',
      'A full DP array is correct but uses linear time and memory that the backward walk avoids.',
      'Always divide when divisible by 3. Skipping a divide to subtract first never shortens the path.',
    ],
  },

  'count-indices-that-escape-array': {
    intuition:
      'From each index you jump by exactly arr[i] steps, so every node has one outgoing edge and the structure is a functional graph. An index is good when following those jumps eventually leaves the array bounds, and bad when the walk hits a zero jump or loops forever. Painting each node as visiting, good, or bad while walking means every edge is processed a constant number of times, and later starts that land on a painted node reuse that answer immediately.',
    algorithm: [
      'Keep a state array: 0 unknown, 1 visiting, 2 escapes, 3 trapped.',
      'For each start whose state is still unknown, walk forward, marking each new node as visiting.',
      'Stop when the next index is out of bounds (escape), the jump is 0, a visiting node appears again (cycle), or a painted node is reached.',
      'Rewalk from the start along nodes still marked visiting and paint them with the final state.',
      'Count how many indices end with state 2.',
    ],
    example: {
      input: 'arr = [2, 1, -1, 0, 2]',
      steps: [
        'Index 0 jumps to 2, then to 1, then to 2 again, which is a cycle, so those nodes are trapped.',
        'Index 3 has jump 0, so it is trapped.',
        'Index 4 jumps to 6, which is outside, so only index 4 escapes.',
      ],
      output: '1',
    },
    pitfalls: [
      'A zero jump is a dead end. It does not leave the array.',
      'Hitting a node still marked visiting means the current walk found a cycle.',
      'Negative jumps are allowed and escape when the index goes below 0.',
      'Storing the whole path in a list works but is unnecessary; rewalking the visiting chain paints the same nodes.',
    ],
  },

  'largest-with-same-parity-adjacent-swaps': {
    intuition:
      'You may swap two neighbors only when they share the same parity. That means an even can bubble past other evens, and an odd past other odds, but neither can cross a value of the opposite parity. So the array breaks into maximal runs of equal parity, and inside each run every permutation is reachable. The lexicographically largest array is obtained by sorting every run in descending order and leaving the run boundaries fixed.',
    algorithm: [
      'Walk the array while the current run keeps the same parity bit.',
      'When the run ends, if it has more than one element, sort that subarray ascending and reverse it to get descending order.',
      'Start the next run at the first index with a different parity.',
      'Copy the finished array into a result list and return it.',
    ],
    example: {
      input: 'arr = [1, 3, 5, 2, 4, 6]',
      steps: [
        'The first run is the odds 1, 3, 5, which sort descending to 5, 3, 1.',
        'The second run is the evens 2, 4, 6, which sort descending to 6, 4, 2.',
        'The runs stay separated because an odd and an even cannot swap.',
      ],
      output: '[5, 3, 1, 6, 4, 2]',
    },
    pitfalls: [
      'Use a bit test for parity. In Java, a negative odd number has remainder -1 under %, so comparing % 2 values can split one odd run.',
      'Values cannot jump over a different parity. Sorting the whole array would be wrong.',
      'A single-element run is already optimal; skip sorting it.',
      'Descending order inside each run is required for the lexicographically largest answer, not ascending.',
    ],
  },

  'minimum-sum-subarray': {
    intuition:
      'The minimum sum of any contiguous subarray is the smallest among the minimum sums that end at each index. The best sum ending at i is a local choice: start fresh at arr[i], or extend the best sum that ended at i - 1. Extending is useful only while that previous sum is negative, because a positive prefix would only make the total larger. One running value stores the ending sum, and a second value stores the best answer seen so far.',
    algorithm: [
      'Start both the running ending sum and the answer at arr[0].',
      'For each later index, set the ending sum to the smaller of arr[i] and the previous ending sum plus arr[i].',
      'Update the answer with that ending sum.',
      'Return the answer after the last index.',
    ],
    example: {
      input: 'arr = [-2, 1, -3, 4, -1]',
      steps: [
        'The ending sum starts at -2.',
        'At 1 the ending sum becomes -1, and the answer stays -2.',
        'At -3 the ending sum becomes -4, from the prefix [-2, 1, -3].',
        'Later endings are 0 and -1, so -4 remains the smallest.',
      ],
      output: '-4',
    },
    pitfalls: [
      'This is the minimum sum, so a negative running total should be extended and a positive one should be dropped.',
      'A single element is a valid subarray, including the case where every value is positive and the answer is the smallest element.',
      'Resetting only when the sum hits zero misses a negative element that should start a new subarray earlier.',
      'The scan is already linear. Building every subarray sum takes quadratic time.',
    ],
  },

  'palindrome-with-replacement': {
    intuition:
      'The finished string has to read the same forwards and backwards, so position i and its mirror must end up as the same letter. If both are already letters and they differ, no replacement works. A question mark copies the letter opposite it. A pair of question marks can be any letter, and the cheapest choice is to change gradually between the fixed letters on either side. The total variation of that gradual change is exactly the absolute gap between those two letters, so the blanks themselves never need to be written down.',
    algorithm: [
      'Walk i from the left. Let the mirror index be n - 1 - i.',
      'While i is still left of its mirror, return -1 if both characters are letters and they differ.',
      'Resolve the character at i: use its own letter, otherwise the mirror letter, otherwise skip it.',
      'Add the absolute difference between this letter and the previous resolved letter.',
      'Return the sum after the last index.',
    ],
    example: {
      input: 's = "a???c??c????"',
      steps: [
        'The ends must both be a, and the two c positions already match their mirrors.',
        'The fixed letters in order are a, c, c, a.',
        'The gaps are 2, 0, and 2. Filling each gap one letter at a time costs exactly that much.',
      ],
      output: '4',
    },
    pitfalls: [
      'Return -1 only when a mirrored pair holds two different letters. A letter opposite a question mark is fine.',
      'Question marks that mirror each other add no cost. Skipping them is the minimum, not an approximation.',
      'The sum uses successive fixed letters in left to right order, including letters that were copied from the opposite side.',
      'Building a new character array works but uses linear extra memory. Reading each pair from the original string is enough.',
    ],
  },

  'count-pairs-violating-bst-property': {
    intuition:
      'In a valid BST the inorder sequence is sorted. A pair violates that property when the node that appears earlier in inorder has the larger value. Those pairs are exactly the inversions of the inorder sequence, so the tree question becomes an inversion count. Merge sort counts them while it sorts: whenever a value from the right half is taken first, it is smaller than every value still waiting in the left half.',
    algorithm: [
      'Walk the tree inorder with an explicit stack and store the values in an int array.',
      'Return 0 when the tree has fewer than two nodes.',
      'Merge adjacent runs from width 1 upward, writing each merged run into a second buffer.',
      'When the next right value is smaller, add the number of remaining left values to the inversion total.',
      'Swap the two buffers after each width and return the total.',
    ],
    example: {
      input: 'inorder sequence 3, 1, 2',
      steps: [
        'The pair (3, 1) is out of order, and so is (3, 2).',
        'The pair (1, 2) is already in order.',
        'Merge sort reports both inversions, so the answer is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Equal values are not inversions. Take the left value first when the two heads are equal.',
      'A valid BST has a sorted inorder and therefore zero violating pairs.',
      'A skewed tree makes a recursive inorder as deep as the node count. An explicit stack keeps that walk on the heap.',
      'The inversion total can be about n squared over 2, so accumulate it in a 64-bit integer.',
    ],
  },

  'trace-path': {
    intuition:
      'The command string fixes the shape of the route. Choosing a different start cell only slides that shape around the grid. So it is enough to walk the commands from a relative origin and remember the lowest and highest row and column that the walk touches, including the start. The route fits somewhere exactly when that box is no taller than n and no wider than m.',
    algorithm: [
      'Start the row and column offsets at 0, and start every bound at 0.',
      'For L decrease the column, for R increase it. For D decrease the row, and for U increase it.',
      'Update the minimum and maximum row and column after every command.',
      'Return true when the row span is at most n and the column span is at most m.',
    ],
    example: {
      input: 'n = 2, m = 3, s = "LLRU"',
      steps: [
        'The relative positions are (0, 0), (0, -1), (0, -2), (0, -1), and (1, -1).',
        'Rows run from 0 to 1, a span of 2. Columns run from -2 to 0, a span of 3.',
        'Both spans fit, so a start such as row 1, column 3 stays inside.',
      ],
      output: 'true',
    },
    pitfalls: [
      'D moves the row up and U moves it down. They are not the usual compass directions.',
      'The start position is part of the path. A command string of one move still has two positions.',
      'The span is the highest offset minus the lowest, plus one. Compare that height with n.',
      'Trying every start cell is correct but takes n times m times the string length.',
    ],
  },

  'sum-of-beauty-of-all-substrings': {
    intuition:
      'The beauty of a substring is its highest letter count minus its lowest count among letters that actually appear. There are n squared substrings, and each one is the previous substring plus one letter. That letter changes only one frequency. The new maximum is the larger of the old maximum and the new count. The minimum moves in two cases only. A letter that was absent now has count 1, so the minimum becomes 1. If that letter was the last one sitting at the old minimum, every other letter was already at least one higher, so the minimum rises by exactly 1. Every other addition leaves the minimum where it was.',
    algorithm: [
      'For each start index, clear a frequency array of 26 and a count of counts array whose index is a frequency.',
      'Extend the end one letter at a time. Move that letter from its old frequency bucket into the next bucket.',
      'Raise the maximum when the new frequency beats it.',
      'Set the minimum to 1 when the letter is new. Raise the minimum by 1 when its old bucket is now empty and that bucket was the minimum.',
      'Add maximum minus minimum to the answer.',
    ],
    example: {
      input: 's = "aabcb"',
      steps: [
        'The substring "aa" uses only a, twice, so its beauty is 0.',
        'Extending it to "aab" gives a count of 2 and b a count of 1. Beauty is 2 minus 1, which is 1.',
        'The five substrings aab, aabc, aabcb, abcb, and bcb each contribute 1. Every other substring contributes 0.',
      ],
      output: '5',
    },
    pitfalls: [
      'A letter with frequency 0 is absent. Counting it would pull every minimum down to 0 and make beauty equal the maximum.',
      'When several letters share the minimum and one of them is incremented, the minimum stays. It rises only when the old minimum bucket becomes empty.',
      'A brand new letter always has frequency 1, even when the current minimum is higher. The minimum drops back to 1.',
      'A single letter, and any substring where every present letter has the same count, contributes 0.',
    ],
  },

  'minimize-max-min-diff-with-subarray-removal': {
    intuition:
      'You delete one contiguous block of k cells and want the smallest gap between the largest and smallest value that remains. The surviving cells are always a prefix plus a suffix, and either side can be empty. Suffix minimums and maximums are built once by walking backward, and only suffixes that start at index k or later can remain. The prefix side grows as the deleted block slides right: it gains exactly the cell that just fell out of the block. Two running numbers track that prefix, so each candidate gap is a constant time combination of the two sides. When k is at least the array length, nothing remains and the gap is 0.',
    algorithm: [
      'Return 0 when k is at least n.',
      'Store the minimum and maximum of every suffix that starts at index k or later. There are n minus k such suffixes.',
      'Start the answer with the range of the suffix that begins at k, which is what remains after deleting the opening block.',
      'Slide the start of the block from 1 through n minus k minus 1. Combine the current prefix bounds with the suffix that begins just after the block, then fold the cell at the block start into the prefix.',
      'The prefix now covers everything except the final block. Take that range as well and return the smallest gap.',
    ],
    example: {
      input: 'arr = [2, 3, 1, 4, 6, 7], k = 3',
      steps: [
        'Deleting [2, 3, 1] leaves [4, 6, 7], and 7 minus 4 is 3.',
        'Deleting [3, 1, 4] leaves [2, 6, 7], and 7 minus 2 is 5.',
        'Deleting [1, 4, 6] leaves [2, 3, 7], and 7 minus 2 is 5.',
        'Deleting [4, 6, 7] leaves [2, 3, 1], and 3 minus 1 is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'An empty side contributes no bound. The range comes only from the side that still has cells.',
      'Score the current window before growing the prefix. Updating the prefix first would count a cell that is still inside the deleted block.',
      'Suffix entries before index k still contain cells from the deleted block, so they are not stored.',
      'When k is 0 the block is empty, every cell remains, and the answer is the range of the whole array.',
    ],
  },

  'maximum-weight-transformation-of-string': {
    intuition:
      'Each character is worth 1 if it is left as a single. Two neighbors can be taken as a pair instead. A pair of different letters is already alternating, so it is worth 4, which is 2 more than the two singles. A pair of equal letters needs one toggle to become alternating, so it is worth 4 minus that toggle, which is 3, only 1 more than the two singles. Pairs cannot share a character. Choosing the best set of these bonuses is the same recurrence as the house robber problem: at each boundary, skip the pair or take it and skip the previous boundary. Only the previous two answers are required, and the final weight is the length plus the best bonus.',
    algorithm: [
      'Start both previous answers at 0.',
      'Walk each boundary between neighbors. The bonus is 2 when the letters differ and 1 when they match.',
      'The new answer is the larger of skipping this boundary and taking its bonus on top of the answer from two steps back.',
      'Shift the two saved answers forward.',
      'Return the length plus the latest answer. An empty string returns 0 and a single character returns 1.',
    ],
    example: {
      input: 's = "ABB"',
      steps: [
        'The first boundary is A and B, which differ, so the bonus is 2. The best bonus so far is 2.',
        'The next boundary is B and B, which match, so the bonus is 1. Taking it would replace the earlier bonus of 2, so the best bonus stays 2.',
        'Three characters plus a bonus of 2 is 5. That is the pair AB worth 4, plus the leftover B worth 1.',
      ],
      output: '5',
    },
    pitfalls: [
      'Equal letters are still worth pairing. After one toggle the pair is worth 3, which beats two singles worth 2.',
      'Adjacent pairs overlap. Taking both boundaries that touch the same character counts that character twice.',
      'The bonus is added on top of the length. Returning only the bonus drops the value of every single character.',
      'An empty string has length 0 and no boundary, so the weight is 0.',
    ],
  },

  'nth-in-concatenated-decimal-string': {
    intuition:
      'The infinite string is the positive integers written one after another, 123456789101112 and so on. Counting characters one by one is too slow when the index is near two billion. Numbers with the same width form a block. There are 9 one digit numbers, 90 two digit numbers, 900 three digit numbers, and each number contributes that many characters. Subtract a whole block from the index while the index is still past the end of the block. What remains names one number and one offset inside it. The number is the first value of the block plus the quotient, and the offset is the remainder. Dividing that number by the right power of ten reads the chosen digit directly.',
    algorithm: [
      'Start at the one digit block. Its first number is 1 and it holds 9 numbers.',
      'While the remaining index is larger than the width times the count of numbers, subtract that many characters and move to the next width.',
      'The number is the block start plus (remaining minus 1) divided by the width.',
      'The place inside that number is the remainder. Shift until that digit sits in the ones place.',
      'Return that digit as a character.',
    ],
    example: {
      input: 'n = 11',
      steps: [
        'The one digit block 1 through 9 uses 9 characters, so index 11 has 2 left inside the two digit block.',
        'Those two characters are the start of the number 10.',
        'The second of them is 0.',
      ],
      output: '0',
    },
    pitfalls: [
      'The index is 1 based. Dividing n by the width, instead of n minus 1, lands on the next number.',
      'Subtract a block only when the index is strictly past it. The last character of a block still belongs to that block.',
      'The product of width and count passes a 32 bit int once numbers have 9 digits. Keep the running index in a 64 bit integer.',
      'Building the decimal text of the chosen number only to read one character repeats work the division already did.',
    ],
  },

  'original-array-from-prefix-sums': {
    intuition:
      'A prefix sum array stores, at each index, the sum of the original array from its first element through that index. The first prefix sum therefore equals the first original value, because nothing comes before it. Each later prefix sum is the previous prefix sum plus exactly one new original value. Subtracting the previous prefix sum from the current one removes everything that came earlier and leaves that new value. Repeating this difference from left to right reconstructs the whole original array in one pass. The result list is allocated with room for every element in advance, so adding values does not require the list to grow and copy its contents.',
    algorithm: [
      'Create the result list with capacity equal to the length of the prefix sum array.',
      'Add presum[0] as the first original value.',
      'For each index i from 1 to the end, compute presum[i] - presum[i - 1].',
      'Add that difference to the result list.',
      'Return the result list after every prefix sum has been processed.',
    ],
    example: {
      input: 'presum = [5, 7, 10, 11, 18]',
      steps: [
        'The first original value is 5.',
        'The next values are 7 - 5 = 2, 10 - 7 = 3, 11 - 10 = 1, and 18 - 11 = 7.',
        'The prefix sums of [5, 2, 3, 1, 7] are [5, 7, 10, 11, 18].',
      ],
      output: '[5, 2, 3, 1, 7]',
    },
    pitfalls: [
      'Do not subtract a previous value at index 0. The first original value is the first prefix sum itself.',
      'Subtract the previous prefix sum, not the previous original value.',
      'Negative differences are valid when the prefix sums decrease.',
      'The output contains one value for every prefix sum, so the result has the same length as the input.',
    ],
  },

  'optimal-file-merge': {
    intuition:
      'Merging two files of sizes x and y costs x plus y, and the combined file can be merged again. Each later merge pays that size once more, so a file chosen early is paid the most times. Every step should therefore join the two smallest sizes still available. A binary heap keeps the sizes and returns those two in logarithmic time. Their sum is added to the total and pushed back as a new file. One file, or none, needs no merge and costs 0. The heap stores plain numbers rather than boxed integers.',
    algorithm: [
      'Return 0 when fewer than two files are present.',
      'Copy the sizes into a binary heap and heapify them.',
      'While at least two files remain, remove the two smallest, add their sum to the cost, and push that sum back.',
      'Return the accumulated cost.',
    ],
    example: {
      input: 'files = [2, 3, 4]',
      steps: [
        'The two smallest are 2 and 3. Merging them costs 5, and the files are now 4 and 5.',
        'Merging 4 and 5 costs 9.',
        'The total is 5 plus 9, which is 14.',
      ],
      output: '14',
    },
    pitfalls: [
      'Merging the two largest first leaves the small files inside every later sum, so they are paid again and again.',
      'The order of the input does not matter. Only the multiset of sizes does.',
      'The merged size has to be pushed back. Forgetting that reinsertion drops the file from every later step.',
      'Two large sizes can overflow a 32 bit sum before the total does. Keep the heap values in 64 bit integers.',
    ],
  },

  'subsets-with-mex-in-range': {
    intuition:
      'The MEX of a subset is the smallest missing non negative integer, and the empty subset has MEX 0. A subset has MEX k exactly when every value from 0 through k minus 1 appears at least once and k itself is left out. Each value below k has freq copies, and at least one copy must be taken, which can happen in 2 to the freq minus 1 ways. Every value above k, and every negative value, may be kept or dropped without changing that MEX. Those free choices contribute a power of two. The product for the required values grows by one integer as k increases, so each MEX in the range is scored from the previous one. The MEX of an array of n elements cannot exceed n, and it cannot pass the first missing value, so the scan stops there.',
    algorithm: [
      'Return 0 when the range is empty or its lower end is above n. Raise a negative lower end to 0.',
      'Count how often each value from 0 through min(r, n) appears, and precompute the powers of two up to 2 to the n.',
      'Walk the values below l. If one of them is missing, return 0. Otherwise multiply in 2 to the freq minus 1.',
      'For each k from l through the bound, add the required product times 2 to the power of the leftover elements.',
      'Stop when k itself is missing, then return the total modulo 1000000007.',
    ],
    example: {
      input: 'arr = [2, 0, 1, 0], l = 1, r = 2',
      steps: [
        'MEX 1 needs at least one 0 and no 1. The two zeros and the free 2 give 6 such subsets.',
        'MEX 2 needs at least one 0, the 1, and no 2. The two zeros give 3 such subsets.',
        'The subsets that also keep 2 have MEX 3, which is outside the range. The total is 6 plus 3, which is 9.',
      ],
      output: '9',
    },
    pitfalls: [
      'The empty subset has MEX 0. A range that includes 0 must count every subset that contains no zero.',
      'A missing value below l makes every MEX in the range impossible. The answer is 0.',
      'Values larger than n, and negative values, never fill a MEX slot. They still double the count of every subset that ignores them.',
      'Once a value is missing, no larger MEX is possible. Continuing the scan would add nothing.',
    ],
  },

  'maximum-packages-within-time': {
    intuition:
      'The locations stand in a line, and arr[i] is the number of packages waiting at location i. Every location costs one unit of time. The agent may start at any location, and the locations it visits after that must be consecutive. In totalTime units it can cover k locations, where k is the smaller of totalTime and the length of the line. The packages delivered are the sum of that contiguous block, so the answer is the largest sum of any block of length k. The first k locations are added into a running total, and that total is the first candidate. Each later location extends the running total. At the same moment the location that has slipped out of the left side of the block is added into a second total. The packages in the current block are the first total minus the second. The larger of that difference and the best candidate so far is kept. When totalTime covers the whole line, the first total is already the answer and the second loop does not run. When totalTime is zero, the two totals stay equal on every step and the difference is zero.',
    algorithm: [
      'Set k to the smaller of totalTime and n, and add arr[0] through arr[k minus 1] into the running total.',
      'Start the answer at that total, and start the fallen out total at zero.',
      'For each remaining index, add the new location to the running total and add the location that leaves the window to the fallen out total.',
      'Replace the answer with the larger of the answer and the running total minus the fallen out total.',
      'Return the answer.',
    ],
    example: {
      input: 'arr = [2, 1, 3, 5, 0, 1, 4], totalTime = 3',
      steps: [
        'The first three locations sum to 2 plus 1 plus 3, which is 6.',
        'The next block drops 2 and adds 5, so 1 plus 3 plus 5 is 9.',
        'The block after that is 3 plus 5 plus 0, which is 8. The remaining blocks sum to 6 and 5.',
        'The largest of those sums is 9, from the locations holding 1, 3, and 5.',
      ],
      output: '9',
    },
    pitfalls: [
      'The window cannot be longer than the array. k is the smaller of totalTime and n.',
      'A totalTime of zero visits no location. The difference of the two totals stays zero.',
      'The two totals are prefixes of the array. Their difference is the current block of packages.',
      'Each location is added once to the running total and at most once to the fallen out total.',
    ],
  },

  'maximum-subarray-sum-with-one-square-allowed': {
    intuition:
      'At most one element may be replaced by its square, and the answer is the largest sum of a contiguous block after that choice. A block that ends at the current index has two forms worth keeping. The plain form has squared nothing. It is the current value alone, or that value added to the best plain form that ended on the previous index. The squared form has already used its one square. It can start fresh at the square of the current value, extend a plain form by that square, or extend an earlier squared form by the current value left as it is. Those three choices put the square on the current element as a new start, on the current element after a plain prefix, or somewhere earlier in the block. The best value among every plain form and every squared form is the answer. Only those two running sums are stored, so the extra memory stays constant. Both sums stay in 64 bit integers, because the square of a large element overflows a 32 bit product.',
    algorithm: [
      'Start the plain sum at the first value and the squared sum at the square of that value.',
      'For each later value, save both of the previous sums first.',
      'Set the next plain sum to the value itself, or to the previous plain sum plus the value.',
      'Set the next squared sum to the square, to the previous plain sum plus the square, or to the previous squared sum plus the value.',
      'Keep the larger of the answer and the two new sums, then return the answer.',
    ],
    example: {
      input: 'arr = [-4, -4, -2, 5, 2, -1]',
      steps: [
        'The squares of the opening negative values are 16, 16, and 4.',
        'At 5 the squared form becomes 25, which is a block that starts on that square.',
        'Adding the following 2 extends that form to 27.',
        'The block {5, 2} with 5 squared is 25 plus 2, and that is the best sum.',
      ],
      output: '27',
    },
    pitfalls: [
      'Build the squared form from the previous plain sum before that plain sum is replaced. The new plain sum already contains the current value.',
      'When a running sum is negative, the next form starts at the current value or at its square.',
      'The square of a large element does not fit in a 32 bit product. Both running sums stay in 64 bit integers.',
      'An empty array has no block to score. The method returns 0.',
    ],
  },

  'largest-sum-cycle': {
    intuition:
      'Each cell has at most one outgoing edge, and a value of minus 1 means the cell stops. Following edges from any cell walks a single chain. The chain reaches a cell with no outgoing edge, joins a chain that was already finished, or returns to a cell that is still on the current chain. That last case closes a cycle. A chain holds at most one cycle, and the cells that only lead into the cycle stay outside the sum. A cell is marked active while its chain is being followed. When the next cell is still active, the walk has looped. Starting at that cell and following edges until it reappears adds each cycle index once. The sum is a 64 bit integer, because a cycle through a long array can pass 2 to the 31. The same chain is then walked again and every active cell is marked finished. A later start that runs into a finished cell stops there. Those outgoing edges were already explored, so that chain holds no new cycle. When no chain ever closes, the answer stays minus 1.',
    algorithm: [
      'Mark every cell unvisited, and start the best sum at minus 1.',
      'From each unvisited cell, follow edges and mark cells active until the next cell is missing, already active, or finished.',
      'When the next cell is active, add the indices around that cycle and keep the larger sum.',
      'Walk the chain again and mark every active cell finished.',
      'Return the best sum. The result stays minus 1 when no cycle was closed.',
    ],
    example: {
      input: 'edge = [1, 2, 0, -1]',
      steps: [
        'From cell 0 the chain visits 0, then 1, then 2, and the next step returns to 0.',
        'The cycle indices are 0, 1, and 2. Their sum is 3.',
        'Cell 3 has no outgoing edge, so that chain adds no cycle.',
      ],
      output: '3',
    },
    pitfalls: [
      'Cells that only lead into a cycle stay outside the sum. The sum starts at the cell where the chain meets itself.',
      'Mark the chain finished after it is scored. A later start that reaches a finished cell ends there.',
      'The cycle sum is a 64 bit integer. Adding every index of a long cycle overflows a 32 bit total.',
      'A cell whose edge is minus 1 ends the chain. A cycle needs the walk to return to an active cell.',
    ],
  },

  'count-tree-paths-with-limited-max-edge-weight': {
    intuition:
      'A path between two nodes of a tree is unique, and the heaviest edge on that path is the threshold that decides whether the path is allowed for a query x. Keeping only edges of weight at most x breaks the tree into connected components. Every pair of nodes inside the same component has a path whose heaviest edge is at most x, and every such pair is counted once. Sorting the edges by weight and merging them with a disjoint set grows those components in increasing threshold order. When components of sizes a and b join across an edge of weight w, every node of the first component forms a new valid path with every node of the second, so a times b paths are added and their heaviest edge is exactly w. Queries are sorted the same way. As edges are added, each query reads the running path count when every edge of weight at most its limit has been merged. The original order of the queries is restored by writing into the matching index. The product of the two sizes is formed in a 64 bit integer so a large merge does not wrap before it is stored.',
    algorithm: [
      'Start each node in its own component of size 1, and sort the edges by weight.',
      'Pack each query with its original index and sort those packs by the query limit.',
      'Walk the sorted queries. While the next edge weight is at most the current limit, merge its endpoints.',
      'When two different components merge, add the product of their sizes to the running path count and attach the smaller root under the larger one.',
      'Store the running path count at the original index of the query, then return the list.',
    ],
    example: {
      input: 'n = 7, edges = [[1, 2, 3], [2, 3, 1], [2, 4, 9], [3, 6, 7], [3, 5, 8], [5, 7, 4]], queries = [1, 3, 5]',
      steps: [
        'For limit 1 the edge of weight 1 joins nodes 2 and 3, so one path is counted.',
        'For limit 3 the edge of weight 3 joins node 1 with that component of size 2, adding two paths. The total becomes 3.',
        'For limit 5 the edge of weight 4 joins nodes 5 and 7, adding one more path. The total becomes 4.',
      ],
      output: '[1, 3, 4]',
    },
    pitfalls: [
      'A path needs at least one edge. A lone node does not contribute a path.',
      'Merge only when the roots differ. An edge inside an existing component adds no new path.',
      'Multiply the component sizes as a 64 bit product before adding them to the running count.',
      'Answer queries offline in sorted order, then write each count back to its original index.',
    ],
  },

  'xor-of-all-subarray-xors': {
    intuition:
      'Every subarray has a XOR of its own elements, and the answer is the XOR of all of those values. Element arr[i] sits in every subarray that starts at or before i and ends at or after i, so it appears in (i + 1) * (n - i) subarrays. XOR cancels a value that appears an even number of times and keeps a value that appears an odd number of times. The product (i + 1) * (n - i) is odd only when both factors are odd. That forces n to be odd and i to be even. When n is even, every product is even and the answer is 0. When n is odd, the answer is the XOR of the elements at the even indices. The scan steps by 2, so each kept value is read once.',
    algorithm: [
      'Read the length n.',
      'Return 0 when n is even.',
      'When n is odd, start a running XOR at 0 and walk the even indices.',
      'XOR each even index into the running value.',
      'Return that value.',
    ],
    example: {
      input: 'arr = [1, 2, 4]',
      steps: [
        'The length is 3, which is odd, so some elements survive.',
        'Index 0 appears in 3 subarrays, index 1 appears in 4, and index 2 appears in 3.',
        'Only the odd counts matter, so the answer is 1 XOR 4, which is 5.',
      ],
      output: '5',
    },
    pitfalls: [
      'An even length cancels every element. The method returns 0 without reading the values.',
      'Odd indices never survive when n is odd. The loop steps by 2 from index 0.',
      'The count (i + 1) * (n - i) can overflow a 32 bit product on a long array. The parity form avoids that multiply.',
      'The answer is a XOR of values, not a sum of subarray XORs.',
    ],
  },

  'minimum-days': {
    intuition:
      'The string is finished when no two neighboring letters are equal. A question mark may sit beside anything, because the rule only constrains a letter that is still present. The number of equal neighboring pairs is therefore the only quantity that matters. That count is taken once at the start. Each day replaces one index from the permutation with a question mark. That replacement can break the pair on its left and the pair on its right, and it cannot create a new forbidden pair, because a question mark never forces a mismatch. When the live count of equal pairs reaches zero, the string already satisfies the rule, and that day number is the answer. If the original string has no equal neighbors, the answer is 0 without using the permutation.',
    algorithm: [
      'Copy the string into a character array and count every index i where the character equals the next one.',
      'Return 0 when that count is already zero.',
      'For each day, read the index from the permutation.',
      'If the left neighbor equals the current character, lower the count by one. If the right neighbor equals the current character, lower the count by one.',
      'Replace the current character with a question mark. Return the day number when the count hits zero.',
    ],
    example: {
      input: 's = "aabb", p = [2, 1, 3, 0]',
      steps: [
        'The original string has one equal pair at indices 0 and 1, so the count starts at 1.',
        'Day 1 replaces index 2 and leaves the pair "aa" in place.',
        'Day 2 replaces index 1, breaks that pair, and the count falls to 0, so the answer is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'A question mark beside a letter is allowed. Do not count those pairs as forbidden.',
      'The permutation visits each index once, so a position is never replaced twice.',
      'Decrement the equal pair count before writing the question mark. The old letter is what matched its neighbors.',
      'If the string is already valid, return 0. Do not wait for the first replacement.',
    ],
  },

  'balanced-binary-tree-counter': {
    intuition:
      'A binary tree of height h is balanced when the subtree heights at every node differ by at most 1. The count of distinct balanced trees of exact height h follows from the root. One subtree must have height h minus 1, otherwise the whole tree would be shorter. The other subtree then has height h minus 1, or height h minus 2. Two subtrees of height h minus 1 can be chosen in f of h minus 1 squared ways. A taller left subtree and a shorter right subtree can be chosen in f of h minus 1 times f of h minus 2 ways, and swapping the sides gives the same number again. So f of h equals the square of the previous height plus twice the product of the previous two heights. Height 0 is the empty tree and height 1 is a single node, and both counts are 1. Only those two previous counts are stored. Each product is reduced modulo 1000000007. The loop builds the count one height at a time, which matches a recurrence that multiplies the previous two values.',
    algorithm: [
      'Start the counts for height 0 and height 1 at 1.',
      'For each height from 2 through h, form the square of the previous height and twice the product of the previous two heights.',
      'Reduce that sum modulo 1000000007 and store it as the newest count.',
      'Shift the two stored counts forward.',
      'Return the count for height h.',
    ],
    example: {
      input: 'h = 3',
      steps: [
        'Heights 0 and 1 each have one tree.',
        'Height 2 is 1 squared plus 2 times 1 times 1, which is 3.',
        'Height 3 is 3 squared plus 2 times 3 times 1, which is 15.',
      ],
      output: '15',
    },
    pitfalls: [
      'Height 1 is a single node, and the empty tree is height 0. Both counts start at 1.',
      'The two mixed shapes, taller on the left and taller on the right, are different trees. The factor of 2 counts both.',
      'Reduce every product modulo 1000000007. A raw square of a large count overflows a 32 bit integer.',
      'The loop stops at height h. One extra step would count trees of height h plus 1.',
    ],
  },

  'generate-usernames': {
    intuition:
      'Each requested name has to become a username that nobody else receives, and the choice is made in the order the names appear. Before that walk starts, every string in the input is reserved. A reserved string can still be given to the first user who asks for it, but it cannot be invented later as a suffix of some other request. The first time a name is reached in the walk, it has not been assigned yet, so that user keeps the name unchanged. A later request for the same name has to grow a suffix. The suffix is the smallest positive integer, starting at 1, such that the name with that integer on the end is neither reserved nor already assigned. The second copy of a therefore skips a1 when a1 appears anywhere in the input, and it takes a2. The original a1 is still given unchanged when its own turn arrives, and the next copy of a then takes a3. A map remembers the next suffix worth trying for each base name. The following request for that base starts there and only moves forward through suffixes that are reserved or already taken.',
    algorithm: [
      'Put every input string into a reserved set.',
      'Keep an assigned set, and a map from each base name to the next suffix to try.',
      'For each name, keep it unchanged when it is not in the assigned set, then mark it assigned.',
      'Otherwise start at the stored suffix, or at 1 when that name has no stored suffix.',
      'Advance while the candidate is reserved or already assigned.',
      'Store the following suffix, mark the candidate assigned, and append it to the answer.',
    ],
    example: {
      input: 'arr = ["a", "a", "a1", "a"]',
      steps: [
        'The reserved names are a and a1. The first a has not been assigned, so it stays a.',
        'The second a finds a1 reserved, so the smallest free positive suffix is a2.',
        'The request a1 has not been assigned yet, so it stays a1. The last a skips a1 and a2 and becomes a3.',
      ],
      output: '[a, a2, a1, a3]',
    },
    pitfalls: [
      'Suffixes start at 1. A suffix of 0 is not a positive integer, so a0 is never generated.',
      'A name that appears later in the input is reserved from the beginning. Assigning it early as a suffix would take it from the user who asked for it.',
      'The first request for a reserved name still keeps that name. Reservation blocks suffixes. It does not block the original assignment.',
      'Each base name keeps its own next suffix. A rejected candidate for one base does not move the counter of a different base.',
    ],
  },

  'minimum-time-with-2-scanners': {
    intuition:
      'Both scanners can run at the same time, and each one finishes its own pile of documents on its own clock. If the faster scanner takes i documents and the slower one takes the rest, the job ends at the later of i times s1 and (n minus i) times s2. As i grows, the first side rises and the second side falls, so the maximum of the two sides first drops and then rises. The lowest point sits where the two sides meet, which is near n times s2 over s1 plus s2. Only the floor and the next integer of that balance need to be checked. Putting every document on the faster scanner is also compared, because that choice can win when the slower scanner is much slower. Products are kept in 64 bit integers so a large n times a large scan time does not wrap.',
    algorithm: [
      'Swap the two scan times when needed so that s1 is the faster scanner.',
      'Start the answer at n times s1, the time to give every document to the faster scanner.',
      'Compute i as the floor of n times s2 divided by s1 plus s2.',
      'For i and for i plus 1, when the index lies between 0 and n, take the maximum of that scanner load and the other scanner load.',
      'Keep the smallest of those finish times and return it.',
    ],
    example: {
      input: 'n = 2, s1 = 1, s2 = 3',
      steps: [
        'Scanner 1 is faster. Giving both documents to it finishes in time 2.',
        'The balance point is near 2 times 3 over 4, which is 1.5, so the candidates are 1 and 2 documents on scanner 1.',
        'One document each finishes at max(1, 3) = 3, which is worse than 2, so the answer is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'The finish time is the maximum of the two scanners, not their sum. They work at the same time.',
      'A distribution that leaves the slower scanner idle can still be best when that scanner is much slower than the other.',
      'Use 64 bit products for i times s1 and for (n minus i) times s2. Both factors can be large enough to overflow a 32 bit integer.',
      'Only the floor of the balance and the next integer are required. A full sweep over every i is unnecessary.',
    ],
  },

  'count-group-occurrences': {
    intuition:
      'A group is a maximal run of one letter, so aaabbcca has four groups: aaa, bb, cc, and a. The task is to count how many distinct letters form exactly k such groups. Scanning the string once is enough. At the start of every run, raise a counter for that letter in a 26 slot array. Letters that never appear stay at zero. After the scan, count how many slots equal k. The length of a run does not matter, only that the run began. Jumping through equal characters keeps each group charged once. Every character of the string must be read, so the linear pass is already the tight bound.',
    algorithm: [
      'Allocate a counter of length 26 for the lowercase letters.',
      'Walk the string by runs. At the first character of a run, raise that letter\'s counter, then skip the rest of the run.',
      'Scan the 26 counters and add one to the answer for every value that equals k.',
      'Return that answer.',
    ],
    example: {
      input: 's = "geeksforgeeks", k = 2',
      steps: [
        'The runs include g, ee, k, s, f, o, r, g, ee, k, s.',
        'Letters g, e, k, and s each start exactly two runs. The others start one.',
        'Four letters match k equals 2, so the answer is 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Count groups, not raw character frequency. The string aaaaa is one group of a, even though a appears five times.',
      'A letter that returns after a different letter starts a new group. In aaabbcca the final a is a second group for a.',
      'Only letters whose group count equals k are kept. A letter with more groups than k does not count.',
      'The alphabet size is fixed at 26, so the counter uses constant extra space.',
    ],
  },

  'at-least-k-occurrences': {
    intuition:
      'The answer is the first value whose running count reaches k while the array is scanned from left to right. That moment is the earliest k-th occurrence of any value, so later values that also reach k do not replace it. Because every array entry lies between 0 and one million, a frequency array of fixed length replaces a hash map. Each visit raises the slot for that value by one. When the slot equals k, that value is returned at once. If the scan ends without any slot hitting k, the answer is -1.',
    algorithm: [
      'Allocate a frequency array large enough for every allowed value.',
      'For each entry in order, raise its frequency by one.',
      'Return that entry as soon as its frequency equals k.',
      'Return -1 when the scan finishes without a hit.',
    ],
    example: {
      input: 'arr = [1, 7, 4, 3, 4, 8, 7], k = 2',
      steps: [
        'The first four values each appear once, so nothing returns yet.',
        'The second 4 raises the count of 4 to 2, which equals k, so 4 is returned.',
        'The later second 7 also reaches two occurrences, but it appears after 4 already answered.',
      ],
      output: '4',
    },
    pitfalls: [
      'Return at the moment the count hits k. Waiting until the full array is tallied can pick a later value.',
      'When k equals 1, the first array entry is always the answer.',
      'A value that appears fewer than k times must not be returned, even if it is the most frequent overall.',
      'The value range is fixed, so the frequency array uses constant extra space relative to that range.',
    ],
  },

  'closest-in-bst': {
    intuition:
      'In a BST, every left child is smaller than its parent and every right child is larger. That order points to the only subtree that can hold a closer value to k. Starting at the root, the absolute difference to k is recorded, then the walk moves left when k is smaller than the node and right otherwise. Each step can only improve or keep the closest difference found so far. When a node equals k the difference is 0 and the search stops. Because only one child is chosen at every node, the walk follows a single root-to-leaf path and never needs a full tree scan.',
    algorithm: [
      'Start at the root with the closest difference set to a large sentinel.',
      'While the current node exists, update the closest difference with the absolute gap between the node value and k.',
      'Return 0 immediately when that gap is 0.',
      'Move to the left child when k is smaller than the node value, otherwise move to the right child.',
      'Return the closest difference after the path ends.',
    ],
    example: {
      input: 'root = [10, 2, 11, 1, 5, N, N, N, N, 3, 6], k = 13',
      steps: [
        'At 10 the gap is 3. Because 13 is larger, the walk moves right to 11.',
        'At 11 the gap is 2, which is better, and the right child is empty.',
        'No closer node remains on that path, so the answer is 2.',
      ],
      output: '2',
    },
    pitfalls: [
      'Use the BST order. Visiting every node works but is slower than a single path walk.',
      'An exact match should return 0 at once. Continuing the walk cannot improve on zero.',
      'Compare with absolute difference. The closest node may be larger or smaller than k.',
      'The iterative walk uses constant extra space. A recursive version spends stack space equal to the height.',
    ],
  },

  'common-nodes-in-two-bsts': {
    intuition:
      'Inorder traversal of a BST visits values in sorted order, so the common nodes are exactly the intersection of two sorted streams. Instead of writing both streams into arrays, two stacks walk the trees together. Each stack always holds the path down to the next unread inorder node. The tops are compared like the merge step of two sorted lists. Equal tops are common values and both sides advance into their right subtrees. When one top is smaller, only that side advances. The walk stops when either stack runs out, because no further matches are possible. Only O(height) nodes sit on each stack at once.',
    algorithm: [
      'Push every left child from the first root onto the first stack, and do the same for the second root.',
      'While both stacks are nonempty, compare their top nodes.',
      'If the values match, append the value to the answer, pop both tops, and continue from their right children.',
      'If the first top is smaller, pop it and continue from its right child while leaving the second side still.',
      'Otherwise pop the second top and continue from its right child.',
      'Return the collected values, which are already sorted.',
    ],
    example: {
      input: 'r1 = [5, 1, 10, 0, 4, 7, 9], r2 = [10, 7, 20, 4, 9]',
      steps: [
        'The inorder stream of the first tree begins 0, 1, 4, 5, 7, 9, 10.',
        'The inorder stream of the second tree begins 4, 7, 9, 10, 20.',
        'Merging those streams keeps the shared values 4, 7, 9, and 10.',
      ],
      output: '[4, 7, 9, 10]',
    },
    pitfalls: [
      'Advance only the smaller side when the tops differ. Advancing both sides would skip a possible later match.',
      'After a match, move into both right subtrees. Staying on the same node would duplicate a value or stall.',
      'Do not materialize full inorder arrays unless space is not a concern. The two stacks already expose the next sorted values.',
      'An empty tree has no common nodes with anything. Stop as soon as either stack is empty.',
    ],
  },

  'max-equal-sum-in-3-stacks': {
    intuition:
      'Each array is a stack with its top at index 0. The only allowed move is to discard a prefix of tops from any stack. The largest common remaining sum is found by first totaling every stack, then always discarding from the stack that currently holds the largest remaining sum. Shrinking the heaviest stack is the only way the three totals can meet. When all three sums become equal, that shared value is the maximum possible equal sum, because every earlier step only removed mass from a side that was too heavy. If any stack runs out of elements before the sums match, no common positive total exists and the answer is 0.',
    algorithm: [
      'Compute the sum of every element in each of the three stacks.',
      'Keep an index at the current top of each stack.',
      'While every stack still has elements, return the shared sum when all three totals are equal.',
      'Otherwise subtract the current top from the stack with the largest remaining sum and advance that top index.',
      'Return 0 when any stack is emptied before the sums match.',
    ],
    example: {
      input: 's1 = [3, 2, 1, 1, 1], s2 = [4, 3, 2], s3 = [2, 5, 4, 1]',
      steps: [
        'The initial sums are 8, 9, and 12. Remove 2 from s3, then 5 from s3, leaving sums 8, 9, and 5.',
        'Remove 4 from s2 and 3 from s1. The three remaining sums are all 5.',
        'No larger common total survives those forced removals, so the answer is 5.',
      ],
      output: '5',
    },
    pitfalls: [
      'The first array index is the top. Removals always advance from the front of each list.',
      'Compare the three remaining sums, not the original totals. Only the unpopped suffixes count.',
      'When two stacks tie for the largest sum, either may be reduced. Both keep the same invariant.',
      'An empty stack ends the search with 0. An equal sum of 0 is reported the same way.',
    ],
  },

  'sum-of-all-digit-subsequences': {
    intuition:
      'The task is the sum of every digit across every non-empty subsequence, not the sum of the integers those subsequences spell. Fix one digit. Each of the other n minus 1 digits may either join that subsequence or stay out, so that fixed digit appears in exactly 2 to the power n minus 1 subsequences. Its contribution is therefore its value times that power. Summing over every digit factors into the plain digit sum multiplied by the same power. The product is taken modulo 1000000007. Reading the string once to total the digits is unavoidable, and the power is computed with binary exponentiation.',
    algorithm: [
      'Return 0 when the string is empty.',
      'Add every digit value into a running sum.',
      'Compute 2 to the power n minus 1 under the modulus with binary exponentiation.',
      'Return the digit sum times that power, reduced modulo 1000000007.',
    ],
    example: {
      input: 's = "123"',
      steps: [
        'The digits sum to 6. There are 2 to the power 2 equals 4 subsequences that contain any fixed digit.',
        'Each digit therefore contributes four times its value, for a total of 24.',
        'Listing the subsequences [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3] and adding their digits confirms 24.',
      ],
      output: '24',
    },
    pitfalls: [
      'Count digit appearances inside subsequences. Do not treat a subsequence as a multi-digit integer with place values.',
      'Use modular multiplication. For long strings, 2 to the power n minus 1 overflows a plain 32 bit integer.',
      'An empty string has no subsequences, so return 0 before computing a negative exponent.',
      'Zero digits still occupy subsequence slots. They add nothing to the digit sum, but they still count toward n.',
    ],
  },

  'k-th-missing-in-natural-numbers': {
    intuition:
      'Natural numbers start at 1. After the given distinct values are sorted, the value at index i should have been i plus 1 if nothing were missing. The gap arr[i] minus (i plus 1) is therefore how many naturals are absent before that entry. Those gaps grow as i moves right, so binary search can find the first index where the gap is at least k. At that boundary the k-th missing number equals the index plus k. If every index still shows fewer than k missing numbers, the answer sits after the whole array and equals n plus k.',
    algorithm: [
      'Sort the array in nondecreasing order.',
      'Binary search for the smallest index lo where arr[mid] minus (mid plus 1) is at least k.',
      'While the mid gap is still smaller than k, move the search to the right half.',
      'Otherwise move to the left half.',
      'Return lo plus k.',
    ],
    example: {
      input: 'arr = [2, 3, 4, 7, 11], k = 5',
      steps: [
        'Before 2 there is one missing number, before 7 there are three, and before 11 there are six.',
        'The first index whose missing count reaches 5 is the index of 11.',
        'That index plus k is 4 plus 5, which is 9, the fifth missing natural.',
      ],
      output: '9',
    },
    pitfalls: [
      'Sort first when the input is not already ordered. Binary search needs the missing counts to be monotonic.',
      'The formula uses i plus 1 as the expected value at index i. Off by one here shifts every answer.',
      'If the array contains 1 through n with no gaps, the answer is simply n plus k.',
      'Return lo plus k after the search ends. Do not read arr[lo] when lo equals n.',
    ],
  },

  'repeated-pattern-check': {
    intuition:
      'The string may use only the letters x and y, and it is valid when it is a concatenation of blocks of the form x to the n followed by y to the n. That means each block is a run of one or more x characters followed immediately by a run of equally many y characters. Walking left to right, count the next run of x, then the following run of y. Those two counts must be positive and equal; then the next block begins. A leading y, a shortfall of y after some x run, or leftover x characters at the end all fail. A plain balance counter that only tracks total x minus y is not enough, because it would accept strings such as xxxyyxyy that are not made of clean x n y n blocks.',
    algorithm: [
      'Start an index at the beginning of the string.',
      'While characters remain, count consecutive x characters, then consecutive y characters.',
      'Return false when the x count is zero or the two counts differ.',
      'Otherwise continue with the next block.',
      'Return true after every block succeeds through the end of the string.',
    ],
    example: {
      input: 's = "xxyyxy"',
      steps: [
        'The first block is xx followed by yy, so both counts are 2 and the block is valid.',
        'The next block is x followed by y, so both counts are 1 and the block is valid.',
        'The string ends with no leftover characters, so the answer is true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Require consecutive runs. Mixing x back in after y has started breaks the current block.',
      'An empty x run before a y run is invalid. The string cannot start a block with y.',
      'Equal total counts of x and y are not enough. The pairing must happen block by block.',
      'After the last valid block there must be nothing left. Trailing x characters alone fail.',
    ],
  },

  'xor-of-number-range': {
    intuition:
      'The XOR of every integer from 1 through n follows a short cycle of length 4. When n modulo 4 is 0 the prefix XOR equals n, when it is 1 the prefix equals 1, when it is 2 the prefix equals n plus 1, and when it is 3 the prefix equals 0. Because XOR cancels identical prefixes, the XOR of the closed range from l to r is exactly the prefix through r XOR the prefix through l minus 1. That formula answers the query in constant time without walking the interval.',
    algorithm: [
      'Define a helper that maps n to the XOR of 1 through n using n modulo 4.',
      'Return xorUpto(r) XOR xorUpto(l minus 1).',
      'Treat the empty prefix for l equals 1 as xorUpto(0), which is 0.',
    ],
    example: {
      input: 'l = 4, r = 8',
      steps: [
        'xorUpto(8) is 8 because 8 modulo 4 is 0.',
        'xorUpto(3) is 0 because 3 modulo 4 is 3.',
        '8 XOR 0 equals 8, which matches 4 XOR 5 XOR 6 XOR 7 XOR 8.',
      ],
      output: '8',
    },
    pitfalls: [
      'Use the prefix through l minus 1, not through l. Including l twice would cancel it out of the range.',
      'The cycle depends on n modulo 4. Off by one in the residue cases flips every answer.',
      'xorUpto(0) must return 0 so ranges that start at 1 stay correct.',
      'A loop from l to r is correct but too slow when the bounds are large. Prefer the constant formula.',
    ],
  },

  'min-flips-for-alternate': {
    intuition:
      'A binary string is alternating when it matches either 0101... or 1010.... Those two targets are bitwise complements of each other at every index, so a character that mismatches the first pattern automatically matches the second. Counting mismatches against 0101... is therefore enough: the flip cost for 1010... is n minus that count, and the answer is the smaller of the two.',
    algorithm: [
      'Walk the string once and count positions where the character differs from 0 on even indices and 1 on odd indices.',
      'Let that count be mismatch.',
      'Return the minimum of mismatch and n minus mismatch.',
    ],
    example: {
      input: 's = "001"',
      steps: [
        'The target 010 differs from the string only at index 1, so one flip is enough for that pattern.',
        'The target 101 differs at two positions, which equals length minus one.',
        'The cheaper option needs one flip, so the answer is 1.',
      ],
      output: '1',
    },
    pitfalls: [
      'Only two alternating targets exist for a binary alphabet. Do not search over other patterns.',
      'The complement shortcut assumes every character is 0 or 1. Mixed alphabets would need both counters.',
      'Index parity starts at 0. Flipping which pattern you count against still yields the same minimum.',
      'A full second pass is unnecessary once you store n minus the first mismatch count.',
    ],
  },

  'smallest-subarray-sum-greater-than-x': {
    intuition:
      'All array values are non negative, so a contiguous window sum only grows when the right end moves forward and only shrinks when the left end moves forward. That monotonicity lets one sliding window find every minimal length that beats x. Expand right to include the next value, then shrink left while the sum stays strictly greater than x, remembering the shortest window seen. If no window ever qualifies, the answer is 0.',
    algorithm: [
      'Initialize left at 0, running sum at 0, and minLen at a large sentinel.',
      'For each right index, add arr[right] into the running sum.',
      'While the sum is greater than x, update minLen with the current window length and remove arr[left] while advancing left.',
      'Return 0 when minLen never changed, otherwise return minLen.',
    ],
    example: {
      input: 'arr = [1, 4, 45, 6, 0, 19], x = 51',
      steps: [
        'The prefix 1, 4, 45 sums to 50 and is still not greater than 51.',
        'Adding 6 makes the sum 56, so a valid window appears.',
        'After shrinking from the left, the shortest window whose sum exceeds 51 is 4, 45, 6 with length 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'The condition is strictly greater than x. Equality is not enough to stop shrinking.',
      'This two pointer method needs non negative values. Negatives can make the sum non monotonic.',
      'Return 0 when every prefix stays at most x. Do not return the sentinel length.',
      'Update the answer before removing the left element so the current valid window is recorded.',
    ],
  },

  'longest-subarray-sum-divisible-by-k': {
    intuition:
      'A contiguous sum is divisible by k exactly when two prefix sums leave the same remainder modulo k. To make the segment as long as possible, remember the earliest index where each remainder appeared. Meeting that remainder again at index i gives a candidate length of i minus that earlier index. Remainder 0 is seeded at index minus 1 so a prefix that is itself divisible by k is counted from the start.',
    algorithm: [
      'Allocate an array first of length k filled with a sentinel meaning unseen, and set first[0] to -1.',
      'Scan the array while keeping a running prefix sum.',
      'Normalize the remainder as ((sum % k) + k) % k so negatives land in 0 through k minus 1.',
      'If that remainder was seen before, update the answer with i minus first[rem]; otherwise store i as the first occurrence.',
      'Return the best length found.',
    ],
    example: {
      input: 'arr = [2, 7, 6, 1, 4, 5], k = 3',
      steps: [
        'Prefix remainders include a repeat of remainder 0 between early and later indices that spans length 4.',
        'That window is 7, 6, 1, 4 whose sum 18 is divisible by 3.',
        'No longer valid window exists, so the answer is 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'Store only the first index of each remainder. Overwriting with a later index shortens every later candidate.',
      'Normalize negative mods. In Java sum % k can be negative when the prefix is negative.',
      'Use a 64 bit prefix sum. Large values can overflow a 32 bit accumulator before the mod.',
      'An array of size k beats a hash map under the usual constraint that k is at most about 1e6.',
    ],
  },

  'character-at-position-in-infinite-string': {
    intuition:
      'The infinite string is built by repeated expansion: from the current string S, step t produces S, then t dollar signs, then the reverse of S. Length therefore follows len = 2 * len + t and grows exponentially, so only a logarithmic number of expansions reach any given position. First grow until the length covers pos, then unwind those expansions. A hit inside the dollar block is immediate; a hit in the reversed half mirrors onto the front half; otherwise the position stays in the front half.',
    algorithm: [
      'Start with len equal to s.length, target equal to pos, and step equal to 0.',
      'While len is less than target, increment step and set len to 2 * len + step.',
      'While target is still past the original string length, let prevLen be (len - step) / 2.',
      'If target sits in the open dollar interval after prevLen, return dollar.',
      'If target sits in the reversed half, replace target with len - target + 1.',
      'Set len to prevLen, decrement step, and continue.',
      'Return s.charAt(target - 1).',
    ],
    example: {
      input: 's = "ab", pos = 5',
      steps: [
        'One expansion makes ab$ba with length 5, which already covers position 5.',
        'Position 5 lies in the reversed half, so it mirrors to position 1.',
        'That maps to the first character of the original string, which is a.',
      ],
      output: 'a',
    },
    pitfalls: [
      'Positions are one based. Convert with charAt(target - 1) only after the walk finishes.',
      'Use 64 bit lengths while expanding. Intermediate lengths can exceed a 32 bit int even when pos fits in one.',
      'Mirror with len - target + 1 for the reversed half. Off by one here picks the wrong original character.',
      'Do not materialize the expanded string. Building it explicitly is linear in the huge length and will time out.',
    ],
  },

  'two-pairs-with-same-sum': {
    intuition:
      'The task is four distinct indices forming two pairs with equal sums, and among all answers the lexicographically smallest index quadruplet wins. Enumerating pairs in order of (i, j) visits them from earliest to latest. Store the first pair for each sum. Any later pair with that sum is already later in lexicographic pair order, so if the four indices are distinct the candidate (first, current) is a valid ordered answer. Scanning every such candidate and keeping the minimum quadruplet yields the global lex best in quadratic time.',
    algorithm: [
      'Create a map from pair sum to the first index pair that produced it.',
      'For every i < j, compute sum = arr[i] + arr[j].',
      'If the sum is new, store (i, j) and continue.',
      'Otherwise let (a, b) be the stored pair. Skip when any index collides with i or j.',
      'Form the candidate [a, b, i, j] and keep it when it is lexicographically smaller than the best so far.',
      'Return the best candidate, or four minus ones when none exists.',
    ],
    example: {
      input: 'arr = [3, 4, 7, 1, 2, 9, 8]',
      steps: [
        'Pairs that sum to 10 include (0, 2) for 3 + 7 and (3, 5) for 1 + 9.',
        'Those four indices are distinct, so [0, 2, 3, 5] is a valid candidate.',
        'No lexicographically smaller valid quadruplet exists, so that is the answer.',
      ],
      output: '[0, 2, 3, 5]',
    },
    pitfalls: [
      'Keep the lexicographically smallest result. Returning the first collision found can miss an earlier quadruplet from another sum.',
      'Require four distinct indices. Two pairs that share a vertex are invalid even when the sums match.',
      'Do not require b < c. Only the pair order (a, b) before (c, d) matters, and the scan already enforces that.',
      'Building every pair list and rescanning them can reach O(n^4). One stored pair per sum is enough for the expected method.',
    ],
  },

  'geeks-destination-with-special-jump': {
    intuition:
      'Geek walks with an a forward then b back cycle, and for each jump length j the best time is T(d minus j) plus one second for the jump. Those times form a sparse sequence: a solid block 1 through a plus 1, then repeating gaps of length 2b. The sum of all sequence values up to t is therefore the triangular number t(t plus 1) over 2 minus the sum of the missing blocks, which has a closed form. Summing over every j in [l, r] becomes a prefix difference on that sequence, with jumps j at least d each contributing time 1 on their own.',
    algorithm: [
      'If r is at least d, add one for every jump from max(l, d) through r.',
      'Restrict the remaining jumps to [l, min(r, d minus 1)] so the remaining distance is positive.',
      'Let t1 be the jump time for the largest remaining distance and t0 the jump time just before the smallest.',
      'Add prefix(t1) minus prefix(t0) modulo 1000000007.',
      'prefix(t) is t(t plus 1)/2 minus the summed missing 2b blocks that start at a plus 2 and repeat every a plus b.',
    ],
    example: {
      input: 'a = 2, b = 1, d = 5, l = 3, r = 4',
      steps: [
        'For j = 3 the remaining distance is 2, so the jump time is 3.',
        'For j = 4 the remaining distance is 1, so the jump time is 2.',
        'The sum of those times is 5, which matches the sample.',
      ],
      output: '5',
    },
    pitfalls: [
      'Always reduce the answer modulo 1000000007. Large [l, r] ranges overflow a raw 64 bit total past the expected residue.',
      'Count j greater than or equal to d separately. Those positions all share time 1 and break a naive prefix difference.',
      'Use modular multiplication with the modular inverse of 2 when summing triangular numbers and block totals.',
      'T(x) for x at most a is simply x. Extra cycle counting starts only after the first forward run.',
    ],
  },

  'range-vowel-count-queries': {
    intuition:
      'Each query asks how many vowels sit inside an inclusive index range. Scanning the substring for every query is linear per query and too slow when both the string and the query list are long. A prefix array of vowel counts turns each range into a pair of lookups: the count up to r minus the count before l.',
    algorithm: [
      'Allocate pref of length n plus 1 with pref[0] equal to 0.',
      'For each index i, set pref[i + 1] to pref[i] plus one when s[i] is a vowel.',
      'For every query [l, r], append pref[r + 1] minus pref[l] to the answer list.',
      'Treat only lowercase a, e, i, o, u as vowels unless the statement says otherwise.',
    ],
    example: {
      input: 's = "geeks", queries = [[0, 2], [1, 4], [0, 4]]',
      steps: [
        'The prefix vowel counts become 0, 0, 1, 2, 2, 2.',
        'Query [0, 2] is 2 minus 0, which is 2 for the two e characters.',
        'Queries [1, 4] and [0, 4] likewise equal 2.',
      ],
      output: '[2, 2, 2]',
    },
    pitfalls: [
      'Use pref[r + 1] minus pref[l]. Off by one on either end drops a boundary character.',
      'Build the prefix once. Recomputing vowel counts inside each query loses the linear overall bound.',
      'Only count the five vowels. Letters such as y are consonants here.',
      'Pre-size the result list when the language allows it to avoid repeated growth of the answer array.',
    ],
  },

  'count-edges-in-graph': {
    intuition:
      'An undirected adjacency list stores every edge twice, once at each endpoint. The handshaking lemma therefore says the edge count is exactly half the sum of all neighbor list lengths. Adding those sizes in one pass and dividing by two avoids filtering with index comparisons and still runs in linear time over the graph.',
    algorithm: [
      'Initialize degSum to 0.',
      'For each vertex, add the size of its adjacency list to degSum.',
      'Return degSum divided by 2.',
    ],
    example: {
      input: 'adj for vertices 0..3 with edges 0-1, 0-2, 1-2, 2-3',
      steps: [
        'The list sizes are 2, 2, 3, and 1, which sum to 8.',
        'Half of 8 is 4, matching the four undirected edges.',
      ],
      output: '4',
    },
    pitfalls: [
      'This formula assumes each undirected edge appears in both adjacency lists. A directed representation would not divide by two.',
      'Self loops break the simple half sum unless the problem states how they are stored.',
      'Do not sort or rebuild the graph. A single degree sum is enough.',
      'Use integer division only after the full sum. Rounding early loses edges when the running total is odd mid way.',
    ],
  },

  'path-exists-between-two-vertices': {
    intuition:
      'The question is ordinary reachability on a graph given as an adjacency list. A BFS (or DFS) from u explores every vertex that can be reached by following edges. If v appears during that search, a path exists; if the reachable component is exhausted without seeing v, it does not. Marking visited vertices keeps the work linear in the size of the explored component.',
    algorithm: [
      'Return true immediately when u equals v.',
      'Allocate a visited array and a queue, then enqueue u and mark it visited.',
      'While the queue is not empty, pop a node and scan its neighbors.',
      'Skip already visited neighbors. If a neighbor equals v, return true; otherwise mark it and enqueue it.',
      'Return false after the queue drains.',
    ],
    example: {
      input: 'edges 0-1, 1-2, 2-3 with query u = 0, v = 3',
      steps: [
        'BFS starts at 0 and reaches 1, then 2, then 3.',
        'When 3 is discovered the search returns true.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Mark a vertex visited when it is enqueued, not when it is dequeued, to avoid duplicate queue entries.',
      'Handle u equals v before searching. An empty path is still a valid path.',
      'ArrayDeque is a better Java queue than LinkedList for this BFS.',
      'Directed and undirected inputs both work with the same search; only the adjacency list construction changes.',
    ],
  },


  'minimum-edges-between-two-vertices': {
    intuition:
      'In an unweighted graph the fewest edges between two vertices is exactly the breadth first search distance. Expand from u level by level. The first time v appears, the current level number is the answer. If the searchable component ends without seeing v, no path exists and the result is minus one.',
    algorithm: [
      'Return 0 immediately when u equals v.',
      'Start a queue with u, mark u visited, and set edges to 0.',
      'While the queue is not empty, process one full level and increase edges by one.',
      'For every neighbor of the current level, return edges as soon as v is found; otherwise enqueue unseen neighbors and mark them visited.',
      'Return -1 if the queue empties without finding v.',
    ],
    example: {
      input: 'edges 0-1, 1-2, 2-3 with query u = 0, v = 3',
      steps: [
        'Level 1 reaches 1.',
        'Level 2 reaches 2.',
        'Level 3 reaches 3, so the minimum edge count is 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Use BFS, not DFS. Depth first search can discover a longer route before a shorter one.',
      'Mark visited when enqueueing. Delayed marking can push the same vertex many times.',
      'Handle u equals v before searching. The empty path has length 0.',
      'If the graph is disconnected and v is unreachable, return -1 rather than a partial distance.',
    ],
  },


  'count-paths-between-two-vertices': {
    intuition:
      'Because the graph is a directed acyclic graph, the number of ways to reach the destination from any vertex is a fixed subproblem. Recursively ask every outgoing neighbor how many paths it contributes to v, then store that sum so the same vertex is never expanded twice. Reaching v itself counts as one completed path. Taking the running total modulo one billion seven keeps large path counts inside the required range. Without memoization the same DAG suffixes would be recounted exponentially many times, so caching is what makes the solution linear in the number of vertices and edges.',
    algorithm: [
      'Allocate a dp array of size V filled with -1 to mark uncomputed vertices.',
      'DFS from the current vertex: if it equals v, return 1.',
      'If dp[curr] is already set, return that cached value.',
      'Otherwise sum dfs(neighbor) for every outgoing edge, reduce modulo 1e9+7, store the result in dp[curr], and return it.',
      'The answer is dfs(u).',
    ],
    example: {
      input: 'adj = [[1,2,4],[3,4],[4],[2],[]], u = 0, v = 4',
      steps: [
        'From 0 the search branches to 1, 2, and 4.',
        'Direct edge 0 to 4 contributes one path. Paths through 1 and through 2 contribute three more after memoized reuse of node 4.',
        'The total is 4.',
      ],
      output: '4',
    },
    pitfalls: [
      'This memoization assumes a DAG. Cycles can create infinitely many walks, which is why the problem forbids them.',
      'Return answers modulo 1e9+7. Raw path counts can exceed a 32 bit int.',
      'Initialize memo to -1, not 0. Zero is a valid answer when a vertex cannot reach v.',
      'u equals v is one empty path and should return 1, which the base case already handles.',
    ],
  },


  'bipartite-graph': {
    intuition:
      'A graph is bipartite exactly when it is 2 colorable, which fails if and only if some odd length cycle exists. Run BFS from every still uncolored vertex so disconnected pieces are covered. Color the start with 0, then give each neighbor the flipped bit. If a neighbor is already colored and matches the current vertex, the edge sits inside one part and the coloring is impossible. ArrayDeque keeps the BFS queue cheap, and XOR with one flips the color without a modulo.',
    algorithm: [
      'Allocate a color array filled with -1 meaning uncolored.',
      'For each vertex that is still -1, set color 0 and enqueue it.',
      'While the queue is not empty, pop a vertex and scan its adjacency list.',
      'Uncolored neighbors get prev XOR 1 and are enqueued. A neighbor with the same color returns false.',
      'Return true after every component finishes without a conflict.',
    ],
    example: {
      input: 'square 0-1-2-3-0 plus an isolated vertex 4',
      steps: [
        'BFS from 0 colors 0 and 2 with 0, and 1 and 3 with 1, with no conflict.',
        'Vertex 4 starts a new component, gets color 0, and has no edges.',
        'All components succeed, so the graph is bipartite.',
      ],
      output: 'true',
    },
    pitfalls: [
      'Always restart from every uncolored vertex. Coloring only from 0 misses odd cycles in other components.',
      'Self loops force the same vertex to be both colors and must return false.',
      'Use a real queue such as ArrayDeque. LinkedList works but allocates more per operation.',
      'DFS 2 coloring is equally correct. The important invariant is opposite colors on every edge.',
    ],
  },


  'm-coloring-problem': {
    intuition:
      'Graph coloring asks whether each vertex can get one of m labels so no edge is monochromatic. With V at most 20 the right tool is backtracking: assign colors vertex by vertex and abandon a branch as soon as a neighbor clash appears. Ordering vertices by decreasing degree surfaces tight constraints early and prunes more of the tree. Before searching, note that every simple graph is colorable with maxDegree plus one colors by the greedy bound, so that case returns true immediately. Self loops make coloring impossible because a vertex would need two different colors at once.',
    algorithm: [
      'Scan the adjacency list for self loops and for the maximum degree Delta.',
      'If m is at least Delta plus one, return true.',
      'Sort vertex indices by decreasing degree to build the search order.',
      'DFS on the next vertex in that order: try colors 1..m that do not appear on any neighbor, recurse, then undo.',
      'Return true when every vertex is colored, otherwise false after all colors fail.',
    ],
    example: {
      input: 'triangle adj = [[1,2],[0,2],[0,1]], m = 2 and m = 3',
      steps: [
        'With m = 2 every assignment leaves some edge with matching ends, so the search returns false.',
        'With m = 3 the greedy bound already allows an immediate true, and an explicit coloring also exists.',
      ],
      output: 'false, then true',
    },
    pitfalls: [
      'Check neighbor colors only among already painted vertices. Uncolored neighbors have color 0 and never block a choice.',
      'Do not confuse this decision problem with finding the chromatic number. You only need feasibility for the given m.',
      'm greater than or equal to Delta plus one is always enough, but fewer colors may still work, so still search when the bound does not apply.',
      'Worst case remains exponential. The degree order and early bound only improve typical runtime under V <= 20.',
    ],
  },


  'count-strongly-connected-components': {
    intuition:
      'A strongly connected component is a maximal set of vertices where every pair can reach each other along directed paths. Tarjan finds all of them in one DFS. Each vertex gets a discovery time and a low link value, the earliest discovery reachable through the DFS tree and on stack back edges. Vertices stay on a stack while their component is still open. When a vertex has low equal to discovery, nothing above it on the stack can escape to an earlier ancestor, so that vertex roots an SCC: pop until it appears and count one component. Starting DFS from every unvisited vertex covers the whole graph.',
    algorithm: [
      'Initialize disc, low, and state arrays, plus an explicit integer stack and a timer.',
      'DFS on each unvisited u: set disc and low to the next timer, push u, mark on stack.',
      'For each neighbor v, recurse if unvisited and take min low, or if v is on stack take min with disc[v].',
      'If low[u] equals disc[u], pop the stack until u, mark those nodes done, and increment the SCC count.',
      'Return the SCC count after every vertex is processed.',
    ],
    example: {
      input: 'adj = [[1],[2],[0],[4],[]]',
      steps: [
        'DFS through 0,1,2 finds low values that collapse {0,1,2} into one SCC when 0 is the root.',
        'Later starts at 3 and 4 each form singleton components, for a total of 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Only use on stack neighbors when updating low with disc[v]. Finished nodes must not pull the low link backward incorrectly.',
      'Pop the entire component when a root is found. Leaving nodes on the stack corrupts later components.',
      'Isolated vertices and self loops are valid SCCs and must still be counted.',
      'Kosaraju with two DFS passes is an alternative with the same asymptotic cost.',
    ],
  },


  'ancestor-nodes-in-dag': {
    intuition:
      'An ancestor of v is any vertex that can reach v along directed edges. Running a separate search for every vertex repeats the same work many times. Instead, visit vertices in topological order so every parent is complete before its children are touched. Then the ancestors of v are simply the union, over each parent u, of the ancestors of u plus u itself. Storing every set as a bitset turns that union into a word by word OR, handling 64 vertices per operation. Reading the set bits from low to high produces each answer list already in ascending order, so no sorting is needed.',
    algorithm: [
      'Compute in degrees and seed a queue with every vertex of in degree zero.',
      'Pop vertices in Kahn order. For each edge u to v, OR the bitset of u into the bitset of v and set bit u.',
      'Decrement the in degree of v and enqueue it when it reaches zero.',
      'For each vertex, scan its bitset word by word and emit the index of every set bit.',
    ],
    example: {
      input: 'adj = [[3,4],[3],[4,7],[5,6,7],[6],[],[],[]]',
      steps: [
        'Vertex 3 receives bits 0 and 1 from its parents.',
        'Vertex 6 merges the sets from 3 and 4, collecting 0, 1, 2, 3 and 4.',
        'Every list comes out sorted because bits are read from low to high.',
      ],
      output: '[[],[],[],[0,1],[0,2],[0,1,3],[0,1,2,3,4],[0,1,2,3]]',
    },
    pitfalls: [
      'Merge only after the parent is final. Processing out of topological order misses ancestors that arrive later.',
      'Remember to add the parent itself, not just the parent ancestors.',
      'A per vertex reverse DFS works but costs V times (V + E) and allocates a fresh visited array each time.',
      'The output alone can hold V squared entries, so that term cannot be beaten.',
    ],
  },


  'shortest-path-with-at-most-k-nodes': {
    intuition:
      'Plain Dijkstra finds the cheapest path but ignores how many nodes it passes through, so it can return a cheap route that is too long. Bellman-Ford fits better because its rounds naturally count edges: after r rounds, every stored cost uses at most r edges. Allowing k intermediate nodes means at most k + 1 edges, so we run exactly k + 1 rounds. The key detail is relaxing each round only from the previous round costs, otherwise one round could chain several edges together and break the limit. If a round improves nothing, no later round can either, so we stop early.',
    algorithm: [
      'Fill cost with infinity and set cost[src] = 0.',
      'Repeat k + 1 times: copy cost into a second buffer called next.',
      'For each edge (u, v, w) with cost[u] finite, lower next[v] to cost[u] + w when that is cheaper.',
      'Swap the two buffers. Stop early if no value changed during the round.',
      'Return cost[dst], or -1 if it is still infinity.',
    ],
    example: {
      input: 'edges = [[0,1,10],[1,2,20],[1,3,10],[2,5,30],[3,4,10],[4,5,10]], src = 0, dst = 5, k = 2',
      steps: [
        'The route 0, 1, 3, 4, 5 costs 40 but uses three intermediate nodes, which is over the limit.',
        'Three rounds allow at most three edges, so the best valid route is 0, 1, 2, 5 with cost 60.',
      ],
      output: '60',
    },
    pitfalls: [
      'Never relax in place within a round. Reading values written in the same round lets a path use more edges than allowed.',
      'k counts intermediate nodes, so the number of rounds is k + 1, not k.',
      'Skip edges whose source is still infinity to avoid overflow when adding the weight.',
      'Reuse two arrays instead of cloning every round to avoid repeated allocation.',
    ],
  },

  'total-point-counts-from-intervals': {
    intuition:
      'Each interval adds the same count to every point from l through r. Adding that count separately at every point inside the interval repeats work in proportion to the length of the interval. A difference array records only the places where the contribution changes. Adding count at index l starts the contribution there. Subtracting count at index r + 1 ends it immediately after r. When r is the last point, there is no position after it, so that subtraction is skipped. A prefix sum from left to right then accumulates every change, and each position receives the total of all intervals that cover it. The array that will be returned can store these differences, so the prefix sum is computed in place and no second array is needed.',
    algorithm: [
      'Create the result array of length n, initially filled with zeros.',
      'For each interval [l, r, count], add count to result[l].',
      'If r + 1 is less than n, subtract count from result[r + 1].',
      'Scan from index 1 to n - 1 and add result[i - 1] to result[i].',
      'Return the result array, where each index now holds the total count at that point.',
    ],
    example: {
      input: 'n = 5, intervals = [[0, 1, 9], [1, 3, 5], [2, 4, 7]]',
      steps: [
        'Interval [0, 1, 9] adds 9 at index 0 and subtracts 9 at index 2.',
        'Interval [1, 3, 5] adds 5 at index 1 and subtracts 5 at index 4.',
        'Interval [2, 4, 7] adds 7 at index 2. It ends at the last point, so nothing is subtracted after it.',
        'The difference array is [9, 5, -2, 0, -5].',
        'The prefix sums are 9, 14, 12, 12, and 7.',
      ],
      output: '[9, 14, 12, 12, 7]',
    },
    pitfalls: [
      'The points are numbered from 0 to n - 1, so l and r are used directly as indices.',
      'The interval includes r, so the contribution is cancelled at r + 1.',
      'Skip the cancellation when r + 1 equals n, because that index is outside the array.',
      'The difference array must be converted with a prefix sum before it is returned.',
      'With up to 10^5 intervals and a count of up to 10^4, a point total reaches at most 10^9, which still fits in an int.',
    ],
  },

  'largest-permutation-with-corner-insertions': {
    intuition:
      'Values arrive in a fixed order, and each one can only go to the front or the back of the sequence built so far. To make the result as large as possible in dictionary order, the first position matters most. A new value that is at least as large as the current front should therefore go to the front, and a smaller value should go to the back so it does not push the larger one away. Following this rule, the front is always the largest value seen so far. The final sequence is then the front values from newest to oldest, followed by the back values in arrival order. One buffer can hold both groups. Front values fill it from the right end moving left, which already places the newest first, and back values fill it from the left end moving right. No reversal or shifting is needed.',
    algorithm: [
      'Create a buffer of length n, with one pointer at the right end for front values and one at the left end for back values.',
      'Read the values in order while remembering the current front.',
      'If the value is at least the current front, make it the new front and write it at the next free slot from the right.',
      'Otherwise write it at the next free slot from the left.',
      'Copy the front group from the buffer into the result, then copy the back group after it.',
      'Return the result.',
    ],
    example: {
      input: 'arr = [3, 1, 4, 2, 5]',
      steps: [
        'Place 3. The sequence is [3].',
        '1 is smaller than 3, so it goes to the back: [3, 1].',
        '4 is larger than 3, so it goes to the front: [4, 3, 1].',
        '2 is smaller than 4, so it goes to the back: [4, 3, 1, 2].',
        '5 is larger than 4, so it goes to the front: [5, 4, 3, 1, 2].',
      ],
      output: '[5, 4, 3, 1, 2]',
    },
    pitfalls: [
      'Sorting in descending order is not allowed. The values must be inserted in the order they are given.',
      'Compare with the current front, not with the previous value in the array.',
      'Inserting at index 0 of an array list shifts every element, which makes the whole process quadratic.',
      'The front group must be read from newest to oldest, while the back group keeps its arrival order.',
    ],
  },

  'longest-equal-subarray-with-k-increments': {
    intuition:
      'A subarray can be made equal only by raising its smaller values, so every element must be brought up to the largest value already inside that subarray. The number of increments needed is that maximum multiplied by the length, minus the sum of the subarray. A sliding window keeps both the sum and the maximum as the right end moves forward. The maximum is tracked with a deque of indices whose values decrease from front to back, so the front index always holds the current maximum. When the cost of the window exceeds k, the left end moves forward and the sum is reduced. If the index leaving the window is the front of the deque, that maximum is discarded. Each index enters and leaves the deque once, so the whole scan is linear. The cost can be far larger than a 32 bit integer, because a value can be one billion and the window can hold one hundred thousand elements, so the sum and the product are kept in 64 bit integers.',
    algorithm: [
      'Start with an empty window, a sum of 0, and an empty decreasing deque of indices.',
      'For each right index, add the value to the sum.',
      'Remove indices from the back of the deque while their values are at most the new value, then add the right index.',
      'While the maximum times the window length, minus the sum, is greater than k, subtract the left value, drop the front index if it is the left index, and move left forward.',
      'Record the window length whenever it is longer than the best length seen.',
      'Return the best length after the last index.',
    ],
    example: {
      input: 'arr = [2, 4, 8, 5, 9, 6], k = 6',
      steps: [
        'The window [2, 4] needs 2 increments, which is within 6, so its length 2 is recorded.',
        'Adding 8 makes the cost 10. Dropping 2 leaves [4, 8], whose cost is 4.',
        'Adding 5 makes the cost 7. Dropping 4 leaves [8, 5], whose cost is 3.',
        'Adding 9 gives [8, 5, 9]. The maximum is 9 and the cost is 5, so length 3 is recorded.',
        'Adding 6 raises the cost above 6. The window shrinks until it is valid again, and the best length stays 3.',
      ],
      output: '3',
    },
    pitfalls: [
      'Elements can only increase, so the target value of a window is its current maximum.',
      'When two equal maxima are present, keep the later index so the maximum stays available after the earlier one leaves.',
      'Subtract the left value from the sum before moving the left index forward.',
      'Store the window sum and the product of the maximum and the length in a 64 bit integer.',
      'k may be 0. The answer is then the longest run of values that are already equal, and a single element is always valid.',
    ],
  },

  'nth-term-of-product-sequence': {
    intuition:
      'The array holds the first k terms, and the requested index is zero based. Every later term is the product of the previous k terms, taken modulo 1000000007. Multiplying those k values again for every new term would repeat the same work. A window of k suffix products avoids that. Every k steps the window is rebuilt from the current terms. Between rebuilds, the front suffix covers the older terms still inside the window, and a running product covers the terms generated since the last rebuild. Their product is the next term. The window then drops its oldest entry and stores the new term in that place. The product is never divided, so the scan stays linear and a zero term would remain correct.',
    algorithm: [
      'If n is smaller than k, return arr[n] modulo 1000000007.',
      'Copy the first k terms into a window, reduced modulo 1000000007.',
      'For each index from k through n, rebuild the suffix products when the previous rebuild has been used up.',
      'Set the next term to the front suffix multiplied by the running product of terms generated since that rebuild.',
      'Replace the oldest window entry with the new term and multiply the running product by that term.',
      'Return the last generated term.',
    ],
    example: {
      input: 'n = 5, arr = [1, 2]',
      steps: [
        'The given terms are the values at index 0 and index 1.',
        'The term at index 2 is 1 times 2, which is 2.',
        'The term at index 3 is 2 times 2, which is 4.',
        'The term at index 4 is 4 times 2, which is 8.',
        'The term at index 5 is 8 times 4, which is 32.',
      ],
      output: '32',
    },
    pitfalls: [
      'The index is zero based, so n = 5 asks for the term at index 5, not the fifth term in one based counting.',
      'Take the modulus after every multiplication. A product of values near one billion does not fit in a 32 bit integer.',
      'When n equals the array length, the answer is the product of all the given terms.',
      'Rebuilding the suffix products every k steps is required. The old suffixes stop matching once every original term has left the window.',
    ],
  },

  'minimum-deques-to-sort-array': {
    intuition:
      'The deques are concatenated at the end, so each deque must hold a block of consecutive values from the sorted order. The useful question is therefore the order in which the values of one block arrive. Inside a deque, a new value goes on the front when it is smaller than everything already there and on the back when it is larger. Read in sorted order, the values on the front arrived from latest to earliest, and the values on the back arrived from earliest to latest. Their original positions first decrease and then increase, like a valley. If the sorted values are walked in order and their positions rise and then fall again, the valley has ended and a new deque must start. Each such peak in the position sequence adds one deque, so the answer is the number of peaks plus one. Packing each value with its index into one long lets a primitive sort order them by value without boxing.',
    algorithm: [
      'Return 0 for an empty array.',
      'For each index, build a long with the value in the high 32 bits and the index in the low 32 bits.',
      'Sort these keys. Because the values are distinct, they are ordered by value.',
      'Recover each original index by casting a key to an int.',
      'Count the positions in the middle of the sequence whose index is larger than both neighboring indices.',
      'Return that peak count plus one.',
    ],
    example: {
      input: 'arr = [3, 6, 0, 9, 5, 4]',
      steps: [
        'In sorted order the values are 0, 3, 4, 5, 6, 9, at original indices 2, 0, 5, 4, 1, 3.',
        'The index 5 is larger than both of its neighbors 0 and 4, so it is a peak.',
        'No other index is larger than both of its neighbors.',
        'One peak means two deques, for example [0, 3, 4] and [5, 6, 9].',
      ],
      output: '2',
    },
    pitfalls: [
      'Values must be processed in the given order. Sorting first and placing them into one deque ignores that rule.',
      'Compare original indices in sorted value order, not the values themselves.',
      'Only a rise followed by a fall forces a new deque. A sequence that only falls or only rises fits in one deque.',
      'Shift the value as a long before combining it with the index, or the high bits are lost.',
      'Sorting boxed indices with a comparator gives the same answer but is noticeably slower than sorting primitive keys.',
    ],
  },

  'lexicographically-largest-bitonic-sequence': {
    intuition:
      'A bitonic sequence rises strictly to a peak and then falls strictly. Values must stay inside [l, r], so the peak should be r, and each side can use at most r minus l distinct values below the peak. That limits the total length to 2 times (r minus l) plus 1, and any longer request is impossible. To make the sequence as large as possible in dictionary order, the first value should be as high as possible. The highest possible first value is r minus 1, placed just before the peak, because the sequence must rise at least once. That works whenever the falling side can hold the remaining n minus 2 values. If it cannot, the falling side takes every value from r minus 1 down to l, and the rising side must start lower to supply the missing length. Once both side lengths are known, the values are written directly into the result: a rising run that ends at r, followed by a falling run that counts down from r minus 1.',
    algorithm: [
      'Compute the span r minus l as a 64 bit value.',
      'If n is greater than 2 times the span plus 1, return [-1].',
      'If n minus 2 is at most the span, use one value before the peak and n minus 2 values after it.',
      'Otherwise use the whole span after the peak and the remaining n minus 1 minus span values before it.',
      'Write the rising run from r minus left up to r, then write r minus 1, r minus 2, and so on for the falling run.',
      'Return the filled array.',
    ],
    example: {
      input: 'n = 7, l = 2, r = 5',
      steps: [
        'The span is 3, so at most 2 times 3 plus 1, which is 7, values fit. The length 7 is possible.',
        'After the peak there is room for only 3 values, which is fewer than n minus 2 = 5.',
        'The falling side uses 3 values and the rising side uses 7 minus 1 minus 3, which is 3 values.',
        'The rising run is 2, 3, 4, 5, and the falling run is 4, 3, 2.',
      ],
      output: '[2, 3, 4, 5, 4, 3, 2]',
    },
    pitfalls: [
      'Both sides must change strictly, so a value cannot repeat next to the peak.',
      'Return [-1] only when n is larger than 2 times (r minus l) plus 1.',
      'Prefer a short rising side. Starting the sequence lower makes it smaller in dictionary order.',
      'Compute r minus l in a 64 bit integer. A very wide range overflows a 32 bit subtraction.',
      'Writing directly into an int array avoids the boxed deque and the copy used by a simpler construction.',
    ],
  },

  'minimum-subsets-with-distinct': {
    intuition:
      'No subset may contain the same value twice. If some value shows up f times, each of its copies has to land in a different subset, so at least f subsets are needed. The largest such f over the whole array is both the lower bound and the answer. Once that many subsets exist, any other value can spread its copies across them one by one, because it appears no more often. There is no need to build the subsets at all. Counting how often each value occurs and taking the biggest count is enough. Values can be as large as one billion, so a hash map is the practical way to keep those counts, and the largest count can be tracked during the same pass.',
    algorithm: [
      'Create a hash map from value to count, with room reserved for every element, and set the best count to 0.',
      'For each value in the array, increase its count in the map by one.',
      'If that count is larger than the best count, make it the new best.',
      'Return the best count after the last element.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 3]',
      steps: [
        'After reading 1, its count is 1 and the best count is 1.',
        'Reading 2 and the first 3 also gives counts of 1, so the best count stays 1.',
        'The second 3 raises the count of 3 to 2, and the best count becomes 2.',
        'Two subsets are enough. One possible split is [1, 2, 3] and [3].',
      ],
      output: '2',
    },
    pitfalls: [
      'The answer is the highest frequency of a single value. Counting how many values are repeated gives the wrong result.',
      'Different values may share a subset, so the number of distinct values does not decide the answer.',
      'Avoid an array indexed directly by value. A value of one billion would need an impractically large array.',
      'An array with a single element, or with all distinct elements, needs one subset.',
    ],
  },

  'initial-arrangement-of-cards': {
    intuition:
      'The removal process is fixed: for each k from 1 to n, the front card moves to the back k times, and the card then at the front must be k. The initial order is the unique deck that makes every one of those checks succeed. Building that deck forward is awkward, because each move depends on the cards still left. It is easier to decide, for each k, which empty seat card k must occupy. Start with n empty seats and treat the first seat as the front. For card k, skip k seats that are still empty, wrapping around when the end is reached, and place k in the seat that becomes the front after those skips. After the placement, the next front is the empty seat that followed the one just filled. Finding the kth empty seat by scanning the array each time would be too slow for n up to 100000. A Fenwick tree stores how many empty seats lie in each range, so that seat can be found in logarithmic time, and the seat is then marked as filled.',
    algorithm: [
      'Create an answer array of length n and a Fenwick tree with every position marked empty.',
      'Set the number of empty seats to n and the front index among those seats to 0.',
      'For each card k from 1 to n, move the front forward by k seats, wrapping with the current number of empty seats.',
      'Ask the tree for the empty seat at that front index, write k into that seat, and mark the seat as filled.',
      'Decrease the number of empty seats by one. The stored front index already points at the next seat to consider.',
      'Copy the answer array into a list and return it.',
    ],
    example: {
      input: 'n = 4',
      steps: [
        'Card 1 moves the front by 1 among 4 empty seats and lands in the second seat. The deck is now empty, 1, empty, empty.',
        'Card 2 moves the front by 2 among the 3 remaining seats and lands in the first seat. The deck is now 2, 1, empty, empty.',
        'Card 3 moves the front by 3 among the 2 remaining seats and lands in the fourth seat. The deck is now 2, 1, empty, 3.',
        'Card 4 takes the last empty seat. The deck is 2, 1, 4, 3.',
      ],
      output: '[2, 1, 4, 3]',
    },
    pitfalls: [
      'The move count wraps around the cards that are still present. Using k without the remainder places the card in the wrong seat.',
      'After a card is placed, the next front is the following unused seat, not the start of the deck.',
      'The Fenwick query is one based, so the front index must be increased by one before the search.',
      'n = 1 returns the single card 1. There is no move that changes that deck.',
    ],
  },

  'split-into-sorted-subsequences': {
    intuition:
      'Every element must belong to exactly one subsequence, and each subsequence must be strictly decreasing. Equal values can never sit in the same subsequence, and neither can a value that is followed later by a larger or equal value. A longest non decreasing subsequence is therefore a lower bound: none of its elements can share a strictly decreasing subsequence, so at least that many subsequences are required. That lower bound is also achievable. Process the array from left to right and keep the last value of each subsequence. A new value can extend the subsequence whose last value is the smallest one still strictly greater than it, because that choice leaves the larger ends free for later values. The number of subsequences at the end equals the length of the longest non decreasing subsequence. The tails used to measure that length stay sorted, so the right tail can be found with binary search, and a value that is at least the last tail can be appended without searching.',
    algorithm: [
      'Create an empty array of tails.',
      'For each value, if the tails are empty or the value is at least the last tail, append it.',
      'Otherwise binary search for the first tail that is strictly greater than the value and replace that tail.',
      'After every value has been processed, return the number of tails.',
    ],
    example: {
      input: 'arr = [3, 5, 1, 2]',
      steps: [
        'Place 3, then 5. The tails are 3 and 5, because 5 cannot follow 3 in a decreasing subsequence.',
        '1 is smaller than both tails. It replaces 3, the smallest tail still greater than 1.',
        '2 replaces 5. The tails are 1 and 2.',
        'Two tails means two subsequences, such as [3, 1] and [5, 2].',
      ],
      output: '2',
    },
    pitfalls: [
      'The subsequences must be strictly decreasing, so equal values need separate subsequences. [3, 3, 3] needs three.',
      'Replace the smallest tail that is strictly greater than the new value, not just any larger tail.',
      'A subsequence keeps the original order. Values cannot be rearranged before they are split.',
      'Appending when the value is at least the last tail is an optimization. The binary search remains necessary when that check fails.',
    ],
  },

  'subarrays-with-max-in-range': {
    intuition:
      'A subarray counts only when its largest value is at least l and at most r. Scanning from left to right, every subarray that ends at the current index can be counted as soon as that index is read. Keep the start of the current window just after the last value that was greater than r. Every subarray ending at the current index and starting inside that window has maximum at most r. Among those starts, only the ones that reach back to a value of at least l have maximum inside the range. When the current value itself lies in [l, r], every start in the window becomes valid. When the current value is below l, the number of valid starts does not change, because the new value cannot become the maximum and cannot break a maximum that was already large enough. A value above r clears the window. Adding the valid count at every index gives the total in one pass.',
    algorithm: [
      'Set the answer, the valid count, and the window start to 0.',
      'For each index, read the value.',
      'If the value is greater than r, clear the valid count and move the window start to the next index.',
      'Otherwise, if the value is at least l, set the valid count to the length of the current window.',
      'Add the valid count to the answer.',
      'Return the answer after the last index.',
    ],
    example: {
      input: 'arr = [1, 2, 3, 4, 5], l = 2, r = 5',
      steps: [
        'At value 1, the valid count stays 0 because no value in range has appeared.',
        'At value 2, the window has length 2, so 2 subarrays ending there are valid. The total is 2.',
        'At value 3, the valid count becomes 3 and the total becomes 5.',
        'At value 4, the valid count becomes 4 and the total becomes 9.',
        'At value 5, the valid count becomes 5 and the total becomes 14.',
      ],
      output: '14',
    },
    pitfalls: [
      'A value below l does not reset the window. It can still belong to a subarray whose maximum is already in range.',
      'A value above r must reset both the valid count and the window start.',
      'Count every ending index. Adding the window length only when the current value is in range misses extensions by smaller values.',
      'The range is inclusive, so a maximum equal to l or equal to r is valid.',
      'With n up to 50000, the answer fits in a 32 bit integer.',
    ],
  },

}

export default gfgExplanations


