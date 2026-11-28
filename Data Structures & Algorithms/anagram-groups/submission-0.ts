class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        let map = new Map<String, string[]>()
        for (let i = 0; i < strs.length; i++) {
            let sortedString = strs[i].split("").sort().join();
            let existing = map.get(sortedString)
            if (existing) {
                existing.push(strs[i])
                map.set(sortedString, existing)
            }
            else {
                map.set(sortedString, [strs[i]])
            }
        }

        return [...map.values()]
    }
}
