**# DSA Journal – Day 19**



**## Problems Solved**



**### 1. Contains Duplicate**



**\*\*Problem:\*\* Given an integer array, determine whether any element appears at least twice.**



**\*\*Approach: Sorting\*\***



**- First, sorted the array in ascending order using the `sort()` function.**

**- After sorting, duplicate elements will appear next to each other.**

**- Traversed the array and compared each element with its previous element.**

**- If two adjacent elements are equal, returned `true`.**

**- If no duplicates were found, returned `false`.**



**\*\*Time Complexity:\*\* O(n log n)**



**\*\*Space Complexity:\*\* Depends on the sorting implementation.**



**### 2. Majority Element**



**\*\*Problem:\*\* Given an array of size `n`, find the element that appears more than `⌊n/2⌋` times.**



**\*\*Approach: Sorting\*\***



**- First, sorted the array in ascending order.**

**- Sorting places all occurrences of the same element together.**

**- Since the majority element appears more than half the size of the array, it must occupy the middle position of the sorted array.**

**- Therefore, returned the element at index `n/2`.**



**\*\*Time Complexity:\*\* O(n log n)**



**\*\*Space Complexity:\*\* Depends on the sorting implementation.**



**## Key Learnings**



**- Understood how sorting can simplify array problems.**

**- Learned how adjacent element comparison helps identify duplicates.**

**- Understood why the middle element of a sorted array is always the majority element when a majority element is guaranteed to exist.**

**- Practised using the C++ `sort()` function.**



**\*\*Today's Progress:\*\* Solved two array-based DSA problems using the sorting technique.**

