import { createSlice } from "@reduxjs/toolkit";

const initialState = {

  assets: [

    {
      id: 1,
      name: "Dell Laptop",
      type: "Electronics",
      status: "Assigned"
    }

  ]

};

const assetSlice = createSlice({

  name: "assets",

  initialState,

  reducers: {

    addAsset: (state, action) => {

      state.assets.push(action.payload);

    }

  }

});

export const { addAsset } = assetSlice.actions;

export default assetSlice.reducer;