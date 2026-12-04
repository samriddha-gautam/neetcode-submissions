class Solution {
    maxArea(heights: number[]): number {
        let left = 0;
        let right = heights.length - 1;
        let area = 0;

        while (left < right) {
            const width = right - left;
            const current = width * Math.min(heights[left], heights[right]);
            area = Math.max(current,area)

            if (heights[left]<heights[right]){
                left+=1
            }
            else{
                right-=1
            }
        }

        return area;
    }
}