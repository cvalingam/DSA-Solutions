// Approach: Store prices in an array indexed by product id (ids are 1..200).
// Each bill sums price[id] * amount in one pass. A customer counter applies
// the precomputed discount factor every nth checkout.
// Time: O(P) init, O(k) per bill  Space: O(1) (fixed id range)
public class Cashier {
    private readonly int n;
    private readonly double factor;
    private readonly int[] price = new int[201];
    private int count;

    public Cashier(int n, int discount, int[] products, int[] prices) {
        this.n = n;
        factor = (100 - discount) / 100.0;
        for (int i = 0; i < products.Length; i++) {
            price[products[i]] = prices[i];
        }
    }

    public double GetBill(int[] product, int[] amount) {
        int total = 0;
        for (int i = 0; i < product.Length; i++) {
            total += price[product[i]] * amount[i];
        }

        return ++count % n == 0 ? total * factor : total;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * Cashier obj = new Cashier(n, discount, products, prices);
 * double param_1 = obj.GetBill(product,amount);
 */