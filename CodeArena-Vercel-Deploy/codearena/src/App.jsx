import { useState, useEffect, useRef, useCallback } from "react";

(() => {
  if (document.getElementById("ca-fonts")) return;
  const s = document.createElement("style");
  s.id = "ca-fonts";
  s.textContent = `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700;800&display=swap');*{box-sizing:border-box;margin:0;padding:0}::-webkit-scrollbar{width:5px;height:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#1e3a5a;border-radius:3px}textarea{resize:none;outline:none}input{outline:none}button{cursor:pointer}`;
  document.head.appendChild(s);
})();

const C = {
  bg: "#07111e", s1: "#0c1927", s2: "#112032", s3: "#172a40",
  border: "#1a3550", borderH: "#2a5070",
  accent: "#00c8e8", accentD: "#0099b5", accentBg: "rgba(0,200,232,0.08)",
  text: "#dce8f2", sub: "#7fa0b8", muted: "#3d5f78",
  easy: "#4ade80", med: "#fbbf24", hard: "#f87171",
  success: "#4ade80", error: "#f87171", warn: "#fbbf24", running: "#a78bfa",
};

const LANGS = [
  { id: "python3", label: "Python 3", piston: "python", ver: "*" },
  { id: "javascript", label: "JavaScript", piston: "javascript", ver: "*" },
  { id: "cpp", label: "C++", piston: "c++", ver: "*" },
  { id: "java", label: "Java", piston: "java", ver: "*" },
];

const CO_CLR = {
  Google: "#4285F4", Amazon: "#FF9900", Microsoft: "#0078D4",
  Meta: "#1877F2", Apple: "#aaa", Netflix: "#E50914", Uber: "#888",
  Adobe: "#FF0000", Bloomberg: "#2C88D9", Airbnb: "#FF5A5F",
  LinkedIn: "#0A66C2", "Goldman Sachs": "#7EC8E3", Salesforce: "#00A1E0",
  Oracle: "#F80000", Flipkart: "#2874F0", Walmart: "#0071CE", JPMorgan: "#003087",
};

