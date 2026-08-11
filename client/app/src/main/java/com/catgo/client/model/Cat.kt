package com.catgo.client.model

data class Cat(
    val id: String,
    val userId: String,
    val imageUrl: String,
    val latitude: Double,
    val longitude: Double,
    val description: String?,
    val cardData: Map<String, Any>?,
    val createdAt: String
)
