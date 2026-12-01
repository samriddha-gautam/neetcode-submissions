class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let trimmed = s.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
        let reversed = ""

        for (let i = trimmed.length - 1; i >= 0; i--) {
            reversed += trimmed[i]
        }
        if (reversed === trimmed) {
            return true;
        }
        else {
            return false
        }
    }
}
