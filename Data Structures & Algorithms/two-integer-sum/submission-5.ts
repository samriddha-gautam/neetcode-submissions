class Solution {
    twoSum(nums: number[], target: number): number[] {
        const map = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            const previous = target - nums[i];
            const current = nums[i];
            if (map.has(previous)) {
                return [map.get(previous),i];
            } else {
                map.set(current, i);
            }
        }
        return [];
    }
}
