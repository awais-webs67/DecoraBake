"use client";

import ProductForm from "@/components/admin/ProductForm";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useParams } from "next/navigation";

export default function EditProductPage() {
    const params = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        if (params.id) {
            api.get(`/products/${params.id}`).then(res => setProduct(res.data));
        }
    }, [params.id]);

    if (!product) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
            <ProductForm initialData={product} />
        </div>
    );
}
