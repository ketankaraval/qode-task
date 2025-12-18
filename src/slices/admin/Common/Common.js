import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Encrypt, Decrypt } from '../../../middleware/CryptoMiddleWare';


const initialState = {
    creditAmountSucess: false,
    creditAmountResponse: {
        error: false,
        message: '',
    },
    commonDeleteResponse: {
        status: false,
        message: '',
    },
    commonDeleteSucces: false,
    error: '',
    loading: false,
};

// Example: Replacing fetch with axios in createRole
export const createCategory = createAsyncThunk(
    'Common/createCategory',
    async (params) => {
        const rowData = {
            id: 0,
            cat_Name: params.categoryName,
            cat_Desc: params.description,
        };
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/CreateCategory`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
            body: Encrypt(JSON.stringify(rowData)),
            // body: JSON.stringify(rowData),

        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        // const res = JSON.parse(data)
        return res;
    }
);

// Example: Replacing fetch with axios in getRoles
export const getCategories = createAsyncThunk(
    'Common/getCategories',
    async (params) => {
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/GetCategoryDetails`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        return res;
    }
);
export const createItem = createAsyncThunk(
    'Common/createItem',
    async (params) => {
        const rowData = {
            id: 0,
            type: params.type,
            name: params.name,
            unit: params.unit,
            hsnCode: params.HSNcode,
            tax_Preference: params.taxPreference,
            intraStateRate: params.gst,
            interStateRate: params.igst,
            exemption_Reason: params.exemptionReason,
            selling_Price: params.sellingPrice,
            cost_Price: params.costPrice,
            sal_Account: params.account,
            cost_Account: params.accountPI,
            sel_Description: params.description,
            cost_Description: params.descriptionPI,
            preVendorID: params.preferredVendor,
            createdby: params,
            createddate: params,
            brand: params,
            category: params
        };
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/CreateCategory`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
            body: Encrypt(JSON.stringify(rowData)),
            // body: JSON.stringify(rowData),

        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        // const res = JSON.parse(data)
        return res;
    }
);
export const getItems = createAsyncThunk(
    'Common/getItems',
    async (params) => {
        const rowData = {
            roleID: 1,
            userID: params.currentUser.userId,
        };
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/GetItemDetails`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
            body: Encrypt(JSON.stringify(rowData)),

        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        return res;
    }
);
export const createBrands = createAsyncThunk(
    'Common/createBrands',
    async (params) => {
        const rowData = {
            id: 0,
            brand_Name: params.brandName,
            categoryIDs: `${params.selectedCategory?.value}`,
        };
        console.log(rowData)
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/CraeteBrand`, {
            method: 'POST',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
            body: Encrypt(JSON.stringify(rowData)),
            // body: JSON.stringify(rowData),

        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        // const res = JSON.parse(data)
        return res;
    }
);

// Example: Replacing fetch with axios in getRoles
export const getBrands = createAsyncThunk(
    'Common/getBrands',
    async (params) => {
        const response = await fetch(`${process.env.REACT_APP_API_ENDPOINT}api/UserRegistration/GetBrandDetails`, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${params.Usertoken}`,
            },
        });
        const data = await response.text();
        const res = JSON.parse(Decrypt(data));
        return res;
    }
);



// Slice definition
export const Common = createSlice({
    name: 'Common',
    initialState,
    reducers: {
        creditAmountSuccess(state) {
            return { ...state, creditAmountSucess: true };
        },
        creditAmountFailed(state, action) {
            return { ...state, creditAmountResponse: { error: true, message: action.payload } };
        },
        FetchSuccess(state, action) {
            return { ...state, recharge: action.payload.Data[0] };
        },
        FetchFailed(state, action) {
            return { ...state, rechargeResponse: { status: true, message: action.payload } };
        },
        DeleteSuccess(state) {
            return { ...state, loading: false, commonDeleteSucces: true };
        },
        DeleteFailed(state, action) {
            return {
                ...state,
                fetchError: false,
                commonDeleteResponse: { status: true, message: action.payload },
            };
        },
        DeleteInitial(state) {
            return {
                ...state,
                commonDeleteSucces: false,
                commonDeleteResponse: { status: false, message: '' },
            };
        },
    },
});

export const {
    FetchSuccess,
    FetchFailed,
    DeleteSuccess,
    DeleteFailed,
    DeleteInitial,
    creditAmountSuccess,
    creditAmountFailed,
} = Common.actions;

export default Common.reducer;
