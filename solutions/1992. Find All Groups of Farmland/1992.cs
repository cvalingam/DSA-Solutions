// Approach: Farmland groups are rectangles. Start only at top-left corners
// (a farmland cell with none above or to the left), then scan down and right
// to find the bottom-right. Avoid clearing the rectangle so each cell is read
// only when needed.
// Time: O(m * n)  Space: O(1) extra besides the answer
public class Solution {
    private const int Empty = 0;
    private const int Farmland = 1;

    public int[][] FindFarmland(int[][] land) {
        int m = land.Length, n = land[0].Length;
        var result = new List<int[]>();

        for (int row = 0; row < m; row++) {
            for (int col = 0; col < n; col++) {
                if (land[row][col] == Empty
                    || (row > 0 && land[row - 1][col] == Farmland)
                    || (col > 0 && land[row][col - 1] == Farmland)) {
                    continue;
                }

                int endRow = row + 1;
                int endCol = col + 1;
                while (endRow < m && land[endRow][col] == Farmland) {
                    endRow++;
                }
                while (endCol < n && land[row][endCol] == Farmland) {
                    endCol++;
                }

                result.Add(new[] { row, col, endRow - 1, endCol - 1 });
            }
        }

        return result.ToArray();
    }
}
