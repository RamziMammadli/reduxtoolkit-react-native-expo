import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'

export const getProducts = createAsyncThunk('/api/get', async () => {
    const response = await axios.get('https://northwind.vercel.app/api/suppliers')
    const data = response.data
    return data
})

export const postProduct = createAsyncThunk('/api/post', async (data) => {
    await axios.post(`https://northwind.vercel.app/api/suppliers`, data)
    return data
})

export const deleteProduct = createAsyncThunk('/api/delete', async (id) => {
    await axios.delete(`https://northwind.vercel.app/api/suppliers/${id}`)
    return id
})

export const putProduct = createAsyncThunk('/api/update', async ({id, ...data}:any) => {
    await axios.put(`https://northwind.vercel.app/api/suppliers/${id}`, data)
    return data
})

const productsSlice = createSlice({
    name:'products',
    initialState: {},
    reducers: {},
    extraReducers: (builder) => {
        builder
        //GET HISSESI
        .addCase(getProducts.pending, (state:any) => {
            state.loading = true
        })
        .addCase(getProducts.fulfilled, (state:any, action) => {
            state.loading = false,
            state.products = action.payload
        })
        .addCase(getProducts.rejected, (state:any, action) => {
            state.loading = false,
            state.error = action.error.message
        })
        // POST HISSESI
        .addCase(postProduct.pending, (state:any) => {
            state.loading = true
        })
        .addCase(postProduct.fulfilled, (state:any, action) => {
            state.loading = false,
            state.products.push(action.payload)
        })
        .addCase(postProduct.rejected, (state:any, action) => {
            state.loading = false,
            state.error = action.error.message
        })
        //DELETE HISSESI
        .addCase(deleteProduct.pending, (state:any) => {
            state.loading = true
        })
        .addCase(deleteProduct.fulfilled, (state:any, action) => {
            state.loading = false
            state.products = state.products.filter(item => item.id != action.payload)
        })
        .addCase(deleteProduct.rejected, (state: any, action) => {
            state.loading = false,
            state.error = action.error.message
        })
        //UPDATE HISSESI
        .addCase(putProduct.pending, (state:any) => {
            state.loading = true
        })
        .addCase(putProduct.fulfilled, (state: any, action) => {
            state.loading = false
        })
        .addCase(putProduct.rejected, (state:any, action) => {
            state.loading = false
        }
        )
    }
})

export default productsSlice.reducer