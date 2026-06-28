"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import LoadingOverlay from "@/components/LoadingOverlay";
import CatCard from "@/components/CatCard";
import Toast from "@/components/Toast";
import Modal from "@/components/Modal";
import React from "react";
import { CatData } from "../../../types";

export default function CatDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isNew = searchParams.get("new") === "true";

  const [cat, setCat] = useState<CatData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    async function fetchCat() {
      try {
        const id = Array.isArray(params.id) ? params.id[0] : params.id;
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/cats/${id}`);
        if (!res.ok) throw new Error("Cat not found");
        const data = await res.json();
        setCat(data);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setLoading(false);
      }
    }
    if (params.id) fetchCat();
  }, [params.id]);

  const handleDelete = async () => {
    try {
      const id = Array.isArray(params.id) ? params.id[0] : params.id;
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/cats/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to release cat");
      router.push("/collection");
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unknown error occurred");
      }
      setShowDeleteModal(false);
    }
  };

  if (loading) return <LoadingOverlay message="Loading Cat Data..." />;

  if (error || !cat) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-red-400 mb-4">{error || "Cat not found"}</p>
        <button onClick={() => router.push("/collection")} className="text-blue-400 underline">
          Back to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-8 pt-6 pb-24 md:pb-8 w-full">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
        <button
          onClick={() => setShowDeleteModal(true)}
          className="p-2 text-red-400 hover:bg-red-500/10 rounded-full transition-colors"
          title="Release Cat"
        >
          <Trash2 size={20} />
        </button>
      </div>

      {isNew && (
        <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-400 text-center font-bold animate-pulse">
          New Cat Caught!
        </div>
      )}

      <div className="max-w-sm mx-auto">
        <CatCard cat={cat} />
      </div>

      <div className="mt-8 glass p-6 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Details</h2>
        <div className="space-y-4 text-sm text-gray-300">
          <p><strong className="text-white">Caught on:</strong> {new Date(cat.created_at).toLocaleString()}</p>
          <p><strong className="text-white">ID:</strong> <span className="font-mono text-xs">{cat.id}</span></p>
        </div>
      </div>

      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Release Cat?">
        <p className="text-gray-300 mb-6">
          Are you sure you want to release <strong className="text-white">{cat.name}</strong>? This action cannot be undone.
        </p>
        <div className="flex justify-end gap-4">
          <button
            onClick={() => setShowDeleteModal(false)}
            className="px-4 py-2 rounded-lg text-gray-400 hover:bg-slate-800 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors font-medium shadow-lg shadow-red-500/20"
          >
            Release
          </button>
        </div>
      </Modal>

      {error && (
        <Toast message={error} type="error" onClose={() => setError(null)} />
      )}
    </div>
  );
}
