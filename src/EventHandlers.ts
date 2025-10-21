/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  SwapHub,
  SwapHub_DepositETH,
  SwapHub_DepositToken,
  SwapHub_SwapETHForToken,
  SwapHub_SwapTokenForETH,
} from "generated";

SwapHub.DepositETH.handler(async ({ event, context }) => {
  const entity: SwapHub_DepositETH = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.SwapHub_DepositETH.set(entity);
});

SwapHub.DepositToken.handler(async ({ event, context }) => {
  const entity: SwapHub_DepositToken = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.SwapHub_DepositToken.set(entity);
});

SwapHub.SwapETHForToken.handler(async ({ event, context }) => {
  const entity: SwapHub_SwapETHForToken = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    ethIn: event.params.ethIn,
    tokenOut: event.params.tokenOut,
    timestamp: event.params.timestamp,
  };

  context.SwapHub_SwapETHForToken.set(entity);
});

SwapHub.SwapTokenForETH.handler(async ({ event, context }) => {
  const entity: SwapHub_SwapTokenForETH = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    tokenIn: event.params.tokenIn,
    ethOut: event.params.ethOut,
    timestamp: event.params.timestamp,
  };

  context.SwapHub_SwapTokenForETH.set(entity);
});
