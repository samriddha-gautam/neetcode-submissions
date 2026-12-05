class Solution {
    /**
     * @param {number} numRows
     * @return {number[][]}
     */
    generate(numRows: number): number[][] {
        if (numRows === 0) return [];

        const res: number[][] = [[1]];

        for (let i = 1; i < numRows; i++) {
            const prevRow = res[res.length - 1];
            const temp = [0, ...prevRow, 0];
            const row: number[] = [];

            for (let j = 0; j < prevRow.length + 1; j++) {
                row.push(temp[j] + temp[j + 1]);
            }

            res.push(row);
        }

        return res;
    }
}