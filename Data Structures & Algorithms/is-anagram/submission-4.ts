class Solution {
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        let smap = new Map<string, number>();
        let tmap = new Map<string, number>();

        for (let i = 0; i < s.length; i++) {
            smap.set(s[i], (smap.get(s[i]) ?? 0) + 1);
            tmap.set(t[i], (tmap.get(t[i]) ?? 0) + 1);
        }

        if (smap.size !== tmap.size) return false;

        for (const [key, valS] of smap) {
            if (!tmap.has(key) || tmap.get(key) !== valS) {
                return false;
            }
        }

        return true;
    }
}