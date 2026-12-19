// Approach: The split scan needs the heights in order, but a comparison sort
// is the expensive part. If the array is already ascending, leave it. If it is
// strictly descending, reverse it in place. Otherwise radix sort the non
// negative heights in linear time. Then try every split: add k on the left,
// subtract k on the right, skip a split that would make a height negative, and
// keep the smallest gap between the resulting maximum and minimum.
// Complexity: O(n) time, O(n) extra space.
import java.util.Arrays;

class Solution {
    public int getMinDiff(int[] arr, int k) {
        int n = arr.length;
        order(arr);

        int result = arr[n - 1] - arr[0];
        for (int i = 1; i < n; i++) {
            if (arr[i] < k) {
                continue;
            }

            int minHeight = Math.min(arr[0] + k, arr[i] - k);
            int maxHeight = Math.max(arr[i - 1] + k, arr[n - 1] - k);
            result = Math.min(result, maxHeight - minHeight);
        }

        return result;
    }

    private static void order(int[] arr) {
        int n = arr.length;
        if (n < 2) {
            return;
        }

        boolean asc = true;
        boolean desc = true;
        for (int i = 1; i < n; i++) {
            if (arr[i] < arr[i - 1]) {
                asc = false;
            }
            if (arr[i] > arr[i - 1]) {
                desc = false;
            }
            if (!asc && !desc) {
                break;
            }
        }

        if (asc) {
            return;
        }
        if (desc) {
            for (int i = 0, j = n - 1; i < j; i++, j--) {
                int tmp = arr[i];
                arr[i] = arr[j];
                arr[j] = tmp;
            }
            return;
        }

        radixSort(arr);
    }

    private static void radixSort(int[] a) {
        int n = a.length;
        int[] buf = new int[n];
        int[] cnt = new int[256];
        int[] src = a;
        int[] dst = buf;

        for (int shift = 0; shift < 32; shift += 8) {
            Arrays.fill(cnt, 0);
            for (int i = 0; i < n; i++) {
                cnt[(src[i] >>> shift) & 255]++;
            }

            int sum = 0;
            for (int i = 0; i < 256; i++) {
                int c = cnt[i];
                cnt[i] = sum;
                sum += c;
            }

            for (int i = 0; i < n; i++) {
                int x = src[i];
                dst[cnt[(x >>> shift) & 255]++] = x;
            }

            int[] tmp = src;
            src = dst;
            dst = tmp;
        }
    }
}
