class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        let map = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            let current = nums[i];
            if (map.get(current)) {
                map.set(current, (map.get(current) ?? 0) + 1);
            } else {
                map.set(current, 1);
            }
        }
        let array = [...map.entries()]
            .sort((a, b) => b[1] - a[1])
            .slice(0, k)
            .map(([key]) => key);
        return array;
    }
}
