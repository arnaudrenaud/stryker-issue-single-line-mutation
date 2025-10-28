import { someService } from "./lib";

export function functionToTest(arg: string): string {
  someService(arg);
  return arg.toUpperCase();
}
