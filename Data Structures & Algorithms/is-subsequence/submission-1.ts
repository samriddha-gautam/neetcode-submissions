class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isSubsequence(s: string, t: string): boolean {
        let sp = 0;
        let tp = 0;
        while (sp < s.length && tp < t.length) {
            if (s[sp] === t[tp]) {
                sp++
            }
            tp++
        }
        if (sp === s.length) return true
        else return false;
    }
}
