import { functionToTest } from "./index";

describe("functionToTest", () => {
  it("should return uppercase of arg", () => {
    const input = "hello world";
    const result = functionToTest(input);
    expect(result).toBe("HELLO WORLD");
  });
});
