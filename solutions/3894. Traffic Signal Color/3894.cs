// Approach: The three signal rules cover disjoint timer values, so check them
// directly: exactly 0 is Green, exactly 30 is Orange, and any value above 30
// up to 90 is Red. Checking 30 before the range keeps the boundary in Orange.
// Every other timer value is Invalid. This is already optimal: at most four
// integer comparisons, with string literals that are interned and never
// allocated per call.
// Time: O(1)  Space: O(1)
public class Solution
{
    public string TrafficSignal(int timer)
    {
        if (timer == 0)
        {
            return "Green";
        }
        if (timer == 30)
        {
            return "Orange";
        }
        if (timer > 30 && timer <= 90)
        {
            return "Red";
        }
        return "Invalid";
    }
}