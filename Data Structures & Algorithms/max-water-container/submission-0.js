class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */ maxArea(heights) {
  let left = 0;
  let right = heights.length - 1;
  let maxWater = 0;

  while (left < right) {
    // Calculate width and height of the current container
    const width = right - left;
    const height = Math.min(heights[left], heights[right]);
    
    // Update maximum water stored
    const currentWater = width * height;
    maxWater = Math.max(maxWater, currentWater);

    // Move the pointer of the shorter bar inward
    if (heights[left] < heights[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}
}