const PROBLEMS = [
  // ─── CLASSIC 10 (original) ─────────────────────────────────────
  {
    id:"1",title:"Two Sum",diff:"Easy",
    cos:["Google","Amazon","Microsoft","Meta","Bloomberg"],
    pri:{Google:95,Amazon:88,Microsoft:75,Meta:70,Bloomberg:80},
    tags:["Array","Hash Table"],acc:"49.5%",
    desc:`Given an array of integers \`nums\` and an integer \`target\`, return **indices** of the two numbers such that they add up to target.\n\nYou may assume each input has exactly one solution, and you may not use the same element twice. Return the answer in any order.`,
    ex:[{i:"nums = [2,7,11,15], target = 9",o:"[0,1]",n:"nums[0] + nums[1] == 9"},{i:"nums = [3,2,4], target = 6",o:"[1,2]",n:""}],
    con:["2 ≤ nums.length ≤ 10⁴","-10⁹ ≤ nums[i] ≤ 10⁹","Exactly one valid answer"],
    code:{
      python3:`def twoSum(nums, target):\n    # Your solution here\n    pass\n\nprint(twoSum([2,7,11,15], 9))  # [0, 1]\nprint(twoSum([3,2,4], 6))       # [1, 2]`,
      javascript:`function twoSum(nums, target) {\n    // Your solution here\n}\nconsole.log(twoSum([2,7,11,15], 9));\nconsole.log(twoSum([3,2,4], 6));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<int> twoSum(vector<int>& n,int t){\n    // Your solution here\n    return {};\n}\nint main(){\n    vector<int> v={2,7,11,15};\n    auto r=twoSum(v,9);\n    cout<<"["<<r[0]<<","<<r[1]<<"]\\n";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int[] twoSum(int[] nums,int target){\n        return new int[]{};\n    }\n    public static void main(String[] a){\n        System.out.println(Arrays.toString(twoSum(new int[]{2,7,11,15},9)));\n    }\n}`,
    }
  },
  {
    id:"2",title:"Valid Parentheses",diff:"Easy",
    cos:["Google","Meta","Amazon","Microsoft","Adobe","Bloomberg"],
    pri:{Google:90,Meta:85,Amazon:80,Microsoft:68,Adobe:75,Bloomberg:78},
    tags:["String","Stack"],acc:"40.8%",
    desc:`Given a string \`s\` containing just characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\`, \`']'\`, determine if the input string is **valid**.\n\nAn input string is valid if open brackets are closed by the same type, in the correct order, and every close bracket has a corresponding open bracket.`,
    ex:[{i:'s = "()"',o:"true",n:""},{i:'s = "()[]{}"',o:"true",n:""},{i:'s = "(]"',o:"false",n:""}],
    con:["1 ≤ s.length ≤ 10⁴","s consists of parentheses only"],
    code:{
      python3:`def isValid(s):\n    # Your solution here\n    pass\n\nprint(isValid("()"))      # True\nprint(isValid("()[]{}")) # True\nprint(isValid("(]"))      # False`,
      javascript:`function isValid(s) {\n    // Your solution here\n}\nconsole.log(isValid("()"));\nconsole.log(isValid("()[]{}"));\nconsole.log(isValid("(]"));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nbool isValid(string s){ return false; }\nint main(){\n    cout<<isValid("()")<<endl;\n    cout<<isValid("()[]{}")<<endl;\n    cout<<isValid("(]")<<endl;\n}`,
      java:`public class Main{\n    public static boolean isValid(String s){ return false; }\n    public static void main(String[] a){\n        System.out.println(isValid("()"));\n        System.out.println(isValid("()[]{}"));\n        System.out.println(isValid("(]"));\n    }\n}`,
    }
  },
  {
    id:"3",title:"Longest Substring Without Repeating Characters",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Apple","Adobe","Salesforce"],
    pri:{Amazon:92,Google:88,Microsoft:80,Meta:75,Apple:60,Adobe:70,Salesforce:65},
    tags:["String","Sliding Window","Hash Table"],acc:"33.8%",
    desc:`Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
    ex:[{i:'s = "abcabcbb"',o:"3",n:'"abc" has length 3'},{i:'s = "bbbbb"',o:"1",n:'"b" has length 1'}],
    con:["0 ≤ s.length ≤ 5×10⁴"],
    code:{
      python3:`def lengthOfLongestSubstring(s):\n    # Your solution here\n    pass\n\nprint(lengthOfLongestSubstring("abcabcbb"))  # 3\nprint(lengthOfLongestSubstring("bbbbb"))      # 1`,
      javascript:`function lengthOfLongestSubstring(s) {\n    // Your solution here\n}\nconsole.log(lengthOfLongestSubstring("abcabcbb")); // 3\nconsole.log(lengthOfLongestSubstring("bbbbb"));     // 1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint lengthOfLongestSubstring(string s){ return 0; }\nint main(){\n    cout<<lengthOfLongestSubstring("abcabcbb")<<endl;\n    cout<<lengthOfLongestSubstring("bbbbb")<<endl;\n}`,
      java:`public class Main{\n    public static int lengthOfLongestSubstring(String s){ return 0; }\n    public static void main(String[] a){\n        System.out.println(lengthOfLongestSubstring("abcabcbb"));\n    }\n}`,
    }
  },
  {
    id:"4",title:"Maximum Subarray",diff:"Medium",
    cos:["Amazon","Microsoft","Google","Apple","LinkedIn","Flipkart"],
    pri:{Amazon:88,Microsoft:85,Google:75,Apple:70,LinkedIn:72,Flipkart:80},
    tags:["Array","Dynamic Programming"],acc:"50.2%",
    desc:`Given an integer array \`nums\`, find the **subarray** with the largest sum, and return its sum.`,
    ex:[{i:"nums = [-2,1,-3,4,-1,2,1,-5,4]",o:"6",n:"[4,-1,2,1] has sum = 6"},{i:"nums = [5,4,-1,7,8]",o:"23",n:""}],
    con:["1 ≤ nums.length ≤ 10⁵","-10⁴ ≤ nums[i] ≤ 10⁴"],
    code:{
      python3:`def maxSubArray(nums):\n    # Your solution here\n    pass\n\nprint(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]))  # 6\nprint(maxSubArray([5,4,-1,7,8]))               # 23`,
      javascript:`function maxSubArray(nums) {\n    // Your solution here\n}\nconsole.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // 6`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint maxSubArray(vector<int>& nums){ return 0; }\nint main(){\n    vector<int> v={-2,1,-3,4,-1,2,1,-5,4};\n    cout<<maxSubArray(v)<<endl;\n}`,
      java:`public class Main{\n    public static int maxSubArray(int[] nums){ return 0; }\n    public static void main(String[] a){\n        System.out.println(maxSubArray(new int[]{-2,1,-3,4,-1,2,1,-5,4}));\n    }\n}`,
    }
  },
  {
    id:"5",title:"Merge Intervals",diff:"Medium",
    cos:["Google","Amazon","Microsoft","Meta","Apple","Uber","LinkedIn","Bloomberg"],
    pri:{Google:93,Amazon:87,Microsoft:80,Meta:75,Apple:65,Uber:70,LinkedIn:82,Bloomberg:85},
    tags:["Array","Sorting"],acc:"46.6%",
    desc:`Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals and return the merged result.`,
    ex:[{i:"intervals = [[1,3],[2,6],[8,10],[15,18]]",o:"[[1,6],[8,10],[15,18]]",n:"[1,3] and [2,6] overlap"},{i:"intervals = [[1,4],[4,5]]",o:"[[1,5]]",n:"Touching intervals merge"}],
    con:["1 ≤ intervals.length ≤ 10⁴"],
    code:{
      python3:`def merge(intervals):\n    # Your solution here\n    pass\n\nprint(merge([[1,3],[2,6],[8,10],[15,18]]))  # [[1,6],[8,10],[15,18]]\nprint(merge([[1,4],[4,5]]))                  # [[1,5]]`,
      javascript:`function merge(intervals) {\n    // Your solution here\n}\nconsole.log(JSON.stringify(merge([[1,3],[2,6],[8,10],[15,18]])));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<vector<int>> merge(vector<vector<int>>& v){ return {}; }\nint main(){\n    vector<vector<int>> v={{1,3},{2,6},{8,10},{15,18}};\n    auto r=merge(v);\n    for(auto& x:r) cout<<"["<<x[0]<<","<<x[1]<<"] ";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int[][] merge(int[][] intervals){ return new int[][]{}; }\n    public static void main(String[] a){\n        System.out.println(Arrays.deepToString(merge(new int[][]{{1,3},{2,6},{8,10},{15,18}})));\n    }\n}`,
    }
  },
  {
    id:"6",title:"Number of Islands",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Apple","Uber","Airbnb"],
    pri:{Amazon:94,Google:90,Microsoft:82,Meta:78,Apple:65,Uber:60,Airbnb:88},
    tags:["Array","DFS","BFS","Union Find"],acc:"57.7%",
    desc:`Given an \`m x n\` 2D binary grid of \`'1'\`s (land) and \`'0'\`s (water), return the **number of islands**.\n\nAn island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.`,
    ex:[{i:'grid = [["1","1","1"],["0","1","0"],["1","1","1"]]',o:"1",n:"All land is connected"},{i:'grid = [["1","1","0"],["0","0","0"],["0","0","1"]]',o:"2",n:"Two separate islands"}],
    con:["1 ≤ m, n ≤ 300"],
    code:{
      python3:`def numIslands(grid):\n    # Your solution here\n    pass\n\ng1=[["1","1","1"],["0","1","0"],["1","1","1"]]\nprint(numIslands(g1))  # 1\ng2=[["1","1","0"],["0","0","0"],["0","0","1"]]\nprint(numIslands(g2))  # 2`,
      javascript:`function numIslands(grid) {\n    // Your solution here\n}\nconsole.log(numIslands([["1","1","1"],["0","1","0"],["1","1","1"]])); // 1\nconsole.log(numIslands([["1","1","0"],["0","0","0"],["0","0","1"]])); // 2`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint numIslands(vector<vector<char>>& g){ return 0; }\nint main(){\n    vector<vector<char>> g={{'1','1','0'},{'0','0','0'},{'0','0','1'}};\n    cout<<numIslands(g)<<endl;\n}`,
      java:`public class Main{\n    public static int numIslands(char[][] grid){ return 0; }\n    public static void main(String[] a){\n        char[][] g={{'1','1','0'},{'0','0','0'},{'0','0','1'}};\n        System.out.println(numIslands(g));\n    }\n}`,
    }
  },
  {
    id:"7",title:"LRU Cache",diff:"Hard",
    cos:["Amazon","Google","Meta","Microsoft","Apple","Oracle","Bloomberg"],
    pri:{Amazon:96,Google:92,Meta:88,Microsoft:82,Apple:70,Oracle:85,Bloomberg:90},
    tags:["Hash Table","Linked List","Design"],acc:"42.3%",
    desc:`Design a data structure following the **Least Recently Used (LRU)** cache constraints.\n\n- \`LRUCache(capacity)\` — Initialize with positive capacity\n- \`get(key)\` — Return value if key exists, else -1\n- \`put(key, value)\` — Insert or update. Evict LRU key if over capacity.\n\nBoth \`get\` and \`put\` must run in **O(1)** average time.`,
    ex:[{i:"LRUCache(2); put(1,1); put(2,2); get(1)→1; put(3,3); get(2)→-1",o:"[null,null,null,1,null,-1]",n:"Key 2 evicted when 3 inserted"}],
    con:["1 ≤ capacity ≤ 3000","At most 2×10⁵ calls"],
    code:{
      python3:`class LRUCache:\n    def __init__(self, capacity: int):\n        pass\n    def get(self, key: int) -> int:\n        pass\n    def put(self, key: int, value: int) -> None:\n        pass\n\ncache = LRUCache(2)\ncache.put(1, 1); cache.put(2, 2)\nprint(cache.get(1))  # 1\ncache.put(3, 3)\nprint(cache.get(2))  # -1`,
      javascript:`class LRUCache {\n    constructor(capacity) {}\n    get(key) {}\n    put(key, value) {}\n}\nconst c = new LRUCache(2);\nc.put(1,1); c.put(2,2);\nconsole.log(c.get(1));  // 1\nc.put(3,3);\nconsole.log(c.get(2));  // -1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nclass LRUCache{\npublic:\n    LRUCache(int capacity){}\n    int get(int key){ return -1; }\n    void put(int key,int value){}\n};\nint main(){\n    LRUCache c(2);\n    c.put(1,1); c.put(2,2);\n    cout<<c.get(1)<<endl;\n    c.put(3,3);\n    cout<<c.get(2)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    static class LRUCache{\n        public LRUCache(int c){}\n        public int get(int key){ return -1; }\n        public void put(int key,int value){}\n    }\n    public static void main(String[] a){\n        LRUCache c=new LRUCache(2);\n        c.put(1,1); c.put(2,2);\n        System.out.println(c.get(1));\n        c.put(3,3);\n        System.out.println(c.get(2));\n    }\n}`,
    }
  },
  {
    id:"8",title:"Word Break",diff:"Medium",
    cos:["Google","Amazon","Meta","Microsoft","Bloomberg","Salesforce"],
    pri:{Google:88,Amazon:85,Meta:80,Microsoft:72,Bloomberg:75,Salesforce:70},
    tags:["Dynamic Programming","Trie","Memoization"],acc:"45.9%",
    desc:`Given string \`s\` and dictionary \`wordDict\`, return \`true\` if \`s\` can be segmented into a space-separated sequence of dictionary words. The same word may be reused multiple times.`,
    ex:[{i:'s = "leetcode", wordDict = ["leet","code"]',o:"true",n:'"leet code"'},{i:'s = "catsandog", wordDict = ["cats","dog","sand","cat"]',o:"false",n:""}],
    con:["1 ≤ s.length ≤ 300","1 ≤ wordDict.length ≤ 1000"],
    code:{
      python3:`def wordBreak(s, wordDict):\n    # Your solution here\n    pass\n\nprint(wordBreak("leetcode", ["leet","code"]))     # True\nprint(wordBreak("catsandog", ["cats","dog","sand","cat"])) # False`,
      javascript:`function wordBreak(s, wordDict) {\n    // Your solution here\n}\nconsole.log(wordBreak("leetcode", ["leet","code"]));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nbool wordBreak(string s,vector<string>& d){ return false; }\nint main(){\n    vector<string> d={"leet","code"};\n    cout<<wordBreak("leetcode",d)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static boolean wordBreak(String s,List<String> d){ return false; }\n    public static void main(String[] a){\n        System.out.println(wordBreak("leetcode",Arrays.asList("leet","code")));\n    }\n}`,
    }
  },
  {
    id:"9",title:"Trapping Rain Water",diff:"Hard",
    cos:["Amazon","Google","Microsoft","Meta","Apple","Netflix","Goldman Sachs"],
    pri:{Amazon:94,Google:90,Microsoft:85,Meta:80,Apple:70,Netflix:65,"Goldman Sachs":88},
    tags:["Array","Two Pointers","Dynamic Programming","Stack"],acc:"60.6%",
    desc:`Given \`n\` non-negative integers representing an elevation map where the width of each bar is \`1\`, compute how much water it can **trap** after raining.`,
    ex:[{i:"height = [0,1,0,2,1,0,1,3,2,1,2,1]",o:"6",n:"6 units of water trapped"},{i:"height = [4,2,0,3,2,5]",o:"9",n:""}],
    con:["1 ≤ n ≤ 2×10⁴","0 ≤ height[i] ≤ 10⁵"],
    code:{
      python3:`def trap(height):\n    # Your solution here\n    pass\n\nprint(trap([0,1,0,2,1,0,1,3,2,1,2,1]))  # 6\nprint(trap([4,2,0,3,2,5]))               # 9`,
      javascript:`function trap(height) {\n    // Your solution here\n}\nconsole.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); // 6`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint trap(vector<int>& h){ return 0; }\nint main(){\n    vector<int> h={0,1,0,2,1,0,1,3,2,1,2,1};\n    cout<<trap(h)<<endl;\n}`,
      java:`public class Main{\n    public static int trap(int[] h){ return 0; }\n    public static void main(String[] a){\n        System.out.println(trap(new int[]{0,1,0,2,1,0,1,3,2,1,2,1}));\n    }\n}`,
    }
  },
  {
    id:"10",title:"Course Schedule",diff:"Medium",
    cos:["Google","Amazon","Microsoft","Meta","Uber","Airbnb"],
    pri:{Google:87,Amazon:84,Microsoft:78,Meta:72,Uber:68,Airbnb:75},
    tags:["Graph","DFS","BFS","Topological Sort"],acc:"45.5%",
    desc:`There are \`numCourses\` courses labeled \`0\` to \`numCourses - 1\`. Given \`prerequisites[i] = [ai, bi]\` meaning you must take \`bi\` before \`ai\`, return \`true\` if you can finish all courses.`,
    ex:[{i:"numCourses = 2, prerequisites = [[1,0]]",o:"true",n:"Take 0 then 1"},{i:"numCourses = 2, prerequisites = [[1,0],[0,1]]",o:"false",n:"Circular dependency"}],
    con:["1 ≤ numCourses ≤ 2000","0 ≤ prerequisites.length ≤ 5000"],
    code:{
      python3:`def canFinish(numCourses, prerequisites):\n    # Your solution here\n    pass\n\nprint(canFinish(2, [[1,0]]))       # True\nprint(canFinish(2, [[1,0],[0,1]])) # False`,
      javascript:`function canFinish(numCourses, prerequisites) {\n    // Your solution here\n}\nconsole.log(canFinish(2, [[1,0]]));\nconsole.log(canFinish(2, [[1,0],[0,1]]));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nbool canFinish(int n,vector<vector<int>>& p){ return true; }\nint main(){\n    vector<vector<int>> p={{1,0}};\n    cout<<canFinish(2,p)<<endl;\n    vector<vector<int>> p2={{1,0},{0,1}};\n    cout<<canFinish(2,p2)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static boolean canFinish(int n,int[][] p){ return true; }\n    public static void main(String[] a){\n        System.out.println(canFinish(2,new int[][]{{1,0}}));\n        System.out.println(canFinish(2,new int[][]{{1,0},{0,1}}));\n    }\n}`,
    }
  },

  // ─── NEW PROBLEMS ────────────────────────────────────────────────
  {
    id:"11",title:"Reverse Linked List",diff:"Easy",
    cos:["Amazon","Microsoft","Meta","Apple","Adobe","Flipkart","Walmart"],
    pri:{Amazon:90,Microsoft:85,Meta:80,Apple:75,Adobe:82,Flipkart:88,Walmart:78},
    tags:["Linked List","Recursion"],acc:"73.6%",
    desc:`Given the \`head\` of a singly linked list, **reverse** the list and return the reversed list.`,
    ex:[{i:"head = [1,2,3,4,5]",o:"[5,4,3,2,1]",n:""},{i:"head = [1,2]",o:"[2,1]",n:""}],
    con:["Number of nodes in [0, 5000]","-5000 ≤ Node.val ≤ 5000"],
    code:{
      python3:`class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverseList(head):\n    # Your solution here\n    pass\n\n# Build: 1->2->3->4->5\ndef build(arr):\n    dummy = ListNode(0)\n    cur = dummy\n    for v in arr:\n        cur.next = ListNode(v)\n        cur = cur.next\n    return dummy.next\n\ndef toArr(head):\n    res = []\n    while head:\n        res.append(head.val)\n        head = head.next\n    return res\n\nhead = build([1,2,3,4,5])\nprint(toArr(reverseList(head)))  # [5,4,3,2,1]`,
      javascript:`function reverseList(head) {\n    // Your solution here\n}\n\nclass ListNode {\n    constructor(val = 0, next = null) { this.val = val; this.next = next; }\n}\n\nfunction build(arr) {\n    let dummy = new ListNode(0);\n    let cur = dummy;\n    for (let v of arr) { cur.next = new ListNode(v); cur = cur.next; }\n    return dummy.next;\n}\n\nfunction toArr(head) {\n    let res = [];\n    while (head) { res.push(head.val); head = head.next; }\n    return res;\n}\n\nconsole.log(toArr(reverseList(build([1,2,3,4,5]))));  // [5,4,3,2,1]`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nstruct ListNode { int val; ListNode* next; ListNode(int v):val(v),next(nullptr){} };\nListNode* reverseList(ListNode* head){\n    // Your solution here\n    return nullptr;\n}\nint main(){\n    ListNode* h=new ListNode(1);\n    h->next=new ListNode(2);\n    h->next->next=new ListNode(3);\n    ListNode* r=reverseList(h);\n    while(r){ cout<<r->val<<" "; r=r->next; }\n}`,
      java:`public class Main{\n    static class ListNode{ int val; ListNode next; ListNode(int v){val=v;} }\n    public static ListNode reverseList(ListNode head){ return null; }\n    public static void main(String[] a){\n        ListNode h=new ListNode(1);\n        h.next=new ListNode(2);\n        h.next.next=new ListNode(3);\n        ListNode r=reverseList(h);\n        while(r!=null){ System.out.print(r.val+" "); r=r.next; }\n    }\n}`,
    }
  },
  {
    id:"12",title:"Climbing Stairs",diff:"Easy",
    cos:["Amazon","Google","Microsoft","Apple","Adobe","Flipkart","JPMorgan"],
    pri:{Amazon:85,Google:80,Microsoft:78,Apple:72,Adobe:75,Flipkart:82,JPMorgan:70},
    tags:["Dynamic Programming","Math","Memoization"],acc:"51.7%",
    desc:`You are climbing a staircase. It takes \`n\` steps to reach the top. Each time you can climb **1 or 2** steps. In how many distinct ways can you climb to the top?`,
    ex:[{i:"n = 2",o:"2",n:"1+1 or 2"},{i:"n = 3",o:"3",n:"1+1+1, 1+2, or 2+1"}],
    con:["1 ≤ n ≤ 45"],
    code:{
      python3:`def climbStairs(n):\n    # Your solution here\n    pass\n\nprint(climbStairs(2))  # 2\nprint(climbStairs(3))  # 3\nprint(climbStairs(5))  # 8`,
      javascript:`function climbStairs(n) {\n    // Your solution here\n}\nconsole.log(climbStairs(2)); // 2\nconsole.log(climbStairs(3)); // 3\nconsole.log(climbStairs(5)); // 8`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint climbStairs(int n){ return 0; }\nint main(){\n    cout<<climbStairs(2)<<endl;\n    cout<<climbStairs(3)<<endl;\n    cout<<climbStairs(5)<<endl;\n}`,
      java:`public class Main{\n    public static int climbStairs(int n){ return 0; }\n    public static void main(String[] a){\n        System.out.println(climbStairs(2));\n        System.out.println(climbStairs(5));\n    }\n}`,
    }
  },
  {
    id:"13",title:"3Sum",diff:"Medium",
    cos:["Amazon","Google","Meta","Microsoft","Adobe","Bloomberg","Airbnb"],
    pri:{Amazon:92,Google:88,Meta:85,Microsoft:80,Adobe:78,Bloomberg:82,Airbnb:75},
    tags:["Array","Two Pointers","Sorting"],acc:"32.4%",
    desc:`Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j != k\` and \`nums[i] + nums[j] + nums[k] == 0\`.\n\nThe solution set must not contain **duplicate** triplets.`,
    ex:[{i:"nums = [-1,0,1,2,-1,-4]",o:"[[-1,-1,2],[-1,0,1]]",n:""},{i:"nums = [0,0,0]",o:"[[0,0,0]]",n:""}],
    con:["3 ≤ nums.length ≤ 3000","-10⁵ ≤ nums[i] ≤ 10⁵"],
    code:{
      python3:`def threeSum(nums):\n    # Your solution here\n    pass\n\nprint(threeSum([-1,0,1,2,-1,-4]))  # [[-1,-1,2],[-1,0,1]]\nprint(threeSum([0,0,0]))            # [[0,0,0]]`,
      javascript:`function threeSum(nums) {\n    // Your solution here\n}\nconsole.log(JSON.stringify(threeSum([-1,0,1,2,-1,-4])));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<vector<int>> threeSum(vector<int>& nums){ return {}; }\nint main(){\n    vector<int> v={-1,0,1,2,-1,-4};\n    auto r=threeSum(v);\n    for(auto& t:r) cout<<"["<<t[0]<<","<<t[1]<<","<<t[2]<<"] ";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static List<List<Integer>> threeSum(int[] nums){ return new ArrayList<>(); }\n    public static void main(String[] a){\n        System.out.println(threeSum(new int[]{-1,0,1,2,-1,-4}));\n    }\n}`,
    }
  },
  {
    id:"14",title:"Product of Array Except Self",diff:"Medium",
    cos:["Amazon","Google","Meta","Microsoft","Apple","LinkedIn","Walmart"],
    pri:{Amazon:90,Google:87,Meta:84,Microsoft:80,Apple:72,LinkedIn:85,Walmart:78},
    tags:["Array","Prefix Sum"],acc:"65.8%",
    desc:`Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all elements of \`nums\` **except** \`nums[i]\`.\n\nYou must write an algorithm that runs in **O(n)** time and **without** using the division operation.`,
    ex:[{i:"nums = [1,2,3,4]",o:"[24,12,8,6]",n:""},{i:"nums = [-1,1,0,-3,3]",o:"[0,0,9,0,0]",n:""}],
    con:["2 ≤ nums.length ≤ 10⁵","No division allowed","O(n) time required"],
    code:{
      python3:`def productExceptSelf(nums):\n    # Your solution here\n    pass\n\nprint(productExceptSelf([1,2,3,4]))      # [24,12,8,6]\nprint(productExceptSelf([-1,1,0,-3,3]))  # [0,0,9,0,0]`,
      javascript:`function productExceptSelf(nums) {\n    // Your solution here\n}\nconsole.log(productExceptSelf([1,2,3,4])); // [24,12,8,6]`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<int> productExceptSelf(vector<int>& nums){ return {}; }\nint main(){\n    vector<int> v={1,2,3,4};\n    auto r=productExceptSelf(v);\n    for(int x:r) cout<<x<<" ";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int[] productExceptSelf(int[] nums){ return new int[]{}; }\n    public static void main(String[] a){\n        System.out.println(Arrays.toString(productExceptSelf(new int[]{1,2,3,4})));\n    }\n}`,
    }
  },
  {
    id:"15",title:"Find Minimum in Rotated Sorted Array",diff:"Medium",
    cos:["Amazon","Microsoft","Google","Apple","Adobe","Oracle","Flipkart"],
    pri:{Amazon:88,Microsoft:85,Google:80,Apple:75,Adobe:78,Oracle:82,Flipkart:86},
    tags:["Array","Binary Search"],acc:"48.7%",
    desc:`Suppose an array of length \`n\` sorted in ascending order is **rotated** between 1 and n times. Given the sorted rotated array \`nums\` with unique elements, return the **minimum** element.\n\nYou must write an algorithm that runs in **O(log n)** time.`,
    ex:[{i:"nums = [3,4,5,1,2]",o:"1",n:"Original: [1,2,3,4,5], rotated 3 times"},{i:"nums = [4,5,6,7,0,1,2]",o:"0",n:""},{i:"nums = [11,13,15,17]",o:"11",n:"Not rotated"}],
    con:["n == nums.length","1 ≤ n ≤ 5000","All integers unique","O(log n) required"],
    code:{
      python3:`def findMin(nums):\n    # Your solution here - O(log n)\n    pass\n\nprint(findMin([3,4,5,1,2]))     # 1\nprint(findMin([4,5,6,7,0,1,2])) # 0\nprint(findMin([11,13,15,17]))   # 11`,
      javascript:`function findMin(nums) {\n    // Your solution here - O(log n)\n}\nconsole.log(findMin([3,4,5,1,2]));     // 1\nconsole.log(findMin([4,5,6,7,0,1,2])); // 0`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint findMin(vector<int>& nums){ return 0; }\nint main(){\n    vector<int> v={3,4,5,1,2};\n    cout<<findMin(v)<<endl;\n}`,
      java:`public class Main{\n    public static int findMin(int[] nums){ return 0; }\n    public static void main(String[] a){\n        System.out.println(findMin(new int[]{3,4,5,1,2}));\n    }\n}`,
    }
  },
  {
    id:"16",title:"Longest Palindromic Substring",diff:"Medium",
    cos:["Amazon","Microsoft","Meta","Bloomberg","Adobe","Oracle","Salesforce"],
    pri:{Amazon:88,Microsoft:85,Meta:82,Bloomberg:90,Adobe:80,Oracle:78,Salesforce:75},
    tags:["String","Dynamic Programming","Two Pointers"],acc:"32.7%",
    desc:`Given a string \`s\`, return the **longest palindromic substring** in \`s\`.`,
    ex:[{i:'s = "babad"',o:'"bab"',n:'"aba" is also valid'},{i:'s = "cbbd"',o:'"bb"',n:""}],
    con:["1 ≤ s.length ≤ 1000","s consists of digits and English letters"],
    code:{
      python3:`def longestPalindrome(s):\n    # Your solution here\n    pass\n\nprint(longestPalindrome("babad"))  # "bab" or "aba"\nprint(longestPalindrome("cbbd"))   # "bb"`,
      javascript:`function longestPalindrome(s) {\n    // Your solution here\n}\nconsole.log(longestPalindrome("babad")); // "bab"\nconsole.log(longestPalindrome("cbbd"));  // "bb"`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nstring longestPalindrome(string s){ return ""; }\nint main(){\n    cout<<longestPalindrome("babad")<<endl;\n    cout<<longestPalindrome("cbbd")<<endl;\n}`,
      java:`public class Main{\n    public static String longestPalindrome(String s){ return ""; }\n    public static void main(String[] a){\n        System.out.println(longestPalindrome("babad"));\n        System.out.println(longestPalindrome("cbbd"));\n    }\n}`,
    }
  },
  {
    id:"17",title:"Coin Change",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Bloomberg","Goldman Sachs","JPMorgan"],
    pri:{Amazon:90,Google:85,Microsoft:82,Meta:78,"Bloomberg":80,"Goldman Sachs":88,JPMorgan:85},
    tags:["Dynamic Programming","BFS"],acc:"42.5%",
    desc:`You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\`. Return the **fewest number of coins** needed to make up that amount. If it is impossible, return \`-1\`.`,
    ex:[{i:"coins = [1,5,11], amount = 15",o:"3",n:"5+5+5 = 15"},{i:"coins = [2], amount = 3",o:"-1",n:"Cannot make 3 with only 2s"}],
    con:["1 ≤ coins.length ≤ 12","1 ≤ coins[i] ≤ 2³¹-1","0 ≤ amount ≤ 10⁴"],
    code:{
      python3:`def coinChange(coins, amount):\n    # Your solution here\n    pass\n\nprint(coinChange([1,5,11], 15))  # 3\nprint(coinChange([2], 3))         # -1\nprint(coinChange([1,2,5], 11))   # 3`,
      javascript:`function coinChange(coins, amount) {\n    // Your solution here\n}\nconsole.log(coinChange([1,5,11], 15));  // 3\nconsole.log(coinChange([2], 3));         // -1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint coinChange(vector<int>& coins,int amount){ return -1; }\nint main(){\n    vector<int> c={1,5,11};\n    cout<<coinChange(c,15)<<endl;\n    vector<int> c2={2};\n    cout<<coinChange(c2,3)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int coinChange(int[] coins,int amount){ return -1; }\n    public static void main(String[] a){\n        System.out.println(coinChange(new int[]{1,5,11},15));\n        System.out.println(coinChange(new int[]{2},3));\n    }\n}`,
    }
  },
  {
    id:"18",title:"House Robber",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Apple","LinkedIn","Flipkart","Walmart"],
    pri:{Amazon:85,Google:80,Microsoft:78,Apple:72,LinkedIn:76,Flipkart:80,Walmart:75},
    tags:["Array","Dynamic Programming"],acc:"50.1%",
    desc:`You are a professional robber. Houses are arranged in a line; adjacent houses have security systems. Given an array \`nums\` representing the amount of money of each house, return the **maximum amount** you can rob without alerting police (cannot rob two adjacent houses).`,
    ex:[{i:"nums = [1,2,3,1]",o:"4",n:"Rob house 1 (1) and house 3 (3)"},{i:"nums = [2,7,9,3,1]",o:"12",n:"Rob houses 1,3,5: 2+9+1=12"}],
    con:["1 ≤ nums.length ≤ 100","0 ≤ nums[i] ≤ 400"],
    code:{
      python3:`def rob(nums):\n    # Your solution here\n    pass\n\nprint(rob([1,2,3,1]))    # 4\nprint(rob([2,7,9,3,1]))  # 12`,
      javascript:`function rob(nums) {\n    // Your solution here\n}\nconsole.log(rob([1,2,3,1]));   // 4\nconsole.log(rob([2,7,9,3,1])); // 12`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint rob(vector<int>& nums){ return 0; }\nint main(){\n    vector<int> v={1,2,3,1};\n    cout<<rob(v)<<endl;\n    vector<int> v2={2,7,9,3,1};\n    cout<<rob(v2)<<endl;\n}`,
      java:`public class Main{\n    public static int rob(int[] nums){ return 0; }\n    public static void main(String[] a){\n        System.out.println(rob(new int[]{1,2,3,1}));\n        System.out.println(rob(new int[]{2,7,9,3,1}));\n    }\n}`,
    }
  },
  {
    id:"19",title:"Top K Frequent Elements",diff:"Medium",
    cos:["Amazon","Google","Bloomberg","Microsoft","LinkedIn","Salesforce","Walmart"],
    pri:{Amazon:90,Google:87,"Bloomberg":92,Microsoft:80,LinkedIn:85,Salesforce:78,Walmart:72},
    tags:["Array","Hash Table","Heap","Bucket Sort"],acc:"65.0%",
    desc:`Given an integer array \`nums\` and an integer \`k\`, return the **k most frequent elements**. You may return the answer in any order.\n\nYour algorithm must run in better than O(n log n) time.`,
    ex:[{i:"nums = [1,1,1,2,2,3], k = 2",o:"[1,2]",n:"1 appears 3x, 2 appears 2x"},{i:"nums = [1], k = 1",o:"[1]",n:""}],
    con:["1 ≤ nums.length ≤ 10⁵","k is in range [1, # unique elements]","Answer is unique"],
    code:{
      python3:`def topKFrequent(nums, k):\n    # Your solution here\n    pass\n\nprint(topKFrequent([1,1,1,2,2,3], 2))  # [1,2]\nprint(topKFrequent([1], 1))              # [1]`,
      javascript:`function topKFrequent(nums, k) {\n    // Your solution here\n}\nconsole.log(topKFrequent([1,1,1,2,2,3], 2)); // [1,2]`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<int> topKFrequent(vector<int>& nums,int k){ return {}; }\nint main(){\n    vector<int> v={1,1,1,2,2,3};\n    auto r=topKFrequent(v,2);\n    for(int x:r) cout<<x<<" ";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int[] topKFrequent(int[] nums,int k){ return new int[]{}; }\n    public static void main(String[] a){\n        System.out.println(Arrays.toString(topKFrequent(new int[]{1,1,1,2,2,3},2)));\n    }\n}`,
    }
  },
  {
    id:"20",title:"Group Anagrams",diff:"Medium",
    cos:["Amazon","Google","Bloomberg","Microsoft","Meta","Adobe","Salesforce"],
    pri:{Amazon:88,Google:84,"Bloomberg":90,Microsoft:78,Meta:80,Adobe:75,Salesforce:72},
    tags:["Array","Hash Table","String","Sorting"],acc:"67.1%",
    desc:`Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in any order.\n\nAn anagram is a word or phrase formed by rearranging the letters of another, using all original letters exactly once.`,
    ex:[{i:'strs = ["eat","tea","tan","ate","nat","bat"]',o:'[["bat"],["nat","tan"],["ate","eat","tea"]]',n:""},{i:'strs = [""]',o:'[[""]]',n:""}],
    con:["1 ≤ strs.length ≤ 10⁴","0 ≤ strs[i].length ≤ 100","strs[i] consists of lowercase English letters"],
    code:{
      python3:`def groupAnagrams(strs):\n    # Your solution here\n    pass\n\nprint(groupAnagrams(["eat","tea","tan","ate","nat","bat"]))`,
      javascript:`function groupAnagrams(strs) {\n    // Your solution here\n}\nconsole.log(JSON.stringify(groupAnagrams(["eat","tea","tan","ate","nat","bat"])));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<vector<string>> groupAnagrams(vector<string>& strs){ return {}; }\nint main(){\n    vector<string> s={"eat","tea","tan","ate","nat","bat"};\n    auto r=groupAnagrams(s);\n    for(auto& g:r){ for(auto& w:g) cout<<w<<" "; cout<<"| "; }\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static List<List<String>> groupAnagrams(String[] strs){ return new ArrayList<>(); }\n    public static void main(String[] a){\n        System.out.println(groupAnagrams(new String[]{"eat","tea","tan","ate","nat","bat"}));\n    }\n}`,
    }
  },
  {
    id:"21",title:"Meeting Rooms II",diff:"Medium",
    cos:["Google","Amazon","Meta","Microsoft","Airbnb","Uber","LinkedIn","Bloomberg"],
    pri:{Google:93,Amazon:88,Meta:85,Microsoft:80,Airbnb:95,Uber:90,LinkedIn:88,"Bloomberg":82},
    tags:["Array","Heap","Greedy","Sorting"],acc:"50.3%",
    desc:`Given an array of meeting time intervals \`intervals\` where \`intervals[i] = [start_i, end_i]\`, return the **minimum number of conference rooms** required.`,
    ex:[{i:"intervals = [[0,30],[5,10],[15,20]]",o:"2",n:"[0,30] overlaps with both others"},{i:"intervals = [[7,10],[2,4]]",o:"1",n:"No overlap"}],
    con:["1 ≤ intervals.length ≤ 10⁴","0 ≤ start_i < end_i ≤ 10⁶"],
    code:{
      python3:`import heapq\n\ndef minMeetingRooms(intervals):\n    # Your solution here\n    pass\n\nprint(minMeetingRooms([[0,30],[5,10],[15,20]]))  # 2\nprint(minMeetingRooms([[7,10],[2,4]]))            # 1`,
      javascript:`function minMeetingRooms(intervals) {\n    // Your solution here\n}\nconsole.log(minMeetingRooms([[0,30],[5,10],[15,20]])); // 2\nconsole.log(minMeetingRooms([[7,10],[2,4]]));           // 1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint minMeetingRooms(vector<vector<int>>& intervals){ return 0; }\nint main(){\n    vector<vector<int>> v={{0,30},{5,10},{15,20}};\n    cout<<minMeetingRooms(v)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int minMeetingRooms(int[][] intervals){ return 0; }\n    public static void main(String[] a){\n        System.out.println(minMeetingRooms(new int[][]{{0,30},{5,10},{15,20}}));\n    }\n}`,
    }
  },
  {
    id:"22",title:"Container With Most Water",diff:"Medium",
    cos:["Amazon","Google","Meta","Microsoft","Goldman Sachs","Adobe","Oracle"],
    pri:{Amazon:88,Google:85,Meta:82,Microsoft:78,"Goldman Sachs":90,Adobe:75,Oracle:80},
    tags:["Array","Two Pointers","Greedy"],acc:"54.5%",
    desc:`You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines where the endpoints of the \`i-th\` line are \`(i, 0)\` and \`(i, height[i])\`. Find two lines that together with the x-axis form a container, such that the container holds the **most water**.\n\nReturn the maximum amount of water a container can store.`,
    ex:[{i:"height = [1,8,6,2,5,4,8,3,7]",o:"49",n:"Lines at index 1 and 8"},{i:"height = [1,1]",o:"1",n:""}],
    con:["n == height.length","2 ≤ n ≤ 10⁵","0 ≤ height[i] ≤ 10⁴"],
    code:{
      python3:`def maxArea(height):\n    # Your solution here - hint: use two pointers\n    pass\n\nprint(maxArea([1,8,6,2,5,4,8,3,7]))  # 49\nprint(maxArea([1,1]))                  # 1`,
      javascript:`function maxArea(height) {\n    // Your solution here - hint: use two pointers\n}\nconsole.log(maxArea([1,8,6,2,5,4,8,3,7])); // 49`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint maxArea(vector<int>& h){ return 0; }\nint main(){\n    vector<int> h={1,8,6,2,5,4,8,3,7};\n    cout<<maxArea(h)<<endl;\n}`,
      java:`public class Main{\n    public static int maxArea(int[] height){ return 0; }\n    public static void main(String[] a){\n        System.out.println(maxArea(new int[]{1,8,6,2,5,4,8,3,7}));\n    }\n}`,
    }
  },
  {
    id:"23",title:"Kth Largest Element in an Array",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Facebook","Bloomberg","LinkedIn"],
    pri:{Amazon:92,Google:88,Microsoft:82,Meta:80,"Bloomberg":88,LinkedIn:85},
    tags:["Array","Divide and Conquer","Heap","Quickselect"],acc:"65.9%",
    desc:`Given an integer array \`nums\` and an integer \`k\`, return the \`k-th\` **largest** element in the array.\n\nNote: it is the k-th largest in sorted order, not the k-th distinct element. Can you solve it without sorting?`,
    ex:[{i:"nums = [3,2,1,5,6,4], k = 2",o:"5",n:"2nd largest is 5"},{i:"nums = [3,2,3,1,2,4,5,5,6], k = 4",o:"4",n:""}],
    con:["1 ≤ k ≤ nums.length ≤ 10⁵","-10⁴ ≤ nums[i] ≤ 10⁴"],
    code:{
      python3:`def findKthLargest(nums, k):\n    # Your solution here\n    pass\n\nprint(findKthLargest([3,2,1,5,6,4], 2))      # 5\nprint(findKthLargest([3,2,3,1,2,4,5,5,6], 4)) # 4`,
      javascript:`function findKthLargest(nums, k) {\n    // Your solution here\n}\nconsole.log(findKthLargest([3,2,1,5,6,4], 2)); // 5`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint findKthLargest(vector<int>& nums,int k){ return 0; }\nint main(){\n    vector<int> v={3,2,1,5,6,4};\n    cout<<findKthLargest(v,2)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static int findKthLargest(int[] nums,int k){ return 0; }\n    public static void main(String[] a){\n        System.out.println(findKthLargest(new int[]{3,2,1,5,6,4},2));\n    }\n}`,
    }
  },
  {
    id:"24",title:"Spiral Matrix",diff:"Medium",
    cos:["Amazon","Microsoft","Apple","Google","Adobe","Oracle","JPMorgan"],
    pri:{Amazon:88,Microsoft:85,Apple:80,Google:78,Adobe:82,Oracle:80,JPMorgan:75},
    tags:["Array","Matrix","Simulation"],acc:"47.6%",
    desc:`Given an \`m x n\` matrix, return all elements of the matrix in **spiral order**.`,
    ex:[{i:"matrix = [[1,2,3],[4,5,6],[7,8,9]]",o:"[1,2,3,6,9,8,7,4,5]",n:""},{i:"matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12]]",o:"[1,2,3,4,8,12,11,10,9,5,6,7]",n:""}],
    con:["m == matrix.length","n == matrix[i].length","1 ≤ m, n ≤ 10"],
    code:{
      python3:`def spiralOrder(matrix):\n    # Your solution here\n    pass\n\nprint(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]))         # [1,2,3,6,9,8,7,4,5]\nprint(spiralOrder([[1,2,3,4],[5,6,7,8],[9,10,11,12]])) # [1,2,3,4,8,12,11,10,9,5,6,7]`,
      javascript:`function spiralOrder(matrix) {\n    // Your solution here\n}\nconsole.log(spiralOrder([[1,2,3],[4,5,6],[7,8,9]]));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<int> spiralOrder(vector<vector<int>>& m){ return {}; }\nint main(){\n    vector<vector<int>> m={{1,2,3},{4,5,6},{7,8,9}};\n    auto r=spiralOrder(m);\n    for(int x:r) cout<<x<<" ";\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static List<Integer> spiralOrder(int[][] matrix){ return new ArrayList<>(); }\n    public static void main(String[] a){\n        System.out.println(spiralOrder(new int[][]{{1,2,3},{4,5,6},{7,8,9}}));\n    }\n}`,
    }
  },
  {
    id:"25",title:"Search in Rotated Sorted Array",diff:"Medium",
    cos:["Amazon","Microsoft","Google","Apple","Oracle","Bloomberg","Flipkart"],
    pri:{Amazon:90,Microsoft:87,Google:84,Apple:78,Oracle:85,Bloomberg:80,Flipkart:88},
    tags:["Array","Binary Search"],acc:"39.4%",
    desc:`There is an integer array \`nums\` sorted in ascending order (with **distinct** values) that has been possibly rotated. Given the array \`nums\` and integer \`target\`, return the **index** of target if it is in \`nums\`, or \`-1\` otherwise.\n\nYou must write an algorithm with **O(log n)** runtime.`,
    ex:[{i:"nums = [4,5,6,7,0,1,2], target = 0",o:"4",n:""},{i:"nums = [4,5,6,7,0,1,2], target = 3",o:"-1",n:"Not in array"},{i:"nums = [1], target = 0",o:"-1",n:""}],
    con:["1 ≤ nums.length ≤ 5000","All values unique","O(log n) required"],
    code:{
      python3:`def search(nums, target):\n    # Your solution here - O(log n)\n    pass\n\nprint(search([4,5,6,7,0,1,2], 0))  # 4\nprint(search([4,5,6,7,0,1,2], 3))  # -1\nprint(search([1], 0))               # -1`,
      javascript:`function search(nums, target) {\n    // Your solution here - O(log n)\n}\nconsole.log(search([4,5,6,7,0,1,2], 0)); // 4\nconsole.log(search([4,5,6,7,0,1,2], 3)); // -1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint search(vector<int>& nums,int target){ return -1; }\nint main(){\n    vector<int> v={4,5,6,7,0,1,2};\n    cout<<search(v,0)<<endl;\n    cout<<search(v,3)<<endl;\n}`,
      java:`public class Main{\n    public static int search(int[] nums,int target){ return -1; }\n    public static void main(String[] a){\n        System.out.println(search(new int[]{4,5,6,7,0,1,2},0));\n        System.out.println(search(new int[]{4,5,6,7,0,1,2},3));\n    }\n}`,
    }
  },
  {
    id:"26",title:"Implement Trie (Prefix Tree)",diff:"Medium",
    cos:["Google","Amazon","Microsoft","Meta","Apple","Bloomberg","Salesforce"],
    pri:{Google:92,Amazon:88,Microsoft:84,Meta:80,Apple:72,"Bloomberg":85,Salesforce:78},
    tags:["Hash Table","String","Design","Trie"],acc:"64.9%",
    desc:`A **trie** (pronounced as "try") or **prefix tree** is a tree data structure used to efficiently store and retrieve keys in a dataset of strings.\n\nImplement the Trie class:\n- \`Trie()\` — Initializes the trie object\n- \`void insert(String word)\` — Inserts word into trie\n- \`boolean search(String word)\` — Returns true if word is in trie\n- \`boolean startsWith(String prefix)\` — Returns true if any word in trie starts with prefix`,
    ex:[{i:'insert("apple"); search("apple")→true; search("app")→false; startsWith("app")→true; insert("app"); search("app")→true',o:"[null,true,false,true,null,true]",n:""}],
    con:["1 ≤ word.length, prefix.length ≤ 2000","At most 3×10⁴ calls"],
    code:{
      python3:`class Trie:\n    def __init__(self):\n        pass\n    def insert(self, word: str) -> None:\n        pass\n    def search(self, word: str) -> bool:\n        pass\n    def startsWith(self, prefix: str) -> bool:\n        pass\n\ntrie = Trie()\ntrie.insert("apple")\nprint(trie.search("apple"))     # True\nprint(trie.search("app"))       # False\nprint(trie.startsWith("app"))   # True\ntrie.insert("app")\nprint(trie.search("app"))       # True`,
      javascript:`class Trie {\n    constructor() {}\n    insert(word) {}\n    search(word) {}\n    startsWith(prefix) {}\n}\n\nconst trie = new Trie();\ntrie.insert("apple");\nconsole.log(trie.search("apple"));    // true\nconsole.log(trie.search("app"));      // false\nconsole.log(trie.startsWith("app"));  // true\ntrie.insert("app");\nconsole.log(trie.search("app"));      // true`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nclass Trie{\npublic:\n    Trie(){}\n    void insert(string word){}\n    bool search(string word){ return false; }\n    bool startsWith(string prefix){ return false; }\n};\nint main(){\n    Trie t;\n    t.insert("apple");\n    cout<<t.search("apple")<<endl;    // 1\n    cout<<t.search("app")<<endl;      // 0\n    cout<<t.startsWith("app")<<endl;  // 1\n    t.insert("app");\n    cout<<t.search("app")<<endl;      // 1\n}`,
      java:`public class Main{\n    static class Trie{\n        public Trie(){}\n        public void insert(String word){}\n        public boolean search(String word){ return false; }\n        public boolean startsWith(String prefix){ return false; }\n    }\n    public static void main(String[] a){\n        Trie t=new Trie();\n        t.insert("apple");\n        System.out.println(t.search("apple"));\n        System.out.println(t.search("app"));\n        System.out.println(t.startsWith("app"));\n        t.insert("app");\n        System.out.println(t.search("app"));\n    }\n}`,
    }
  },
  {
    id:"27",title:"Minimum Window Substring",diff:"Hard",
    cos:["Amazon","Google","Meta","Microsoft","LinkedIn","Bloomberg","Adobe"],
    pri:{Amazon:92,Google:90,Meta:88,Microsoft:82,LinkedIn:90,"Bloomberg":88,Adobe:85},
    tags:["String","Sliding Window","Hash Table"],acc:"41.5%",
    desc:`Given two strings \`s\` and \`t\`, return the **minimum window substring** of \`s\` such that every character in \`t\` (including duplicates) is included. If no such window exists, return the empty string \`""\`.`,
    ex:[{i:'s = "ADOBECODEBANC", t = "ABC"',o:'"BANC"',n:"Minimum window containing A,B,C"},{i:'s = "a", t = "a"',o:'"a"',n:""},{i:'s = "a", t = "aa"',o:'""',n:"Not enough a's"}],
    con:["m == s.length, n == t.length","1 ≤ m, n ≤ 10⁵","s and t consist of uppercase and lowercase letters","Answer is unique"],
    code:{
      python3:`def minWindow(s, t):\n    # Your solution here\n    pass\n\nprint(minWindow("ADOBECODEBANC", "ABC"))  # "BANC"\nprint(minWindow("a", "a"))               # "a"\nprint(minWindow("a", "aa"))              # ""`,
      javascript:`function minWindow(s, t) {\n    // Your solution here\n}\nconsole.log(minWindow("ADOBECODEBANC", "ABC")); // "BANC"`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nstring minWindow(string s,string t){ return ""; }\nint main(){\n    cout<<minWindow("ADOBECODEBANC","ABC")<<endl;\n    cout<<minWindow("a","aa")<<endl;\n}`,
      java:`public class Main{\n    public static String minWindow(String s,String t){ return ""; }\n    public static void main(String[] a){\n        System.out.println(minWindow("ADOBECODEBANC","ABC"));\n        System.out.println(minWindow("a","aa"));\n    }\n}`,
    }
  },
  {
    id:"28",title:"Jump Game",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Adobe","Goldman Sachs","Flipkart"],
    pri:{Amazon:87,Google:83,Microsoft:80,Meta:76,Adobe:78,"Goldman Sachs":82,Flipkart:85},
    tags:["Array","Greedy","Dynamic Programming"],acc:"38.5%",
    desc:`You are given an integer array \`nums\`. You are initially positioned at the first index, and each element in the array represents your **maximum jump length** at that position.\n\nReturn \`true\` if you can reach the last index, or \`false\` otherwise.`,
    ex:[{i:"nums = [2,3,1,1,4]",o:"true",n:"Jump 1 to index 1, then 3 to last"},{i:"nums = [3,2,1,0,4]",o:"false",n:"Always land on index 3 (0 jump length)"}],
    con:["1 ≤ nums.length ≤ 10⁴","0 ≤ nums[i] ≤ 10⁵"],
    code:{
      python3:`def canJump(nums):\n    # Your solution here\n    pass\n\nprint(canJump([2,3,1,1,4]))  # True\nprint(canJump([3,2,1,0,4]))  # False`,
      javascript:`function canJump(nums) {\n    // Your solution here\n}\nconsole.log(canJump([2,3,1,1,4])); // true\nconsole.log(canJump([3,2,1,0,4])); // false`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nbool canJump(vector<int>& nums){ return true; }\nint main(){\n    vector<int> v={2,3,1,1,4};\n    cout<<canJump(v)<<endl;\n    vector<int> v2={3,2,1,0,4};\n    cout<<canJump(v2)<<endl;\n}`,
      java:`public class Main{\n    public static boolean canJump(int[] nums){ return true; }\n    public static void main(String[] a){\n        System.out.println(canJump(new int[]{2,3,1,1,4}));\n        System.out.println(canJump(new int[]{3,2,1,0,4}));\n    }\n}`,
    }
  },
  {
    id:"29",title:"Binary Tree Level Order Traversal",diff:"Medium",
    cos:["Amazon","Microsoft","Google","Meta","Bloomberg","Oracle","Salesforce"],
    pri:{Amazon:90,Microsoft:87,Google:84,Meta:80,"Bloomberg":85,Oracle:82,Salesforce:75},
    tags:["Tree","BFS","Binary Tree"],acc:"65.7%",
    desc:`Given the \`root\` of a binary tree, return the **level order traversal** of its nodes' values (i.e., from left to right, level by level).`,
    ex:[{i:"root = [3,9,20,null,null,15,7]",o:"[[3],[9,20],[15,7]]",n:""},{i:"root = [1]",o:"[[1]]",n:""},{i:"root = []",o:"[]",n:""}],
    con:["Number of nodes in [0, 2000]","-1000 ≤ Node.val ≤ 1000"],
    code:{
      python3:`from collections import deque\n\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef levelOrder(root):\n    # Your solution here\n    pass\n\n# Build: [3,9,20,null,null,15,7]\nroot = TreeNode(3)\nroot.left = TreeNode(9)\nroot.right = TreeNode(20)\nroot.right.left = TreeNode(15)\nroot.right.right = TreeNode(7)\nprint(levelOrder(root))  # [[3],[9,20],[15,7]]`,
      javascript:`function levelOrder(root) {\n    // Your solution here\n}\n\nclass TreeNode {\n    constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nconst root = new TreeNode(3, new TreeNode(9), new TreeNode(20, new TreeNode(15), new TreeNode(7)));\nconsole.log(JSON.stringify(levelOrder(root)));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nstruct TreeNode { int val; TreeNode *left,*right; TreeNode(int v):val(v),left(nullptr),right(nullptr){} };\nvector<vector<int>> levelOrder(TreeNode* root){ return {}; }\nint main(){\n    TreeNode* r=new TreeNode(3);\n    r->left=new TreeNode(9); r->right=new TreeNode(20);\n    r->right->left=new TreeNode(15); r->right->right=new TreeNode(7);\n    auto res=levelOrder(r);\n    for(auto& l:res){ for(int v:l) cout<<v<<" "; cout<<"| "; }\n}`,
      java:`import java.util.*;\npublic class Main{\n    static class TreeNode{ int val; TreeNode left,right; TreeNode(int v){val=v;} }\n    public static List<List<Integer>> levelOrder(TreeNode root){ return new ArrayList<>(); }\n    public static void main(String[] a){\n        TreeNode r=new TreeNode(3);\n        r.left=new TreeNode(9); r.right=new TreeNode(20);\n        r.right.left=new TreeNode(15); r.right.right=new TreeNode(7);\n        System.out.println(levelOrder(r));\n    }\n}`,
    }
  },
  {
    id:"30",title:"Decode Ways",diff:"Medium",
    cos:["Amazon","Google","Meta","Microsoft","Bloomberg","Adobe","Flipkart"],
    pri:{Amazon:88,Google:84,Meta:80,Microsoft:76,"Bloomberg":85,Adobe:78,Flipkart:82},
    tags:["String","Dynamic Programming"],acc:"33.9%",
    desc:`A message containing letters A-Z can be **encoded** into numbers using: 'A'→1, 'B'→2, ..., 'Z'→26.\n\nGiven a string \`s\` containing only digits, return the **number of ways** to decode it. If the entire string cannot be decoded, return 0.`,
    ex:[{i:'s = "12"',o:"2",n:'"AB" (1 2) or "L" (12)'},{i:'s = "226"',o:"3",n:'"BZ","VF","BBF"'},{i:'s = "06"',o:"0",n:'"06" cannot map to "F"'}],
    con:["1 ≤ s.length ≤ 100","s contains only digits","s may contain leading zeros"],
    code:{
      python3:`def numDecodings(s):\n    # Your solution here\n    pass\n\nprint(numDecodings("12"))   # 2\nprint(numDecodings("226"))  # 3\nprint(numDecodings("06"))   # 0`,
      javascript:`function numDecodings(s) {\n    // Your solution here\n}\nconsole.log(numDecodings("12"));  // 2\nconsole.log(numDecodings("226")); // 3\nconsole.log(numDecodings("06"));  // 0`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint numDecodings(string s){ return 0; }\nint main(){\n    cout<<numDecodings("12")<<endl;\n    cout<<numDecodings("226")<<endl;\n    cout<<numDecodings("06")<<endl;\n}`,
      java:`public class Main{\n    public static int numDecodings(String s){ return 0; }\n    public static void main(String[] a){\n        System.out.println(numDecodings("12"));\n        System.out.println(numDecodings("226"));\n        System.out.println(numDecodings("06"));\n    }\n}`,
    }
  },
  {
    id:"31",title:"Serialize and Deserialize Binary Tree",diff:"Hard",
    cos:["Google","Amazon","Meta","Microsoft","Bloomberg","LinkedIn","Adobe"],
    pri:{Google:95,Amazon:90,Meta:88,Microsoft:85,"Bloomberg":82,LinkedIn:86,Adobe:80},
    tags:["Tree","DFS","BFS","Design","String"],acc:"56.6%",
    desc:`Design an algorithm to **serialize** and **deserialize** a binary tree.\n\n- \`serialize(root)\` — Encodes a tree to a single string\n- \`deserialize(data)\` — Decodes the string back to the original tree\n\nThere is no restriction on how serialization/deserialization algorithm should work. The encoded string should be as compact as possible.`,
    ex:[{i:"root = [1,2,3,null,null,4,5]",o:"[1,2,3,null,null,4,5]",n:"Serialize then deserialize gives same tree"}],
    con:["Number of nodes in [0, 10⁴]","-1000 ≤ Node.val ≤ 1000"],
    code:{
      python3:`class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val; self.left = left; self.right = right\n\nclass Codec:\n    def serialize(self, root) -> str:\n        # Encode tree to string\n        pass\n\n    def deserialize(self, data: str):\n        # Decode string back to tree\n        pass\n\ndef toList(root):\n    if not root: return []\n    res, q = [], [root]\n    while q:\n        node = q.pop(0)\n        if node:\n            res.append(node.val)\n            q.append(node.left); q.append(node.right)\n        else:\n            res.append(None)\n    return res\n\nroot = TreeNode(1, TreeNode(2), TreeNode(3, TreeNode(4), TreeNode(5)))\ncodec = Codec()\nprint(toList(codec.deserialize(codec.serialize(root))))`,
      javascript:`class TreeNode {\n    constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n}\n\nconst codec = {\n    serialize: function(root) {\n        // Encode tree to string\n    },\n    deserialize: function(data) {\n        // Decode string to tree\n    }\n};\n\nconst root = new TreeNode(1, new TreeNode(2), new TreeNode(3, new TreeNode(4), new TreeNode(5)));\nconst serialized = codec.serialize(root);\nconst deserialized = codec.deserialize(serialized);\nconsole.log(serialized);`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nstruct TreeNode { int val; TreeNode *left,*right; TreeNode(int v):val(v),left(nullptr),right(nullptr){} };\nclass Codec{\npublic:\n    string serialize(TreeNode* root){ return ""; }\n    TreeNode* deserialize(string data){ return nullptr; }\n};\nint main(){\n    Codec c;\n    TreeNode* r=new TreeNode(1);\n    r->left=new TreeNode(2); r->right=new TreeNode(3);\n    string s=c.serialize(r);\n    cout<<s<<endl;\n    TreeNode* d=c.deserialize(s);\n    cout<<(d?d->val:-1)<<endl;\n}`,
      java:`import java.util.*;\npublic class Main{\n    static class TreeNode{ int val; TreeNode left,right; TreeNode(int v){val=v;} }\n    static class Codec{\n        public String serialize(TreeNode root){ return ""; }\n        public TreeNode deserialize(String data){ return null; }\n    }\n    public static void main(String[] a){\n        Codec c=new Codec();\n        TreeNode r=new TreeNode(1);\n        r.left=new TreeNode(2); r.right=new TreeNode(3);\n        String s=c.serialize(r);\n        System.out.println(s);\n        TreeNode d=c.deserialize(s);\n        System.out.println(d!=null?d.val:-1);\n    }\n}`,
    }
  },
  {
    id:"32",title:"Word Search",diff:"Medium",
    cos:["Amazon","Microsoft","Google","Apple","Adobe","Oracle","Walmart"],
    pri:{Amazon:88,Microsoft:85,Google:80,Apple:75,Adobe:82,Oracle:80,Walmart:70},
    tags:["Array","Backtracking","DFS","Matrix"],acc:"40.5%",
    desc:`Given an \`m x n\` grid of characters \`board\` and a string \`word\`, return \`true\` if \`word\` exists in the grid.\n\nThe word can be constructed from letters of sequentially adjacent cells (horizontally or vertically). The same letter cell may not be used more than once.`,
    ex:[{i:'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',o:"true",n:""},{i:'word = "SEE"',o:"true",n:""},{i:'word = "ABCB"',o:"false",n:"Cannot reuse cells"}],
    con:["m == board.length","n == board[i].length","1 ≤ m, n ≤ 6","1 ≤ word.length ≤ 15"],
    code:{
      python3:`def exist(board, word):\n    # Your solution here - backtracking\n    pass\n\nb=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]]\nprint(exist(b, "ABCCED"))  # True\nprint(exist(b, "SEE"))     # True\nprint(exist(b, "ABCB"))    # False`,
      javascript:`function exist(board, word) {\n    // Your solution here - backtracking\n}\nconst b=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]];\nconsole.log(exist(b, "ABCCED")); // true\nconsole.log(exist(b, "ABCB"));   // false`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nbool exist(vector<vector<char>>& board,string word){ return false; }\nint main(){\n    vector<vector<char>> b={{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n    cout<<exist(b,"ABCCED")<<endl;\n    cout<<exist(b,"ABCB")<<endl;\n}`,
      java:`public class Main{\n    public static boolean exist(char[][] board,String word){ return false; }\n    public static void main(String[] a){\n        char[][] b={{'A','B','C','E'},{'S','F','C','S'},{'A','D','E','E'}};\n        System.out.println(exist(b,"ABCCED"));\n        System.out.println(exist(b,"ABCB"));\n    }\n}`,
    }
  },
  {
    id:"33",title:"Binary Search",diff:"Easy",
    cos:["Google","Amazon","Microsoft","Apple","Oracle","Bloomberg","Flipkart","Walmart"],
    pri:{Google:88,Amazon:85,Microsoft:82,Apple:80,Oracle:85,Bloomberg:78,Flipkart:82,Walmart:80},
    tags:["Array","Binary Search"],acc:"55.2%",
    desc:`Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, return its **index**. Otherwise, return \`-1\`.\n\nYou must write an algorithm with **O(log n)** runtime complexity.`,
    ex:[{i:"nums = [-1,0,3,5,9,12], target = 9",o:"4",n:"9 is at index 4"},{i:"nums = [-1,0,3,5,9,12], target = 2",o:"-1",n:"2 does not exist"}],
    con:["1 ≤ nums.length ≤ 10⁴","All integers distinct","nums sorted ascending","O(log n) required"],
    code:{
      python3:`def search(nums, target):\n    # Your solution here - O(log n)\n    pass\n\nprint(search([-1,0,3,5,9,12], 9))  # 4\nprint(search([-1,0,3,5,9,12], 2))  # -1`,
      javascript:`function search(nums, target) {\n    // Your solution here - O(log n)\n}\nconsole.log(search([-1,0,3,5,9,12], 9)); // 4\nconsole.log(search([-1,0,3,5,9,12], 2)); // -1`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nint search(vector<int>& nums,int target){ return -1; }\nint main(){\n    vector<int> v={-1,0,3,5,9,12};\n    cout<<search(v,9)<<endl;\n    cout<<search(v,2)<<endl;\n}`,
      java:`public class Main{\n    public static int search(int[] nums,int target){ return -1; }\n    public static void main(String[] a){\n        System.out.println(search(new int[]{-1,0,3,5,9,12},9));\n        System.out.println(search(new int[]{-1,0,3,5,9,12},2));\n    }\n}`,
    }
  },
  {
    id:"34",title:"Combination Sum",diff:"Medium",
    cos:["Amazon","Google","Microsoft","Meta","Adobe","Bloomberg","Flipkart"],
    pri:{Amazon:87,Google:83,Microsoft:80,Meta:76,Adobe:80,"Bloomberg":78,Flipkart:82},
    tags:["Array","Backtracking"],acc:"69.5%",
    desc:`Given an array of **distinct** integers \`candidates\` and a target integer \`target\`, return a list of all unique combinations of \`candidates\` where the chosen numbers sum to \`target\`. The same number may be chosen from \`candidates\` an **unlimited** number of times.\n\nReturn the combinations in any order.`,
    ex:[{i:"candidates = [2,3,6,7], target = 7",o:"[[2,2,3],[7]]",n:""},{i:"candidates = [2,3,5], target = 8",o:"[[2,2,2,2],[2,3,3],[3,5]]",n:""}],
    con:["1 ≤ candidates.length ≤ 30","2 ≤ candidates[i] ≤ 40","All elements distinct","1 ≤ target ≤ 40"],
    code:{
      python3:`def combinationSum(candidates, target):\n    # Your solution here - backtracking\n    pass\n\nprint(combinationSum([2,3,6,7], 7))  # [[2,2,3],[7]]\nprint(combinationSum([2,3,5], 8))     # [[2,2,2,2],[2,3,3],[3,5]]`,
      javascript:`function combinationSum(candidates, target) {\n    // Your solution here - backtracking\n}\nconsole.log(JSON.stringify(combinationSum([2,3,6,7], 7)));`,
      cpp:`#include<bits/stdc++.h>\nusing namespace std;\nvector<vector<int>> combinationSum(vector<int>& c,int t){ return {}; }\nint main(){\n    vector<int> c={2,3,6,7};\n    auto r=combinationSum(c,7);\n    for(auto& v:r){ for(int x:v) cout<<x<<","; cout<<"| "; }\n}`,
      java:`import java.util.*;\npublic class Main{\n    public static List<List<Integer>> combinationSum(int[] c,int t){ return new ArrayList<>(); }\n    public static void main(String[] a){\n        System.out.println(combinationSum(new int[]{2,3,6,7},7));\n    }\n}`,
    }
  },
];

const ALL_COMPANIES = ["All", ...Object.keys(CO_CLR)];
const DIFFS = ["All", "Easy", "Medium", "Hard"];

const diffColor = (d) => d === "Easy" ? C.easy : d === "Medium" ? C.med : C.hard;
const Tag = ({ label }) => (
  <span style={{ padding: "2px 7px", borderRadius: 4, fontSize: 11, background: `${C.accent}15`, color: C.accent, border: `1px solid ${C.accent}30`, fontWeight: 500 }}>{label}</span>
);

function AddModal({ onAdd, onClose }) {
  const [form, setForm] = useState({ title: "", diff: "Easy", cos: [], tags: "", desc: "", code: "" });
  const toggleCo = (c) => setForm(f => ({ ...f, cos: f.cos.includes(c) ? f.cos.filter(x => x !== c) : [...f.cos, c] }));
  const submit = () => {
    if (!form.title.trim()) return;
    onAdd({ id: `custom_${Date.now()}`, title: form.title, diff: form.diff, cos: form.cos, pri: Object.fromEntries(form.cos.map(c => [c, 70])), tags: form.tags.split(",").map(t => t.trim()).filter(Boolean), acc: "N/A", desc: form.desc || "Custom problem.", ex: [], con: [], code: Object.fromEntries(LANGS.map(l => [l.id, form.code || `# ${form.title}\n# Write your solution here\n`])) });
  };
  const ov = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 };
  const box = { background: C.s1, border: `1px solid ${C.border}`, borderRadius: 12, padding: 24, width: 500, maxWidth: "92vw", maxHeight: "88vh", overflowY: "auto" };
  const inp = { width: "100%", padding: "7px 10px", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, color: C.text, fontSize: 13, fontFamily: "'Outfit',sans-serif" };
  return (
    <div style={ov} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={box}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          <span style={{ color: C.text, fontSize: 15, fontWeight: 700 }}>Add Custom Problem</span>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.sub, fontSize: 20, cursor: "pointer" }}>×</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 4 }}>Title *</label><input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={inp} placeholder="Problem title..." /></div>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6 }}>Difficulty</label>
            <div style={{ display: "flex", gap: 8 }}>{["Easy","Medium","Hard"].map(d => <button key={d} onClick={() => setForm(f => ({ ...f, diff: d }))} style={{ padding: "5px 14px", borderRadius: 20, border: `1px solid ${diffColor(d)}50`, background: form.diff === d ? diffColor(d) : "transparent", color: form.diff === d ? "#000" : diffColor(d), fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{d}</button>)}</div>
          </div>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 6 }}>Companies</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{Object.keys(CO_CLR).map(c => <button key={c} onClick={() => toggleCo(c)} style={{ padding: "3px 9px", borderRadius: 20, border: `1px solid ${CO_CLR[c]}50`, background: form.cos.includes(c) ? CO_CLR[c] : "transparent", color: form.cos.includes(c) ? "#fff" : CO_CLR[c], fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{c}</button>)}</div>
          </div>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 4 }}>Tags (comma-separated)</label><input value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} style={inp} placeholder="Array, Dynamic Programming..." /></div>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 4 }}>Description</label><textarea value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} style={{ ...inp, height: 80 }} placeholder="Problem description..." /></div>
          <div><label style={{ fontSize: 12, color: C.sub, display: "block", marginBottom: 4 }}>Starter Code (applies to all languages)</label><textarea value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value }))} style={{ ...inp, height: 80, fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }} placeholder="# Write starter code here..." /></div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 4 }}>
            <button onClick={onClose} style={{ padding: "6px 14px", borderRadius: 6, border: `1px solid ${C.border}`, background: "transparent", color: C.sub, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>Cancel</button>
            <button onClick={submit} style={{ padding: "6px 16px", borderRadius: 6, border: "none", background: C.accent, color: "#000", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>Add Problem</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeEditor({ code, onChange }) {
  const taRef = useRef(null);
  const lines = code.split("\n").length;
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = e.target.selectionStart, end = e.target.selectionEnd;
      const next = code.slice(0, s) + "    " + code.slice(end);
      onChange(next);
      setTimeout(() => { if (taRef.current) taRef.current.selectionStart = taRef.current.selectionEnd = s + 4; }, 0);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const s = e.target.selectionStart;
      const lineStart = code.lastIndexOf("\n", s - 1) + 1;
      const cur = code.slice(lineStart, s);
      const indent = cur.match(/^(\s*)/)[1];
      const extra = cur.trimEnd().endsWith(":") ? "    " : "";
      const next = code.slice(0, s) + "\n" + indent + extra + code.slice(e.target.selectionEnd);
      onChange(next);
      setTimeout(() => { if (taRef.current) { const p = s + 1 + indent.length + extra.length; taRef.current.selectionStart = taRef.current.selectionEnd = p; } }, 0);
    }
  }, [code, onChange]);
  return (
    <div style={{ display: "flex", flex: 1, overflow: "hidden", fontFamily: "'JetBrains Mono',monospace", fontSize: 13, lineHeight: "1.6" }}>
      <div style={{ padding: "12px 6px 12px 12px", background: C.bg, color: C.muted, textAlign: "right", userSelect: "none", minWidth: 40, borderRight: `1px solid ${C.border}`, overflowY: "hidden" }}>
        {Array.from({ length: Math.max(lines, 1) }, (_, i) => <div key={i} style={{ lineHeight: "1.6", fontSize: 12 }}>{i + 1}</div>)}
      </div>
      <textarea ref={taRef} value={code} onChange={e => onChange(e.target.value)} onKeyDown={handleKeyDown} spellCheck={false}
        style={{ flex: 1, padding: 12, background: C.bg, color: C.text, border: "none", fontFamily: "inherit", fontSize: "inherit", lineHeight: "inherit", tabSize: 4, overflowY: "auto" }} />
    </div>
  );
}

function OutputPanel({ output }) {
  if (!output) return <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: C.muted, fontSize: 13 }}>Run your code to see output here</div>;
  if (output.type === "running") return <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", color: C.running, fontSize: 13 }}>⟳ Executing…</div>;
  return (
    <div style={{ flex: 1, padding: 14, overflowY: "auto", fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5 }}>
      {output.stdout && <div><div style={{ color: C.success, fontSize: 11, fontWeight: 700, marginBottom: 6, fontFamily: "'Outfit',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em" }}>Output {output.time != null ? `· ${output.time}ms` : ""}</div><pre style={{ color: C.text, whiteSpace: "pre-wrap", lineHeight: 1.65 }}>{output.stdout}</pre></div>}
      {output.stderr && <div style={{ marginTop: output.stdout ? 14 : 0 }}><div style={{ color: C.error, fontSize: 11, fontWeight: 700, marginBottom: 6, fontFamily: "'Outfit',sans-serif", textTransform: "uppercase", letterSpacing: "0.05em" }}>Error / Stderr</div><pre style={{ color: C.error, whiteSpace: "pre-wrap", lineHeight: 1.65, opacity: 0.9 }}>{output.stderr}</pre></div>}
      {!output.stdout && !output.stderr && <div style={{ color: C.sub, fontSize: 13 }}>No output produced.</div>}
    </div>
  );
}

function DescPanel({ p }) {
  const renderText = (text) => text.split(/(`[^`]+`|\*\*[^*]+\*\*|\n)/).map((seg, i) => {
    if (seg.startsWith("`") && seg.endsWith("`")) return <code key={i} style={{ background: `${C.accent}20`, color: C.accent, padding: "1px 5px", borderRadius: 3, fontFamily: "'JetBrains Mono',monospace", fontSize: "0.88em" }}>{seg.slice(1,-1)}</code>;
    if (seg.startsWith("**") && seg.endsWith("**")) return <strong key={i} style={{ color: C.text, fontWeight: 600 }}>{seg.slice(2,-2)}</strong>;
    if (seg === "\n") return <br key={i} />;
    return seg;
  });
  return (
    <div style={{ padding: "16px 20px", overflowY: "auto", height: "100%", color: C.sub, fontSize: 13.5, lineHeight: 1.75 }}>
      <div style={{ color: C.text, fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{p.title}</div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
        <span style={{ padding: "2px 9px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: `${diffColor(p.diff)}20`, color: diffColor(p.diff), border: `1px solid ${diffColor(p.diff)}40` }}>{p.diff}</span>
        <span style={{ color: C.muted, fontSize: 12 }}>Acceptance: {p.acc}</span>
      </div>
      <div style={{ marginBottom: 20 }}>{renderText(p.desc)}</div>
      {p.ex.map((ex, i) => (
        <div key={i} style={{ background: C.s2, border: `1px solid ${C.border}`, borderRadius: 8, padding: 12, marginBottom: 10, fontSize: 13 }}>
          <div style={{ color: C.sub, fontSize: 12, marginBottom: 6, fontWeight: 600 }}>Example {i + 1}</div>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>
            <div><span style={{ color: C.muted }}>Input: </span><span style={{ color: C.text }}>{ex.i}</span></div>
            <div><span style={{ color: C.muted }}>Output: </span><span style={{ color: C.easy }}>{ex.o}</span></div>
            {ex.n && <div style={{ color: C.sub, marginTop: 4, fontFamily: "'Outfit',sans-serif", fontSize: 12 }}>{ex.n}</div>}
          </div>
        </div>
      ))}
      {p.con.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ color: C.text, fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Constraints</div>
          {p.con.map((c, i) => <div key={i} style={{ display: "flex", gap: 8, marginBottom: 4 }}><span style={{ color: C.accent }}>•</span><code style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: C.sub }}>{c}</code></div>)}
        </div>
      )}
      {p.tags.length > 0 && <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 6 }}>{p.tags.map(t => <Tag key={t} label={t} />)}</div>}
      <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${C.border}` }}>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Company Frequency (last 10 years)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {Object.entries(p.pri).sort(([,a],[,b]) => b - a).map(([co, score]) => (
            <div key={co} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, color: CO_CLR[co] || "#aaa", fontWeight: 700, minWidth: 90 }}>{co}</span>
              <div style={{ flex: 1, height: 5, background: C.s3, borderRadius: 3 }}>
                <div style={{ width: `${score}%`, height: "100%", background: CO_CLR[co] || "#666", borderRadius: 3, transition: "width 0.4s" }} />
              </div>
              <span style={{ fontSize: 11, color: C.muted, minWidth: 28 }}>{score}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [problems, setProblems] = useState(PROBLEMS);
  const [selectedId, setSelectedId] = useState("1");
  const [lang, setLang] = useState("python3");
  const [codes, setCodes] = useState({});
  const [statuses, setStatuses] = useState({});
  const [output, setOutput] = useState(null);
  const [running, setRunning] = useState(false);
  const [coFilter, setCoFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("desc");
  const [stdin, setStdin] = useState("");
  const [showStdin, setShowStdin] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [sideOpen, setSideOpen] = useState(true);

  const p = problems.find(x => x.id === selectedId);
  const codeKey = `${selectedId}__${lang}`;
  const code = codes[codeKey] !== undefined ? codes[codeKey] : (p?.code[lang] || "");

  useEffect(() => {
    (async () => {
      try {
        const c = await window.storage.get("ca2_codes");
        const s = await window.storage.get("ca2_statuses");
        const pr = await window.storage.get("ca2_problems");
        if (c) setCodes(JSON.parse(c.value));
        if (s) setStatuses(JSON.parse(s.value));
        if (pr) setProblems([...PROBLEMS, ...JSON.parse(pr.value)]);
      } catch (e) {}
    })();
  }, []);

  const saveCode = useCallback((val) => {
    const next = { ...codes, [codeKey]: val };
    setCodes(next);
    window.storage.set("ca2_codes", JSON.stringify(next)).catch(() => {});
  }, [codes, codeKey]);

  const markStatus = useCallback((id, status) => {
    const next = { ...statuses, [id]: status };
    setStatuses(next);
    window.storage.set("ca2_statuses", JSON.stringify(next)).catch(() => {});
  }, [statuses]);

  const runCode = async () => {
    setRunning(true);
    setOutput({ type: "running" });
    setTab("output");
    markStatus(selectedId, statuses[selectedId] === "solved" ? "solved" : "attempted");
    const lc = LANGS.find(l => l.id === lang);
    try {
      const res = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: lc.piston, version: lc.ver, files: [{ content: code }], stdin }),
      });
      const data = await res.json();
      const run = data.run || {};
      const hasErr = run.code !== 0 || (run.stderr && !run.stdout);
      if (!hasErr && statuses[selectedId] !== "solved") markStatus(selectedId, "solved");
      setOutput({ type: hasErr ? "error" : "success", stdout: run.stdout || "", stderr: run.stderr || "", time: run.wall_time });
    } catch (err) {
      setOutput({ type: "error", stdout: "", stderr: "Could not reach execution server. Check your connection." });
    }
    setRunning(false);
  };

  const addProblem = (newP) => {
    const extra = problems.filter(x => x.id.startsWith("custom_"));
    const updated = [...PROBLEMS, ...extra, newP];
    setProblems(updated);
    window.storage.set("ca2_problems", JSON.stringify([...extra, newP])).catch(() => {});
    setShowAdd(false);
    setSelectedId(newP.id);
  };

  const deleteProblem = (id) => {
    const updated = problems.filter(x => x.id !== id);
    setProblems(updated);
    const extra = updated.filter(x => x.id.startsWith("custom_"));
    window.storage.set("ca2_problems", JSON.stringify(extra)).catch(() => {});
    if (selectedId === id) setSelectedId(updated[0]?.id || "1");
  };

  const filtered = problems.filter(x => {
    if (coFilter !== "All" && !x.cos.includes(coFilter)) return false;
    if (diffFilter !== "All" && x.diff !== diffFilter) return false;
    if (search && !x.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => coFilter !== "All" ? (b.pri[coFilter] || 0) - (a.pri[coFilter] || 0) : 0);

  const solved = Object.values(statuses).filter(s => s === "solved").length;
  const attempted = Object.values(statuses).filter(s => s === "attempted").length;
  const statusIcon = (id) => ({ "solved": { i: "✓", c: C.easy }, "attempted": { i: "~", c: C.warn } }[statuses[id]] || { i: "○", c: C.muted });

  const statsEasy = filtered.filter(x => x.diff === "Easy").length;
  const statsMed = filtered.filter(x => x.diff === "Medium").length;
  const statsHard = filtered.filter(x => x.diff === "Hard").length;

  return (
    <div style={{ fontFamily: "'Outfit',sans-serif", background: C.bg, color: C.text, height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ height: 48, background: C.s1, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", padding: "0 16px", gap: 12, flexShrink: 0 }}>
        <button onClick={() => setSideOpen(v => !v)} style={{ background: "none", border: "none", color: C.sub, fontSize: 18, cursor: "pointer", padding: 4 }}>☰</button>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
          <span style={{ fontSize: 17, fontWeight: 800, color: C.accent, letterSpacing: "-0.03em" }}>CODE</span>
          <span style={{ fontSize: 17, fontWeight: 800, color: C.text, letterSpacing: "-0.03em" }}>ARENA</span>
          <span style={{ fontSize: 11, color: C.muted, marginLeft: 6 }}>{problems.length} problems · {Object.keys(CO_CLR).length} companies</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: "flex", gap: 14, fontSize: 12 }}>
          <span style={{ color: C.easy }}>✓ {solved}</span>
          <span style={{ color: C.warn }}>~ {attempted}</span>
          <span style={{ color: C.muted }}>{problems.length - solved - attempted} unsolved</span>
        </div>
        <button onClick={() => setShowAdd(true)} style={{ padding: "5px 14px", borderRadius: 6, border: `1px solid ${C.accent}`, background: `${C.accent}15`, color: C.accent, fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>+ Add Problem</button>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Sidebar */}
        {sideOpen && (
          <div style={{ width: 264, background: C.s1, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div style={{ padding: "10px 12px 6px" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search problems…"
                style={{ width: "100%", padding: "7px 10px", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, color: C.text, fontSize: 12, fontFamily: "'Outfit',sans-serif" }} />
            </div>
            {/* Difficulty filter */}
            <div style={{ padding: "4px 12px 8px", display: "flex", gap: 5 }}>
              {DIFFS.map(d => (
                <button key={d} onClick={() => setDiffFilter(d)} style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: "pointer", border: `1px solid ${d==="All"?C.border:`${diffColor(d)}50`}`, background: diffFilter===d?(d==="All"?C.accent:diffColor(d)):"transparent", color: diffFilter===d?"#000":(d==="All"?C.sub:diffColor(d)) }}>{d}</button>
              ))}
            </div>
            {/* Company filter */}
            <div style={{ padding: "2px 12px 8px" }}>
              <div style={{ fontSize: 10, color: C.muted, marginBottom: 5, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>Filter by Company</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {ALL_COMPANIES.map(c => (
                  <button key={c} onClick={() => setCoFilter(c)} style={{ padding: "2px 7px", borderRadius: 12, fontSize: 10, fontWeight: 700, cursor: "pointer", border: `1px solid ${c==="All"?C.border:`${CO_CLR[c]||"#888"}50`}`, background: coFilter===c?(c==="All"?C.accent:CO_CLR[c]||"#888"):"transparent", color: coFilter===c?"#fff":(c==="All"?C.sub:CO_CLR[c]||"#aaa") }}>{c}</button>
                ))}
              </div>
            </div>
            {/* Stats bar */}
            <div style={{ padding: "4px 12px 8px", borderBottom: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", gap: 10, fontSize: 11 }}>
                <span style={{ color: C.easy }}>E:{statsEasy}</span>
                <span style={{ color: C.med }}>M:{statsMed}</span>
                <span style={{ color: C.hard }}>H:{statsHard}</span>
                <span style={{ color: C.muted }}>{filtered.length} shown</span>
              </div>
            </div>
            {/* Problem list */}
            <div style={{ flex: 1, overflowY: "auto" }}>
              {coFilter !== "All" && filtered.length > 0 && <div style={{ padding: "6px 12px 2px", fontSize: 10, color: C.muted, fontStyle: "italic" }}>↓ sorted by {coFilter} frequency</div>}
              {filtered.length === 0 && <div style={{ padding: 24, color: C.muted, fontSize: 12, textAlign: "center" }}>No problems match current filters</div>}
              {filtered.map((prob, idx) => {
                const st = statusIcon(prob.id);
                const isSelected = prob.id === selectedId;
                return (
                  <div key={prob.id} onClick={() => { setSelectedId(prob.id); setTab("desc"); setOutput(null); }}
                    style={{ padding: "8px 12px", cursor: "pointer", borderLeft: `3px solid ${isSelected?C.accent:"transparent"}`, background: isSelected?C.accentBg:"transparent", transition: "all 0.1s", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ fontSize: 11, color: st.c, minWidth: 14, fontFamily: "'JetBrains Mono',monospace", marginTop: 2 }}>{st.i}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: isSelected?600:400, color: isSelected?C.text:C.sub, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {coFilter!=="All"?`${idx+1}.`:`${prob.id}.`} {prob.title}
                      </div>
                      <div style={{ display: "flex", gap: 6, marginTop: 2, alignItems: "center", flexWrap: "wrap" }}>
                        <span style={{ fontSize: 10.5, fontWeight: 700, color: diffColor(prob.diff) }}>{prob.diff}</span>
                        {coFilter!=="All" && prob.pri[coFilter] && <span style={{ fontSize: 10, color: CO_CLR[coFilter], fontWeight: 600 }}>{prob.pri[coFilter]}%</span>}
                        {prob.cos.slice(0,2).map(co => <span key={co} style={{ width: 6, height: 6, borderRadius: 2, background: CO_CLR[co]||"#666", display: "inline-block" }} title={co} />)}
                      </div>
                    </div>
                    {prob.id.startsWith("custom_") && <button onClick={e => { e.stopPropagation(); deleteProblem(prob.id); }} style={{ background: "none", border: "none", color: C.muted, fontSize: 14, cursor: "pointer" }}>×</button>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Main Panel */}
        {p && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Tabs + problem info */}
            <div style={{ background: C.s1, borderBottom: `1px solid ${C.border}`, padding: "0 16px", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 10, paddingBottom: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{p.title}</span>
                <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700, background: `${diffColor(p.diff)}15`, color: diffColor(p.diff), border: `1px solid ${diffColor(p.diff)}40` }}>{p.diff}</span>
                {p.cos.slice(0, 5).map(c => <span key={c} style={{ fontSize: 10, color: CO_CLR[c]||"#aaa", fontWeight: 700, padding: "1px 6px", background: `${CO_CLR[c]||"#888"}12`, borderRadius: 10, border: `1px solid ${CO_CLR[c]||"#888"}25` }}>{c}</span>)}
                {p.cos.length > 5 && <span style={{ fontSize: 10, color: C.muted }}>+{p.cos.length-5} more</span>}
              </div>
              <div style={{ display: "flex", gap: 0 }}>
                {[["desc","Description"],["code","Solution"],["output","Output"]].map(([id, label]) => (
                  <button key={id} onClick={() => setTab(id)} style={{ padding: "7px 16px", background: "none", border: "none", borderBottom: `2px solid ${tab===id?C.accent:"transparent"}`, color: tab===id?C.accent:C.muted, fontSize: 12.5, fontWeight: 600, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Outfit',sans-serif" }}>
                    {label}
                    {id==="output" && output && output.type!=="running" && <span style={{ marginLeft: 5, width: 6, height: 6, borderRadius: "50%", background: output.type==="error"?C.error:C.success, display: "inline-block", verticalAlign: "middle" }} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              {tab === "desc" && <DescPanel p={p} />}
              {tab === "code" && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ padding: "8px 12px", borderBottom: `1px solid ${C.border}`, display: "flex", gap: 8, alignItems: "center", flexShrink: 0, background: C.s1 }}>
                    <select value={lang} onChange={e => setLang(e.target.value)} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, color: C.text, padding: "5px 10px", fontSize: 12, fontFamily: "'Outfit',sans-serif", cursor: "pointer" }}>
                      {LANGS.map(l => <option key={l.id} value={l.id}>{l.label}</option>)}
                    </select>
                    <div style={{ flex: 1 }} />
                    <button onClick={() => saveCode(p.code[lang] || "")} style={{ background: "none", border: `1px solid ${C.border}`, color: C.sub, padding: "5px 10px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>Reset</button>
                    <button onClick={() => setShowStdin(v => !v)} style={{ background: showStdin?C.accentBg:"none", border: `1px solid ${showStdin?C.accent:C.border}`, color: showStdin?C.accent:C.sub, padding: "5px 10px", borderRadius: 6, fontSize: 11, cursor: "pointer", fontFamily: "'Outfit',sans-serif" }}>stdin</button>
                    <button onClick={runCode} disabled={running} style={{ background: running?C.accentBg:C.accent, border: `1px solid ${C.accent}`, color: running?C.accent:"#000", padding: "6px 20px", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: running?"not-allowed":"pointer", fontFamily: "'Outfit',sans-serif", letterSpacing: "0.03em", transition: "all 0.15s" }}>
                      {running ? "Running…" : "▶ Run"}
                    </button>
                  </div>
                  {showStdin && (
                    <div style={{ padding: "8px 12px", borderBottom: `1px solid ${C.border}`, background: C.s2, flexShrink: 0 }}>
                      <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>Custom stdin</div>
                      <textarea value={stdin} onChange={e => setStdin(e.target.value)} rows={3}
                        style={{ width: "100%", background: C.bg, border: `1px solid ${C.border}`, borderRadius: 6, color: C.text, padding: "6px 10px", fontSize: 12, fontFamily: "'JetBrains Mono',monospace" }}
                        placeholder="Provide stdin here…" />
                    </div>
                  )}
                  <CodeEditor code={code} onChange={saveCode} />
                </div>
              )}
              {tab === "output" && (
                <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <div style={{ padding: "8px 14px", borderBottom: `1px solid ${C.border}`, display: "flex", gap: 8, alignItems: "center", background: C.s1, flexShrink: 0 }}>
                    <span style={{ fontSize: 12, color: C.sub, fontWeight: 600 }}>Execution Output</span>
                    <div style={{ flex: 1 }} />
                    <button onClick={runCode} disabled={running} style={{ background: C.accent, border: "none", color: "#000", padding: "5px 16px", borderRadius: 6, fontSize: 12, fontWeight: 700, cursor: running?"not-allowed":"pointer", opacity: running?0.5:1, fontFamily: "'Outfit',sans-serif" }}>
                      {running?"Running…":"▶ Run Again"}
                    </button>
                  </div>
                  <OutputPanel output={output} />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      {showAdd && <AddModal onAdd={addProblem} onClose={() => setShowAdd(false)} />}
    </div>
  );
}
