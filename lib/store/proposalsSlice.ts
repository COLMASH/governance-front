import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Proposal } from '../types';

interface ProposalsState {
  proposals: Proposal[];
  loading: boolean;
  error: string | null;
}

const initialState: ProposalsState = {
  proposals: [],
  loading: false,
  error: null,
};

const proposalsSlice = createSlice({
  name: 'proposals',
  initialState,
  reducers: {
    setProposals: (state, action: PayloadAction<Proposal[]>) => {
      state.proposals = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },
    addProposal: (state, action: PayloadAction<Proposal>) => {
      state.proposals.push(action.payload);
    },
  },
});

export const { setProposals, setLoading, setError, addProposal } = proposalsSlice.actions;
export default proposalsSlice.reducer;
