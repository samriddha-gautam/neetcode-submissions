class Solution {
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const current = nums[i];
            const previous = target - current;
            if (map.has(previous)) {
                return [map.get(previous),i];
            } else {
                map.set(current, i);
            }
        }
        return [];
    }
}
