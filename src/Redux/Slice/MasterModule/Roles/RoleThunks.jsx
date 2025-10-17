import { createAsyncThunk } from "@reduxjs/toolkit";
import { getRoles } from "../../../../API/Master/Roles";

export const fetchRoles = createAsyncThunk("roles/fetch", async () => {
    return await getRoles();
})