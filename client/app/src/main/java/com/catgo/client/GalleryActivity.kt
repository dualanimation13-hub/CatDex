package com.catgo.client

import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.catgo.client.api.CatApiService
import com.catgo.client.api.RetrofitClient
import retrofit2.Call
import retrofit2.Callback
import retrofit2.Response

class GalleryActivity : AppCompatActivity() {

    private lateinit var recyclerView: RecyclerView
    private lateinit var emptyText: TextView
    private lateinit var adapter: CatAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_gallery)

        recyclerView = findViewById(R.id.recyclerViewCats)
        emptyText = findViewById(R.id.emptyText)
        
        recyclerView.layoutManager = LinearLayoutManager(this)
        adapter = CatAdapter(emptyList()) { cat ->
            // Handle cat click - show details
        }
        recyclerView.adapter = adapter

        loadCats()
    }

    private fun loadCats() {
        val apiService = RetrofitClient.getInstance().create(CatApiService::class.java)
        
        // Using test user ID for now
        val userId = "test-user-id"
        
        apiService.getUserCats(userId).enqueue(object : Callback<List<Cat>> {
            override fun onResponse(call: Call<List<Cat>>, response: Response<List<Cat>>) {
                if (response.isSuccessful) {
                    val cats = response.body() ?: emptyList()
                    if (cats.isEmpty()) {
                        recyclerView.visibility = android.view.View.GONE
                        emptyText.visibility = android.view.View.VISIBLE
                    } else {
                        recyclerView.visibility = android.view.View.VISIBLE
                        emptyText.visibility = android.view.View.GONE
                        adapter = CatAdapter(cats) { cat ->
                            // Show cat details
                        }
                        recyclerView.adapter = adapter
                    }
                }
            }

            override fun onFailure(call: Call<List<Cat>>, t: Throwable) {
                // Show error or empty state
                recyclerView.visibility = android.view.View.GONE
                emptyText.visibility = android.view.View.VISIBLE
                emptyText.text = "No cats caught yet. Go catch some!"
            }
        })
    }
}
