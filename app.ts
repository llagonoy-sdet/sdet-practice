interface testCase {
    id: number;
    title: string;
    priority: 'Low' | 'Medium' | 'High';
    isAutomated: boolean;
}

class testSuite {
    private testCases: testCase[] = [];

    addTestCase(test: testCase): void {
        this.testCases.push(test);
    }

    getHighPriorityTests(): testCase[] {
        return this.testCases.filter(test => test.priority === "High");
    }

    countAutomated(): number {
        return this.testCases.filter(test => test.isAutomated).length;
    }

    addTestCases(tests: testCase[]): void {
        this.testCases.push(...tests);
    }

    addTestCasesWithPriority(tests: testCase[], priority: 'Low' | 'Medium' | 'High'): void {
        const filteredTests = tests.filter(test => test.priority === priority);
        this.testCases.push(...filteredTests);
    }
}

const suite = new testSuite();

suite.addTestCase({ id: 1, title: "Login", priority: "High", isAutomated: true });
suite.addTestCase({ id: 2, title: "Checkout", priority: "High", isAutomated: false });
suite.addTestCase({ id: 3, title: "Profile", priority: "Medium", isAutomated: true });
suite.addTestCase({ id: 4, title: "Footer", priority: "Low", isAutomated: false });

console.log("High Priority:", suite.getHighPriorityTests());
console.log("Automated Count:", suite.countAutomated());

export {};