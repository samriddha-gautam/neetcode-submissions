
func hasDuplicate(nums []int) bool {
	visited:=make(map[int]bool)
	for i:=0;i<=len(nums)-1;i++{
		// _,exists := visited[nums[i]]
		if _,exists:=visited[nums[i]]; exists{
			return true
		} else{
			visited[nums[i]]= true;
		}
	}
		return false;
}
