package com.catgo.client.api

import com.catgo.client.model.Cat
import retrofit2.Call
import retrofit2.http.*

interface CatApiService {

    @GET("cats")
    fun getAllCats(): Call<List<Cat>>

    @GET("cats/user/{userId}")
    fun getUserCats(@Path("userId") userId: String): Call<List<Cat>>

    @GET("cats/{id}")
    fun getCatById(@Path("id") id: String): Call<Cat>

    @POST("cats")
    fun createCat(@Body cat: Map<String, Any>): Call<Cat>
}
