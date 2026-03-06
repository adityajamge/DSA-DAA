export interface PracticeTarget {
    Problems?: number;
    Focus?: string;
    Difficulty?: string;
    Revisions?: string;
    Mock_Tests?: string;
}

export interface Phase {
    id: string;
    title: string;
    goal: string;
    codingRule?: string;
    outcome?: string;
    condition?: string;
    practiceTarget?: PracticeTarget;
    topics: { id: string; title: string }[];
}

export const roadmapMetaData = {
    Total_Practice_Goal: {
        Campus_Level: "300 Quality Problems",
        Google_Level: "400-450 Quality Problems",
        Revisions: "Re-solve 30% of solved problems within 2 weeks",
        Mock_Interviews: "Bi-weekly after Phase 2"
    },
    Daily_Routine_Template: {
        Day_Plan: [
            "1 New Problem (Medium)",
            "1 Pattern Reinforcement Problem",
            "Time Complexity Explanation Practice (5 minutes verbal)",
            "Manual Code Writing"
        ],
        Weekend: [
            "1 Timed Mock (90 minutes)",
            "Error Analysis and Weakness Review"
        ]
    },
    Golden_Rules: [
        "Depth over breadth",
        "Struggle 30 minutes before seeing solution",
        "Never copy code directly",
        "Re-solve difficult problems after 7 days",
        "Explain solution aloud as if teaching interviewer"
    ],
    Final_Outcome: "Strong DSA logic, confident implementation, interview-ready thinking with distinction-level mastery."
};

export const roadmapData: Phase[] = [
    {
        id: "phase-0",
        title: "Phase 0: Mindset Reset (Week 1-2)",
        goal: "Build thinking clarity and remove fear of complexity.",
        codingRule: "Write every recursive solution manually. Explain time complexity aloud after solving.",
        outcome: "Able to derive complexity confidently and think recursively without fear.",
        practiceTarget: {
            Problems: 25,
            Focus: "Recursion + Time Complexity derivation",
            Difficulty: "Easy to Medium"
        },
        topics: [
            { id: "p0-1", title: "Big-O, Big-Theta, Big-Omega (deep understanding, not memorization)" },
            { id: "p0-2", title: "Worst, Average, Best case analysis" },
            { id: "p0-3", title: "Recursion thinking (call stack visualization)" },
            { id: "p0-4", title: "Time vs Space tradeoff" },
            { id: "p0-5", title: "Basic mathematical reasoning (log, exponent growth, combinations)" }
        ]
    },
    {
        id: "phase-1",
        title: "Phase 1: Foundation Strength (Week 3-6)",
        goal: "Master core patterns used in 70% of interviews.",
        codingRule: "No AI assistance. Solve in 30 minutes max. Debug manually.",
        outcome: "Instant pattern recognition in array/string problems.",
        practiceTarget: {
            Problems: 90,
            Difficulty: "Easy + Medium",
            Revisions: "Re-solve 20 selected problems after 1 week"
        },
        topics: [
            { id: "p1-1", title: "Arrays & Strings: Sliding Window" },
            { id: "p1-2", title: "Arrays & Strings: Two Pointer Technique" },
            { id: "p1-3", title: "Arrays & Strings: Prefix Sum" },
            { id: "p1-4", title: "Arrays & Strings: Kadane’s Algorithm" },
            { id: "p1-5", title: "Arrays & Strings: Binary Search (normal + on answer)" },
            { id: "p1-6", title: "Arrays & Strings: Hashing for frequency and substring problems" }
        ]
    },
    {
        id: "phase-2",
        title: "Phase 2: Data Structure Control (Week 7-10)",
        goal: "Gain confidence with structured data.",
        codingRule: "Implement Linked List and Heap from scratch at least once.",
        practiceTarget: {
            Problems: 70,
            Difficulty: "Medium",
            Mock_Tests: "1 per week"
        },
        topics: [
            { id: "p2-1", title: "Linked List: Reverse" },
            { id: "p2-2", title: "Linked List: Cycle Detection" },
            { id: "p2-3", title: "Linked List: Merge Lists" },
            { id: "p2-4", title: "Linked List: Fast & Slow Pointer" },
            { id: "p2-5", title: "Stack & Queue: Monotonic Stack" },
            { id: "p2-6", title: "Stack & Queue: Next Greater Element" },
            { id: "p2-7", title: "Stack & Queue: Valid Parentheses" },
            { id: "p2-8", title: "Stack & Queue: Sliding Window Maximum" },
            { id: "p2-9", title: "Heap: Min Heap / Max Heap usage" },
            { id: "p2-10", title: "Heap: Top K problems" }
        ]
    },
    {
        id: "phase-3",
        title: "Phase 3: Trees and Graphs (Week 11-16)",
        goal: "Master traversal and structural thinking.",
        codingRule: "Draw structure before coding. Explain traversal logic clearly.",
        practiceTarget: {
            Problems: 100,
            Difficulty: "Medium + Few Hard"
        },
        topics: [
            { id: "p3-1", title: "Trees: DFS (Pre, In, Post)" },
            { id: "p3-2", title: "Trees: BFS (Level Order)" },
            { id: "p3-3", title: "Trees: Height, Diameter" },
            { id: "p3-4", title: "Trees: Lowest Common Ancestor" },
            { id: "p3-5", title: "Trees: BST validation and Kth smallest" },
            { id: "p3-6", title: "Graphs: Adjacency List representation" },
            { id: "p3-7", title: "Graphs: BFS, DFS" },
            { id: "p3-8", title: "Graphs: Cycle Detection" },
            { id: "p3-9", title: "Graphs: Topological Sort" },
            { id: "p3-10", title: "Graphs: Dijkstra" },
            { id: "p3-11", title: "Graphs: Minimum Spanning Tree" },
        ]
    },
    {
        id: "phase-4",
        title: "Phase 4: Dynamic Programming (Week 17-22)",
        goal: "Develop optimization instinct.",
        codingRule: "Start with recursion → add memoization → convert to tabulation.",
        practiceTarget: {
            Problems: 70,
            Difficulty: "Medium to Hard"
        },
        topics: [
            { id: "p4-1", title: "1D DP (Fibonacci, Climbing Stairs)" },
            { id: "p4-2", title: "0/1 Knapsack" },
            { id: "p4-3", title: "Longest Common Subsequence" },
            { id: "p4-4", title: "Longest Increasing Subsequence" },
            { id: "p4-5", title: "DP on Trees" },
            { id: "p4-6", title: "DP on Graph basics" }
        ]
    },
    {
        id: "phase-5",
        title: "Phase 5: Advanced Optional (Week 23-26)",
        goal: "Edge over competition (Google-level depth).",
        codingRule: "Only if aiming for top-tier product companies.",
        condition: "Only if aiming for top-tier product companies.",
        practiceTarget: {
            Problems: 40,
            Difficulty: "Medium + Hard"
        },
        topics: [
            { id: "p5-1", title: "Trie" },
            { id: "p5-2", title: "Disjoint Set Union" },
            { id: "p5-3", title: "Segment Tree" },
            { id: "p5-4", title: "Fenwick Tree" },
            { id: "p5-5", title: "KMP" },
            { id: "p5-6", title: "Bitmask DP basics" }
        ]
    }
];
