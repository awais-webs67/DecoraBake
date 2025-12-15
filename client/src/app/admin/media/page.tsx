"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Upload, Trash2, Copy, FileIcon } from "lucide-react";

export default function MediaPage() {
    const [files, setFiles] = useState<any[]>([]);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadMedia();
    }, []);

    const loadMedia = () => {
        api.get('/media').then(res => setFiles(res.data));
    };

    const handleUpload = async (e: any) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);
        setUploading(true);

        try {
            await api.post('/media', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            loadMedia();
        } catch (error) {
            alert("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (filename: string) => {
        if (confirm("Delete this file?")) {
            await api.delete(`/media/${filename}`);
            loadMedia();
        }
    };

    const copyUrl = (url: string) => {
        navigator.clipboard.writeText(`http://localhost:5000${url}`);
        alert("URL copied to clipboard!");
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Media Library</h1>
                <label className="flex items-center space-x-2 bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Media'}</span>
                    <input type="file" className="hidden" onChange={handleUpload} disabled={uploading} />
                </label>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {files.map((file) => {
                    const isImage = ['.jpg', '.jpeg', '.png', '.gif', '.webp'].some(ext => file.name.toLowerCase().endsWith(ext));
                    
                    return (
                        <div key={file.name} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group relative">
                            <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                                {isImage ? (
                                    <img src={`http://localhost:5000${file.url}`} alt={file.name} className="w-full h-full object-cover" />
                                ) : (
                                    <FileIcon className="w-12 h-12 text-gray-400" />
                                )}
                            </div>
                            <div className="p-3">
                                <p className="text-xs text-gray-600 truncate mb-2" title={file.name}>{file.name}</p>
                                <div className="flex justify-between">
                                    <button onClick={() => copyUrl(file.url)} className="text-blue-500 hover:text-blue-700" title="Copy URL">
                                        <Copy className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDelete(file.name)} className="text-red-500 hover:text-red-700" title="Delete">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {files.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No media files found. Upload some assets!
                </div>
            )}
        </div>
    );
}
