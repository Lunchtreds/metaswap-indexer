import assert from "assert";
import { 
  TestHelpers,
  SwapHub_DepositETH
} from "generated";
const { MockDb, SwapHub } = TestHelpers;

describe("SwapHub contract DepositETH event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for SwapHub contract DepositETH event
  const event = SwapHub.DepositETH.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("SwapHub_DepositETH is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await SwapHub.DepositETH.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualSwapHubDepositETH = mockDbUpdated.entities.SwapHub_DepositETH.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedSwapHubDepositETH: SwapHub_DepositETH = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      user: event.params.user,
      amount: event.params.amount,
      timestamp: event.params.timestamp,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualSwapHubDepositETH, expectedSwapHubDepositETH, "Actual SwapHubDepositETH should be the same as the expectedSwapHubDepositETH");
  });
});
