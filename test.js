import * as chai from "chai";
import chaiAsPromised from "chai-as-promised";
import chaiWaitFor, { bindWaitFor } from "chai-wait-for";
// import chaiWaitFor, { bindWaitFor } from "./wait-for-fixed.js";

chai.use(chaiAsPromised);
chai.use(chaiWaitFor);

const waitFor = bindWaitFor({
  timeout: 5000,
  retryInterval: 100,
});

describe("foo", function () {
  it("bar", async function () {
    this.timeout(10000);
    const promise = new Promise((resolve) => setTimeout(() => resolve(4), 2000));
    await waitFor(() => promise).to.eventually.equal(4);
  });
});
