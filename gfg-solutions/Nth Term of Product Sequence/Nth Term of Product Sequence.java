// Approach: Terms before index k are the given values. Every later term is the
// product of the previous k terms, taken modulo 1000000007. A window of size k
// stores suffix products of the current terms, and a running product covers the
// terms generated since the last rebuild. The next term is the front suffix
// times that running product. After the oldest entry leaves, the new term is
// written in its place. Every k steps the window is rebuilt from the raw terms,
// so each step stays constant time and no modular inverse is required. Values
// that are zero, or multiples of the modulus, stay correct because the product
// is never divided.
// Time: O(n + k)  Space: O(k)
class Solution {
    public int findNthTerm(int n, int[] arr) {
        final int MOD = 1000000007;
        int k = arr.length;
        if (n < k) {
            int value = arr[n] % MOD;
            return value < 0 ? value + MOD : value;
        }

        long[] window = new long[k];
        for (int i = 0; i < k; i++) {
            long value = arr[i] % MOD;
            window[i] = value < 0 ? value + MOD : value;
        }

        int front = 0;
        int remaining = 0;
        long generated = 1;

        for (int i = k; i <= n; i++) {
            if (remaining == 0) {
                for (int j = k - 2; j >= 0; j--) {
                    int curr = front + j;
                    if (curr >= k) {
                        curr -= k;
                    }
                    int next = curr + 1;
                    if (next == k) {
                        next = 0;
                    }
                    window[curr] = (window[curr] * window[next]) % MOD;
                }
                remaining = k;
                generated = 1;
            }

            long term = (window[front] * generated) % MOD;
            window[front] = term;
            front++;
            if (front == k) {
                front = 0;
            }
            remaining--;
            generated = (generated * term) % MOD;
        }

        int last = front - 1;
        if (last < 0) {
            last = k - 1;
        }
        return (int) window[last];
    }
}
