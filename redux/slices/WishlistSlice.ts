import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiService } from "@/config";
import { WishlistResponse, Wishlist } from "@/types";

interface WishlistState {
    data: WishlistResponse | null;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    page: number;
    hasMore: boolean;
}

const initialState: WishlistState = {
    data: null,
    status: "idle",
    error: null,
    page: 1,
    hasMore: true,
};


export const getWishlists = createAsyncThunk<
    WishlistResponse,
    { userId: number },
    { rejectValue: string }
>("/WishList/get-WishLists", async ({ userId }, { getState, rejectWithValue }) => {
    try {
        const state = getState() as { wishlists: WishlistState };
        const page = state.wishlists.page;
        const res = await apiService.get<WishlistResponse>(
            `/WishList/get-WishLists?limit=5&page=${page}&userId=${userId}`
        );
        return res;
    } catch (error: any) {
        return rejectWithValue(error?.message || "Fetch Wishlists failed");
    }
});


export const addToWishlist = createAsyncThunk<
    Wishlist,
    { userId: number; excursionId: number },
    { rejectValue: string }
>("/WishList/add-To-Wishlist", async ({ userId, excursionId }, { rejectWithValue }) => {
    try {
        const res = await apiService.post<{ WishList: Wishlist; message: string }>(
            "/WishList",
            {
                UserId: userId,
                Excursion_id: excursionId,
            }
        );
        return res.WishList;
    } catch (error: any) {
        return rejectWithValue(error?.message || "Add to Wishlist failed");
    }
});

export const removeWishlist = createAsyncThunk<
    void,
    number,
    { rejectValue: string }
>("/WishList/remove-WishList", async (wishlistId, { rejectWithValue }) => {
    try {
        await apiService.delete(`/WishList?id=${wishlistId}`);
    } catch (error: any) {
        return rejectWithValue(error?.message || "Failed to remove wishlist");
    }
});

const wishlistSlice = createSlice({
    name: "wishlists",
    initialState,
    reducers: {
        clearWishlists: (state) => {
            state.data = null;
            state.status = "idle";
            state.error = null;
            state.page = 1;
            state.hasMore = true;
        },
        incrementPage: (state) => {
            state.page += 1;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getWishlists.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(getWishlists.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.page === 1) {
                    state.data = action.payload;
                } else {
                    state.data = {
                        ...action.payload,
                        WishLists: [
                            ...(state.data?.WishLists || []),
                            ...action.payload.WishLists,
                        ],
                    };
                }
                if (action.payload.WishLists.length < 5) {
                    state.hasMore = false;
                }
            })
            .addCase(getWishlists.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(addToWishlist.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(addToWishlist.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.data) {
                    state.data.WishLists = [action.payload, ...(state.data.WishLists || [])];
                    state.data.totalCount += 1;
                    state.data.message = "WishList created.";
                } else {
                    state.data = {
                        WishLists: [action.payload],
                        totalCount: 1,
                        message: "WishList created.",
                    };
                }
            })
            .addCase(addToWishlist.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            })
            .addCase(removeWishlist.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(removeWishlist.fulfilled, (state, action) => {
                state.status = "succeeded";
                if (state.data) {
                    state.data.WishLists = state.data.WishLists.filter(
                        (wishlist) => wishlist.id !== action.meta.arg
                    );
                    state.data.totalCount -= 1;
                    state.data.message = "WishList deleted.";
                }
            })
            .addCase(removeWishlist.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.payload as string;
            });
    },
});

export const { clearWishlists, incrementPage } = wishlistSlice.actions;
export default wishlistSlice.reducer;