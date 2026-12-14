import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const [image, setImage] = useState<string | null>(null);

  const onImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={onImageChange}
        className="filetype"
      />

      {image && (
        <img
          alt="Preview image"
          src={image}
          className="w-64 h-64 object-cover"
        />
      )}
    </div>
  );
}
