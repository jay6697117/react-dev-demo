// 简单的测试运行器，用于演示测试概念
// 在实际项目中，建议使用 Jest, Vitest 等专业测试框架

interface TestResult {
  name: string;
  passed: boolean;
  error?: string;
}

class SimpleTestRunner {
  private tests: Array<{ name: string; fn: () => void }> = [];
  private results: TestResult[] = [];

  test(name: string, fn: () => void) {
    this.tests.push({ name, fn });
  }

  expect(actual: any) {
    return {
      toBe: (expected: any) => {
        if (actual !== expected) {
          throw new Error(`Expected ${expected}, but got ${actual}`);
        }
      },
      toEqual: (expected: any) => {
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
          throw new Error(`Expected ${JSON.stringify(expected)}, but got ${JSON.stringify(actual)}`);
        }
      },
      toHaveLength: (length: number) => {
        if (actual.length !== length) {
          throw new Error(`Expected length ${length}, but got ${actual.length}`);
        }
      },
      toBeUndefined: () => {
        if (actual !== undefined) {
          throw new Error(`Expected undefined, but got ${actual}`);
        }
      },
      toThrow: (expectedError?: string) => {
        try {
          actual();
          throw new Error('Expected function to throw, but it did not');
        } catch (error) {
          if (expectedError && !error.message.includes(expectedError)) {
            throw new Error(`Expected error to contain "${expectedError}", but got "${error.message}"`);
          }
        }
      },
      not: {
        toBe: (expected: any) => {
          if (actual === expected) {
            throw new Error(`Expected not to be ${expected}, but it was`);
          }
        }
      }
    };
  }

  describe(suiteName: string, fn: () => void) {
    console.group(`Test Suite: ${suiteName}`);
    fn();
    console.groupEnd();
  }

  run() {
    this.results = [];
    
    for (const test of this.tests) {
      try {
        test.fn();
        this.results.push({ name: test.name, passed: true });
        console.log(`✅ ${test.name}`);
      } catch (error) {
        this.results.push({ 
          name: test.name, 
          passed: false, 
          error: error.message 
        });
        console.log(`❌ ${test.name}: ${error.message}`);
      }
    }

    const passed = this.results.filter(r => r.passed).length;
    const total = this.results.length;
    
    console.log(`\n📊 Test Results: ${passed}/${total} passed`);
    
    if (passed === total) {
      console.log('🎉 All tests passed!');
    } else {
      console.log('💥 Some tests failed');
    }

    return this.results;
  }

  clear() {
    this.tests = [];
    this.results = [];
  }
}

// 导出全局测试实例
export const testRunner = new SimpleTestRunner();
export const { test, expect, describe } = testRunner;
