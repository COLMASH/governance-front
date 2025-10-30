import { configureStore } from '@reduxjs/toolkit';
import walletReducer from './walletSlice';
import proposalsReducer from './proposalsSlice';

export const store = configureStore({
  reducer: {
    wallet: walletReducer,
    proposals: proposalsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore bigint serialization warnings for blockchain data
        // This is safe because we convert bigint to string before storing
        ignoredActions: ['proposals/setProposals', 'proposals/addProposal'],
        ignoredPaths: ['proposals.proposals'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
