package com.catgo.client.adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.bumptech.glide.Glide
import com.catgo.client.R
import com.catgo.client.model.Cat

class CatAdapter(
    private var cats: List<Cat>,
    private val onItemClick: (Cat) -> Unit
) : RecyclerView.Adapter<CatAdapter.CatViewHolder>() {

    inner class CatViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        private val catImage: ImageView = itemView.findViewById(R.id.catImage)
        private val catLocation: TextView = itemView.findViewById(R.id.catLocation)
        private val catDate: TextView = itemView.findViewById(R.id.catDate)

        fun bind(cat: Cat, onClick: (Cat) -> Unit) {
            Glide.with(itemView.context)
                .load(cat.imageUrl)
                .placeholder(R.drawable.ic_launcher_background)
                .into(catImage)

            catLocation.text = "${cat.latitude}, ${cat.longitude}"
            catDate.text = cat.createdAt.take(10)

            itemView.setOnClickListener { onClick(cat) }
        }
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CatViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_cat_card, parent, false)
        return CatViewHolder(view)
    }

    override fun onBindViewHolder(holder: CatViewHolder, position: Int) {
        holder.bind(cats[position], onItemClick)
    }

    override fun getItemCount(): Int = cats.size

    fun updateCats(newCats: List<Cat>) {
        cats = newCats
        notifyDataSetChanged()
    }
}
